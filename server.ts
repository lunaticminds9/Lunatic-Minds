import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

interface ContactPayload {
  fullName: string;
  email: string;
  projectType: string;
  budget?: string;
  details: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  // Real contact inquiry endpoint with validation, persistent JSON log, and optional webhook relay
  app.post('/api/contact', async (req, res) => {
    const body = (req.body ?? {}) as Partial<ContactPayload>;
    const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const projectType = typeof body.projectType === 'string' ? body.projectType.trim() : '';
    const budget = typeof body.budget === 'string' ? body.budget.trim() : '';
    const details = typeof body.details === 'string' ? body.details.trim() : '';

    if (fullName.length < 2) {
      res.status(400).json({ error: 'Please enter your full name (at least 2 characters).' });
      return;
    }
    if (!EMAIL_REGEX.test(email)) {
      res.status(400).json({ error: 'Please enter a valid email address.' });
      return;
    }
    if (!projectType) {
      res.status(400).json({ error: 'Please select a project type.' });
      return;
    }
    if (details.length < 10) {
      res.status(400).json({ error: 'Please share a few details about your project (at least 10 characters).' });
      return;
    }

    const referenceId = `INQ-${Date.now().toString(36).toUpperCase()}`;
    const record = {
      referenceId,
      fullName,
      email,
      projectType,
      budget: budget || 'Not specified',
      details,
      receivedAt: new Date().toISOString(),
    };

    try {
      const dataDir = path.resolve(__dirname, 'data');
      if (!fs.existsSync(dataDir)) {
        fs.mkdirSync(dataDir, { recursive: true });
      }
      const logPath = path.join(dataDir, 'inquiries.json');
      let existing: unknown[] = [];
      if (fs.existsSync(logPath)) {
        const raw = fs.readFileSync(logPath, 'utf-8');
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          existing = parsed;
        }
      }
      existing.unshift(record);
      fs.writeFileSync(logPath, JSON.stringify(existing.slice(0, 200), null, 2), 'utf-8');

      const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();
      if (webhookUrl) {
        const webhookRes = await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(record),
        });
        if (!webhookRes.ok) {
          console.warn(`Webhook relay returned status ${webhookRes.status}`);
        }
      }

      res.status(201).json({
        ok: true,
        referenceId,
        message: 'Your inquiry has been received.',
      });
    } catch (err) {
      console.error('Failed to process contact submission:', err);
      res.status(500).json({
        error: 'Unable to submit your inquiry right now. Please try again or email directly.',
      });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Portfolio server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
