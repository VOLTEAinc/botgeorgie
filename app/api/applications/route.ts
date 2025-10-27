import { NextResponse } from 'next/server';
import { getApplications } from '@/lib/database';

export async function GET() {
  try {
    const applications = getApplications(100);
    return NextResponse.json(applications);
  } catch (error) {
    console.error('Error getting applications:', error);
    return NextResponse.json(
      { error: 'Error al obtener aplicaciones' },
      { status: 500 }
    );
  }
}
