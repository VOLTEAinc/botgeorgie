import { NextRequest, NextResponse } from 'next/server';
import { setConfig } from '@/lib/database';

export async function POST(request: NextRequest) {
  try {
    const { keywords, location } = await request.json();

    if (!keywords) {
      return NextResponse.json(
        { error: 'Las palabras clave son requeridas' },
        { status: 400 }
      );
    }

    setConfig('job_keywords', keywords);
    setConfig('job_location', location || '');

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error saving job preferences:', error);
    return NextResponse.json(
      { error: 'Error al guardar preferencias' },
      { status: 500 }
    );
  }
}
