import { NextResponse } from 'next/server';
import { getApplicationStats } from '@/lib/database';

export async function GET() {
  try {
    const stats = getApplicationStats();
    return NextResponse.json(stats);
  } catch (error) {
    console.error('Error getting stats:', error);
    return NextResponse.json(
      { error: 'Error al obtener estadísticas' },
      { status: 500 }
    );
  }
}
