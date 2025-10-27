import { NextRequest, NextResponse } from 'next/server';
import { writeFileSync } from 'fs';
import { join } from 'path';

export async function POST(request: NextRequest) {
  try {
    const { apiKey } = await request.json();

    if (!apiKey || !apiKey.startsWith('sk-')) {
      return NextResponse.json(
        { error: 'API Key inválida' },
        { status: 400 }
      );
    }

    // Save to .env file
    const envPath = join(process.cwd(), '.env');
    const envContent = `OPENAI_API_KEY=${apiKey}\n`;
    writeFileSync(envPath, envContent);

    // Update process.env for current session
    process.env.OPENAI_API_KEY = apiKey;

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error saving OpenAI API key:', error);
    return NextResponse.json(
      { error: 'Error al guardar API Key' },
      { status: 500 }
    );
  }
}
