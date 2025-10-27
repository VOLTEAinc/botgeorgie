import { NextRequest, NextResponse } from 'next/server';
import { getConfig, saveJob, addLog } from '@/lib/database';
import LinkedInBot from '@/lib/linkedin-bot';
import crypto from 'crypto';

function decrypt(text: string): string {
  try {
    const algorithm = 'aes-256-cbc';
    const key = crypto.scryptSync(process.env.ENCRYPTION_KEY || 'default-key-change-me', 'salt', 32);
    const parts = text.split(':');
    const iv = Buffer.from(parts[0], 'hex');
    const encrypted = parts[1];
    const decipher = crypto.createDecipheriv(algorithm, key, iv);
    let decrypted = decipher.update(encrypted, 'hex', 'utf8');
    decrypted += decipher.final('utf8');
    return decrypted;
  } catch (error) {
    console.error('Decryption error:', error);
    return '';
  }
}

export async function POST(request: NextRequest) {
  const bot = new LinkedInBot();
  
  try {
    const { keywords, location, limit } = await request.json();

    // Get LinkedIn credentials
    const email = getConfig('linkedin_email');
    const encryptedPassword = getConfig('linkedin_password');

    if (!email || !encryptedPassword) {
      return NextResponse.json(
        { error: 'Credenciales de LinkedIn no configuradas' },
        { status: 400 }
      );
    }

    const password = decrypt(encryptedPassword);

    // Initialize bot
    await bot.initialize();
    
    // Login
    const loggedIn = await bot.login({ email, password });
    
    if (!loggedIn) {
      addLog('error', 'Failed to login to LinkedIn');
      return NextResponse.json(
        { error: 'No se pudo iniciar sesión en LinkedIn. Verifica tus credenciales.' },
        { status: 401 }
      );
    }

    // Search jobs
    const jobs = await bot.searchJobs({
      keywords: keywords || getConfig('job_keywords') || '',
      location: location || getConfig('job_location'),
      limit: limit || 25,
    });

    // Save jobs to database
    for (const job of jobs) {
      saveJob({
        job_id: job.id,
        title: job.title,
        company: job.company,
        location: job.location,
        description: job.description,
        url: job.url,
        posted_date: job.postedDate,
      });
    }

    addLog('info', `Found ${jobs.length} jobs on LinkedIn`);

    return NextResponse.json({ success: true, jobs });
  } catch (error) {
    console.error('Error searching jobs:', error);
    addLog('error', 'Error searching jobs', String(error));
    return NextResponse.json(
      { error: 'Error al buscar trabajos en LinkedIn' },
      { status: 500 }
    );
  } finally {
    await bot.close();
  }
}
