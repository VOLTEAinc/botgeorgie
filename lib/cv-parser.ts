import pdf from 'pdf-parse';
import mammoth from 'mammoth';
import fs from 'fs';
import path from 'path';

export interface ParsedCV {
  rawText: string;
  name?: string;
  email?: string;
  phone?: string;
  skills: string[];
  experience: string[];
  education: string[];
  summary?: string;
}

export async function parseCV(filePath: string): Promise<ParsedCV> {
  const ext = path.extname(filePath).toLowerCase();
  let rawText = '';

  try {
    if (ext === '.pdf') {
      const dataBuffer = fs.readFileSync(filePath);
      const data = await pdf(dataBuffer);
      rawText = data.text;
    } else if (ext === '.docx') {
      const result = await mammoth.extractRawText({ path: filePath });
      rawText = result.value;
    } else {
      throw new Error('Formato de archivo no soportado. Use PDF o DOCX.');
    }

    return extractCVData(rawText);
  } catch (error) {
    console.error('Error parsing CV:', error);
    throw error;
  }
}

function extractCVData(text: string): ParsedCV {
  const lines = text.split('\n').map(line => line.trim()).filter(line => line);
  
  // Extract email
  const emailRegex = /[\w.-]+@[\w.-]+\.\w+/;
  const emailMatch = text.match(emailRegex);
  const email = emailMatch ? emailMatch[0] : undefined;

  // Extract phone
  const phoneRegex = /[\+]?[(]?[0-9]{1,4}[)]?[-\s\.]?[(]?[0-9]{1,4}[)]?[-\s\.]?[0-9]{1,9}/;
  const phoneMatch = text.match(phoneRegex);
  const phone = phoneMatch ? phoneMatch[0] : undefined;

  // Extract name (usually first line or near email)
  let name: string | undefined;
  if (lines.length > 0) {
    name = lines[0].length < 50 ? lines[0] : undefined;
  }

  // Extract skills
  const skills: string[] = [];
  const skillsSection = extractSection(text, ['skills', 'habilidades', 'competencias', 'tecnologías']);
  if (skillsSection) {
    const skillMatches = skillsSection.match(/[\w\+\#\-\.]+/g);
    if (skillMatches) {
      skills.push(...skillMatches.filter(s => s.length > 2));
    }
  }

  // Extract experience
  const experience: string[] = [];
  const experienceSection = extractSection(text, ['experience', 'experiencia', 'work', 'trabajo', 'employment']);
  if (experienceSection) {
    const expLines = experienceSection.split('\n').filter(line => line.trim().length > 10);
    experience.push(...expLines);
  }

  // Extract education
  const education: string[] = [];
  const educationSection = extractSection(text, ['education', 'educación', 'formación', 'academic']);
  if (educationSection) {
    const eduLines = educationSection.split('\n').filter(line => line.trim().length > 10);
    education.push(...eduLines);
  }

  // Extract summary
  const summary = extractSection(text, ['summary', 'resumen', 'profile', 'perfil', 'about', 'acerca']);

  return {
    rawText: text,
    name,
    email,
    phone,
    skills: [...new Set(skills)].slice(0, 50), // Remove duplicates and limit
    experience: experience.slice(0, 10),
    education: education.slice(0, 5),
    summary: summary?.substring(0, 500),
  };
}

function extractSection(text: string, keywords: string[]): string | undefined {
  const lowerText = text.toLowerCase();
  
  for (const keyword of keywords) {
    const regex = new RegExp(`(${keyword}[:\\s]*)(.*?)(?=(\\n\\n|$))`, 'is');
    const match = lowerText.match(regex);
    
    if (match && match[2]) {
      const startIndex = lowerText.indexOf(match[0]);
      const endIndex = startIndex + match[0].length;
      
      // Find next section or end
      let nextSectionIndex = text.length;
      const sectionHeaders = ['experience', 'education', 'skills', 'projects', 'certifications', 
                             'experiencia', 'educación', 'habilidades', 'proyectos', 'certificaciones'];
      
      for (const header of sectionHeaders) {
        const headerIndex = lowerText.indexOf(header, endIndex);
        if (headerIndex > endIndex && headerIndex < nextSectionIndex) {
          nextSectionIndex = headerIndex;
        }
      }
      
      return text.substring(startIndex, nextSectionIndex).trim();
    }
  }
  
  return undefined;
}

export async function saveCVFile(file: File): Promise<string> {
  const uploadsDir = path.join(process.cwd(), 'data', 'uploads');
  
  if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
  }

  const timestamp = Date.now();
  const filename = `cv_${timestamp}${path.extname(file.name)}`;
  const filepath = path.join(uploadsDir, filename);

  const buffer = Buffer.from(await file.arrayBuffer());
  fs.writeFileSync(filepath, buffer);

  return filepath;
}

export function getCVPath(): string | null {
  const uploadsDir = path.join(process.cwd(), 'data', 'uploads');
  
  if (!fs.existsSync(uploadsDir)) {
    return null;
  }

  const files = fs.readdirSync(uploadsDir)
    .filter(f => f.startsWith('cv_'))
    .sort()
    .reverse();

  return files.length > 0 ? path.join(uploadsDir, files[0]) : null;
}
