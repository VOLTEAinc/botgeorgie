import { NextRequest, NextResponse } from 'next/server';
import { setConfig } from '@/lib/database';
import crypto from 'crypto';

// Simple encryption for storing credentials
function encrypt(text: string): string {
  const algorithm = 'aes-256-cbc';
  const key = crypto.scryptSync(process.env.ENCRYPTION_KEY || 'default-key-change-me', 'salt', 32);
  const iv = crypto.randomBytes(16);
  const cipher = crypto.createCipheriv(algorithm, key, iv);
  let encrypted = cipher.update(text, 'utf8', 'hex');
  encrypted += cipher.final('hex');
  return iv.toString('hex') + ':' + encrypted;
}

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email y contraseña son requeridos' },
        { status: 400 }
      );
    }

    // Store encrypted credentials
    setConfig('linkedin_email', email);
    setConfig('linkedin_password', encrypt(password));

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error saving LinkedIn credentials:', error);
    return NextResponse.json(
      { error: 'Error al guardar credenciales' },
      { status: 500 }
    );
  }
}
