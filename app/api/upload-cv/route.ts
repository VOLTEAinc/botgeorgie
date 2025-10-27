import { NextRequest, NextResponse } from 'next/server';
import { saveCVFile, parseCV } from '@/lib/cv-parser';
import { setConfig, addLog } from '@/lib/database';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('cv') as File;

    if (!file) {
      return NextResponse.json(
        { error: 'No se proporcionó ningún archivo' },
        { status: 400 }
      );
    }

    // Validate file type
    const validTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (!validTypes.includes(file.type)) {
      return NextResponse.json(
        { error: 'Formato de archivo no válido. Use PDF o DOCX' },
        { status: 400 }
      );
    }

    // Save file
    const filePath = await saveCVFile(file);
    
    // Parse CV
    const parsedCV = await parseCV(filePath);
    
    // Store CV data in config
    setConfig('cv_path', filePath);
    setConfig('cv_data', JSON.stringify(parsedCV));
    
    addLog('info', 'CV uploaded and parsed successfully', JSON.stringify({
      name: parsedCV.name,
      skills: parsedCV.skills.length,
      experience: parsedCV.experience.length,
    }));

    return NextResponse.json({
      success: true,
      cv: {
        name: parsedCV.name,
        email: parsedCV.email,
        skills: parsedCV.skills.slice(0, 10),
        experienceCount: parsedCV.experience.length,
      },
    });
  } catch (error) {
    console.error('Error uploading CV:', error);
    addLog('error', 'Failed to upload CV', String(error));
    return NextResponse.json(
      { error: 'Error al procesar el CV' },
      { status: 500 }
    );
  }
}
