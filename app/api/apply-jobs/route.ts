import { NextRequest, NextResponse } from 'next/server';
import { getConfig, saveApplication, addLog, getTodayApplicationCount } from '@/lib/database';
import { parseCV, getCVPath } from '@/lib/cv-parser';
import { generateCoverLetter, isOpenAIConfigured } from '@/lib/ai-adapter';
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

interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  description: string;
  url: string;
}

export async function POST(request: NextRequest) {
  const bot = new LinkedInBot();
  
  try {
    const { jobs } = await request.json();

    if (!jobs || !Array.isArray(jobs) || jobs.length === 0) {
      return NextResponse.json(
        { error: 'No se proporcionaron trabajos' },
        { status: 400 }
      );
    }

    // Check daily limit
    const todayCount = getTodayApplicationCount();
    const remaining = 100 - todayCount;

    if (remaining <= 0) {
      return NextResponse.json(
        { error: 'Has alcanzado el límite diario de 100 aplicaciones' },
        { status: 429 }
      );
    }

    const jobsToApply = jobs.slice(0, remaining);

    // Get CV
    const cvPath = getCVPath();
    if (!cvPath) {
      return NextResponse.json(
        { error: 'No se ha subido ningún CV' },
        { status: 400 }
      );
    }

    const cvData = JSON.parse(getConfig('cv_data') || '{}');
    const parsedCV = cvData.rawText ? cvData : await parseCV(cvPath);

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
    const loggedIn = await bot.login({ email, password });

    if (!loggedIn) {
      return NextResponse.json(
        { error: 'No se pudo iniciar sesión en LinkedIn' },
        { status: 401 }
      );
    }

    let successful = 0;
    let failed = 0;

    // Apply to each job
    for (const job of jobsToApply) {
      try {
        // Generate cover letter if OpenAI is configured
        let coverLetter = '';
        if (isOpenAIConfigured()) {
          try {
            coverLetter = await generateCoverLetter(
              parsedCV,
              job.title,
              job.company,
              job.description
            );
          } catch (error) {
            console.error('Error generating cover letter:', error);
            coverLetter = 'Cover letter generada automáticamente no disponible.';
          }
        }

        // Apply to job
        const applied = await bot.applyToJob(job.url, coverLetter);

        if (applied) {
          successful++;
          saveApplication({
            job_title: job.title,
            company: job.company,
            status: 'success',
            cover_letter: coverLetter,
            applied_at: new Date().toISOString(),
          });
          addLog('info', `Successfully applied to ${job.title} at ${job.company}`);
        } else {
          failed++;
          saveApplication({
            job_title: job.title,
            company: job.company,
            status: 'failed',
            error_message: 'No se pudo completar la aplicación automáticamente',
          });
          addLog('warning', `Failed to apply to ${job.title} at ${job.company}`);
        }

        // Delay between applications to avoid detection
        await new Promise(resolve => setTimeout(resolve, 5000 + Math.random() * 5000));
      } catch (error) {
        failed++;
        saveApplication({
          job_title: job.title,
          company: job.company,
          status: 'failed',
          error_message: String(error),
        });
        addLog('error', `Error applying to ${job.title}`, String(error));
      }
    }

    return NextResponse.json({
      success: true,
      successful,
      failed,
      total: jobsToApply.length,
    });
  } catch (error) {
    console.error('Error applying to jobs:', error);
    addLog('error', 'Error in apply-jobs endpoint', String(error));
    return NextResponse.json(
      { error: 'Error al aplicar a trabajos' },
      { status: 500 }
    );
  } finally {
    await bot.close();
  }
}
