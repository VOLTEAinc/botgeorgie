import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';

const dbPath = path.join(process.cwd(), 'data', 'botgeorgie.db');

// Ensure data directory exists
const dataDir = path.dirname(dbPath);
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const db = new Database(dbPath);

// Initialize database schema
export function initDatabase() {
  // Config table
  db.exec(`
    CREATE TABLE IF NOT EXISTS config (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      key TEXT UNIQUE NOT NULL,
      value TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Jobs table
  db.exec(`
    CREATE TABLE IF NOT EXISTS jobs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      job_id TEXT UNIQUE,
      title TEXT NOT NULL,
      company TEXT NOT NULL,
      location TEXT,
      description TEXT,
      url TEXT NOT NULL,
      posted_date TEXT,
      status TEXT DEFAULT 'found',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Applications table
  db.exec(`
    CREATE TABLE IF NOT EXISTS applications (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      job_id INTEGER,
      job_title TEXT NOT NULL,
      company TEXT NOT NULL,
      status TEXT DEFAULT 'pending',
      cover_letter TEXT,
      adapted_cv TEXT,
      applied_at DATETIME,
      error_message TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (job_id) REFERENCES jobs(id)
    )
  `);

  // Logs table
  db.exec(`
    CREATE TABLE IF NOT EXISTS logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      level TEXT NOT NULL,
      message TEXT NOT NULL,
      details TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  console.log('Database initialized successfully');
}

// Config operations
export function getConfig(key: string): string | null {
  const stmt = db.prepare('SELECT value FROM config WHERE key = ?');
  const row = stmt.get(key) as { value: string } | undefined;
  return row?.value || null;
}

export function setConfig(key: string, value: string) {
  const stmt = db.prepare(`
    INSERT INTO config (key, value, updated_at) 
    VALUES (?, ?, CURRENT_TIMESTAMP)
    ON CONFLICT(key) DO UPDATE SET value = ?, updated_at = CURRENT_TIMESTAMP
  `);
  stmt.run(key, value, value);
}

// Job operations
export function saveJob(job: {
  job_id: string;
  title: string;
  company: string;
  location?: string;
  description?: string;
  url: string;
  posted_date?: string;
}) {
  const stmt = db.prepare(`
    INSERT OR IGNORE INTO jobs (job_id, title, company, location, description, url, posted_date)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);
  return stmt.run(
    job.job_id,
    job.title,
    job.company,
    job.location || null,
    job.description || null,
    job.url,
    job.posted_date || null
  );
}

export function getJobs(status?: string, limit: number = 100) {
  let query = 'SELECT * FROM jobs';
  if (status) {
    query += ' WHERE status = ?';
  }
  query += ' ORDER BY created_at DESC LIMIT ?';
  
  const stmt = db.prepare(query);
  return status ? stmt.all(status, limit) : stmt.all(limit);
}

export function updateJobStatus(jobId: number, status: string) {
  const stmt = db.prepare('UPDATE jobs SET status = ? WHERE id = ?');
  stmt.run(status, jobId);
}

// Application operations
export function saveApplication(application: {
  job_id?: number;
  job_title: string;
  company: string;
  status: string;
  cover_letter?: string;
  adapted_cv?: string;
  applied_at?: string;
  error_message?: string;
}) {
  const stmt = db.prepare(`
    INSERT INTO applications (job_id, job_title, company, status, cover_letter, adapted_cv, applied_at, error_message)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);
  return stmt.run(
    application.job_id || null,
    application.job_title,
    application.company,
    application.status,
    application.cover_letter || null,
    application.adapted_cv || null,
    application.applied_at || null,
    application.error_message || null
  );
}

export function getApplications(limit: number = 100) {
  const stmt = db.prepare('SELECT * FROM applications ORDER BY created_at DESC LIMIT ?');
  return stmt.all(limit);
}

export function getApplicationStats() {
  const stmt = db.prepare(`
    SELECT 
      COUNT(*) as total,
      SUM(CASE WHEN status = 'success' THEN 1 ELSE 0 END) as successful,
      SUM(CASE WHEN status = 'failed' THEN 1 ELSE 0 END) as failed,
      SUM(CASE WHEN status = 'pending' THEN 1 ELSE 0 END) as pending,
      SUM(CASE WHEN DATE(applied_at) = DATE('now') THEN 1 ELSE 0 END) as today
    FROM applications
  `);
  return stmt.get();
}

export function getTodayApplicationCount(): number {
  const stmt = db.prepare(`
    SELECT COUNT(*) as count 
    FROM applications 
    WHERE DATE(applied_at) = DATE('now') AND status = 'success'
  `);
  const result = stmt.get() as { count: number };
  return result.count;
}

// Log operations
export function addLog(level: string, message: string, details?: string) {
  const stmt = db.prepare('INSERT INTO logs (level, message, details) VALUES (?, ?, ?)');
  stmt.run(level, message, details || null);
}

export function getLogs(limit: number = 100) {
  const stmt = db.prepare('SELECT * FROM logs ORDER BY created_at DESC LIMIT ?');
  return stmt.all(limit);
}

// Initialize on import
initDatabase();

export default db;
