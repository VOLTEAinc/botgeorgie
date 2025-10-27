import OpenAI from 'openai';
import { ParsedCV } from './cv-parser';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || '',
});

export async function generateCoverLetter(
  cv: ParsedCV,
  jobTitle: string,
  company: string,
  jobDescription: string
): Promise<string> {
  try {
    const prompt = `Eres un experto en recursos humanos y redacción de cover letters profesionales.

Basándote en el siguiente CV y la descripción del trabajo, genera una cover letter personalizada y profesional en español.

**CV del candidato:**
Nombre: ${cv.name || 'Candidato'}
Email: ${cv.email || ''}
Resumen: ${cv.summary || 'No disponible'}
Habilidades: ${cv.skills.join(', ')}
Experiencia: ${cv.experience.slice(0, 3).join(' | ')}

**Trabajo:**
Puesto: ${jobTitle}
Empresa: ${company}
Descripción: ${jobDescription.substring(0, 1000)}

**Instrucciones:**
1. La cover letter debe ser profesional, concisa (máximo 300 palabras) y persuasiva
2. Destaca las habilidades y experiencia del candidato que mejor encajan con el puesto
3. Muestra entusiasmo genuino por la oportunidad
4. Usa un tono profesional pero cercano
5. NO inventes información que no esté en el CV
6. Adapta las habilidades existentes del candidato a los requisitos del puesto
7. Escribe en español

Genera solo la cover letter, sin saludos ni despedidas formales (eso se añadirá después).`;

    const response = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: 'Eres un experto en redacción de cover letters profesionales que ayuda a candidatos a destacar sus habilidades de manera honesta y efectiva.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.7,
      max_tokens: 500,
    });

    const coverLetter = response.choices[0]?.message?.content || '';
    return coverLetter.trim();
  } catch (error) {
    console.error('Error generating cover letter:', error);
    throw new Error('No se pudo generar la cover letter. Verifica tu API key de OpenAI.');
  }
}

export async function adaptCV(
  cv: ParsedCV,
  jobTitle: string,
  jobDescription: string
): Promise<string> {
  try {
    const prompt = `Eres un experto en optimización de CVs para ATS (Applicant Tracking Systems).

Basándote en el CV del candidato y la descripción del trabajo, genera una versión adaptada del CV que destaque las habilidades y experiencia más relevantes.

**CV Original:**
${cv.rawText.substring(0, 2000)}

**Trabajo objetivo:**
Puesto: ${jobTitle}
Descripción: ${jobDescription.substring(0, 1000)}

**Instrucciones:**
1. Mantén TODA la información verídica del CV original
2. NO inventes experiencia, habilidades o logros
3. Reorganiza y reformula las secciones para destacar lo más relevante para este puesto
4. Ajusta la descripción de experiencias para usar palabras clave del job description
5. Prioriza las habilidades que coinciden con los requisitos del puesto
6. Mantén el formato profesional y claro
7. Máximo 1 página de contenido
8. Escribe en español

Genera el CV adaptado en formato texto plano, bien estructurado.`;

    const response = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: 'Eres un experto en optimización de CVs que ayuda a candidatos a presentar su experiencia real de la manera más efectiva posible, sin inventar información.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.6,
      max_tokens: 1000,
    });

    const adaptedCV = response.choices[0]?.message?.content || '';
    return adaptedCV.trim();
  } catch (error) {
    console.error('Error adapting CV:', error);
    throw new Error('No se pudo adaptar el CV. Verifica tu API key de OpenAI.');
  }
}

export async function analyzeJobMatch(
  cv: ParsedCV,
  jobDescription: string
): Promise<{
  matchScore: number;
  matchingSkills: string[];
  missingSkills: string[];
  recommendations: string[];
}> {
  try {
    const prompt = `Analiza qué tan bien encaja el siguiente CV con la descripción del trabajo.

**CV:**
Habilidades: ${cv.skills.join(', ')}
Experiencia: ${cv.experience.slice(0, 3).join(' | ')}

**Job Description:**
${jobDescription.substring(0, 1000)}

Responde en formato JSON con:
{
  "matchScore": <número del 0-100>,
  "matchingSkills": [<array de habilidades que coinciden>],
  "missingSkills": [<array de habilidades requeridas que faltan>],
  "recommendations": [<array de 2-3 recomendaciones breves>]
}`;

    const response = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: 'Eres un experto en análisis de compatibilidad entre CVs y ofertas de trabajo. Respondes siempre en formato JSON válido.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.3,
      max_tokens: 500,
      response_format: { type: 'json_object' },
    });

    const result = JSON.parse(response.choices[0]?.message?.content || '{}');
    return {
      matchScore: result.matchScore || 0,
      matchingSkills: result.matchingSkills || [],
      missingSkills: result.missingSkills || [],
      recommendations: result.recommendations || [],
    };
  } catch (error) {
    console.error('Error analyzing job match:', error);
    return {
      matchScore: 0,
      matchingSkills: [],
      missingSkills: [],
      recommendations: ['No se pudo analizar la compatibilidad'],
    };
  }
}

export function isOpenAIConfigured(): boolean {
  return !!process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY.length > 0;
}
