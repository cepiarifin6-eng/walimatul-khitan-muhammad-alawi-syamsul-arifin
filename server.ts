import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import express from 'express';
import type { Request, Response } from 'express';

interface RsvpEntry {
  id: string;
  name: string;
  attendance: 'hadir' | 'tidak_hadir';
  message: string;
  createdAt: string;
}

const PORT = Number(process.env.PORT) || 3000;
const DATA_DIR = path.resolve(process.cwd(), 'data');
const DATA_FILE = path.join(DATA_DIR, 'rsvp.json');

function ensureDataFile(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify([], null, 2), 'utf-8');
  }
}

function readEntries(): RsvpEntry[] {
  try {
    ensureDataFile();
    const raw = fs.readFileSync(DATA_FILE, 'utf-8');
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed.filter(
      (item): item is RsvpEntry =>
        typeof item === 'object' &&
        item !== null &&
        typeof (item as RsvpEntry).id === 'string' &&
        typeof (item as RsvpEntry).name === 'string' &&
        ((item as RsvpEntry).attendance === 'hadir' ||
          (item as RsvpEntry).attendance === 'tidak_hadir') &&
        typeof (item as RsvpEntry).message === 'string' &&
        typeof (item as RsvpEntry).createdAt === 'string',
    );
  } catch {
    return [];
  }
}

function writeEntries(entries: RsvpEntry[]): void {
  ensureDataFile();
  fs.writeFileSync(DATA_FILE, JSON.stringify(entries, null, 2), 'utf-8');
}

function computeStats(entries: RsvpEntry[]) {
  let hadir = 0;
  let tidakHadir = 0;
  for (const entry of entries) {
    if (entry.attendance === 'hadir') {
      hadir += 1;
    } else {
      tidakHadir += 1;
    }
  }
  return { hadir, tidakHadir, total: entries.length };
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '16kb' }));

  app.get('/api/rsvp', (_req: Request, res: Response) => {
    const entries = readEntries();
    res.json({ entries, stats: computeStats(entries) });
  });

  app.post('/api/rsvp', (req: Request, res: Response) => {
    const body = req.body as Record<string, unknown> | undefined;
    if (!body || typeof body !== 'object') {
      res.status(400).json({ error: 'Data tidak valid.' });
      return;
    }

    const name = typeof body.name === 'string' ? body.name.trim().slice(0, 80) : '';
    const attendance = body.attendance;
    const message = typeof body.message === 'string' ? body.message.trim().slice(0, 500) : '';

    if (name.length < 2) {
      res.status(400).json({ error: 'Mohon masukkan nama Anda (minimal 2 karakter).' });
      return;
    }
    if (attendance !== 'hadir' && attendance !== 'tidak_hadir') {
      res.status(400).json({ error: 'Pilih status kehadiran (Hadir atau Tidak Hadir).' });
      return;
    }
    if (message.length < 3) {
      res.status(400).json({ error: 'Mohon tuliskan ucapan atau doa terbaik Anda.' });
      return;
    }

    const newEntry: RsvpEntry = {
      id: crypto.randomUUID(),
      name,
      attendance,
      message,
      createdAt: new Date().toISOString(),
    };

    const existing = readEntries();
    const updated = [newEntry, ...existing].slice(0, 200);
    writeEntries(updated);

    res.status(201).json({
      entry: newEntry,
      entries: updated,
      stats: computeStats(updated),
    });
  });

  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
