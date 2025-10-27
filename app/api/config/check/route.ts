import { NextResponse } from 'next/server';
import { getConfig } from '@/lib/database';
import { getCVPath } from '@/lib/cv-parser';
import { isOpenAIConfigured } from '@/lib/ai-adapter';

export async function GET() {
  try {
    const cvPath = getCVPath();
    const linkedinEmail = getConfig('linkedin_email');
    const jobKeywords = getConfig('job_keywords');
    const jobLocation = getConfig('job_location');

    return NextResponse.json({
      cvUploaded: !!cvPath,
      linkedinConfigured: !!linkedinEmail,
      openaiConfigured: isOpenAIConfigured(),
      jobKeywords: jobKeywords || '',
      jobLocation: jobLocation || '',
      configured: !!cvPath && !!linkedinEmail,
    });
  } catch (error) {
    console.error('Error checking configuration:', error);
    return NextResponse.json(
      { error: 'Error al verificar configuración' },
      { status: 500 }
    );
  }
}
