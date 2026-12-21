import express from 'express';
import cors from 'cors';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

const DATA_DIR = path.join(__dirname, 'data');
const PORTFOLIO_PATH = path.join(DATA_DIR, 'portfolio.json');
const INQUIRIES_PATH = path.join(DATA_DIR, 'inquiries.json');
const DIST_DIR = path.join(__dirname, '..', 'dist');

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}
if (!fs.existsSync(INQUIRIES_PATH)) {
  fs.writeFileSync(INQUIRIES_PATH, JSON.stringify([], null, 2), 'utf-8');
}

app.use(cors());
app.use(express.json({ limit: '2mb' }));

function readJson(filePath, fallback = []) {
  try {
    const raw = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function writeJson(filePath, data) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
}

// Health check
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    studio: 'Creative Cuts by CineVibes',
    timestamp: new Date().toISOString(),
  });
});

// Get all portfolio items (supports ?category=Wedding)
app.get('/api/portfolio', (req, res) => {
  const items = readJson(PORTFOLIO_PATH, []);
  const category = req.query.category;
  if (category && String(category).toLowerCase() !== 'all') {
    const filtered = items.filter(
      (item) => item.category.toLowerCase() === String(category).toLowerCase()
    );
    return res.json({ items: filtered, total: filtered.length });
  }
  res.json({ items, total: items.length });
});

// Add a new portfolio project (YouTube, Vimeo, or MP4)
app.post('/api/portfolio', (req, res) => {
  const { title, category, thumbnail, videoUrl, description, client, year, duration, camera } =
    req.body || {};

  if (!title || !category) {
    return res.status(400).json({ error: 'Title and category are required.' });
  }

  const items = readJson(PORTFOLIO_PATH, []);
  const nextId = items.reduce((max, item) => Math.max(max, Number(item.id) || 0), 0) + 1;

  const newProject = {
    id: nextId,
    title: String(title).trim(),
    category: String(category).trim(),
    client: client ? String(client).trim() : 'CineVibes Production',
    year: year ? String(year).trim() : String(new Date().getFullYear()),
    duration: duration ? String(duration).trim() : '02:00',
    camera: camera ? String(camera).trim() : 'Cinema 4K',
    thumbnail: thumbnail ? String(thumbnail).trim() : '/images/showreel-poster.jpg',
    gallery: [thumbnail ? String(thumbnail).trim() : '/images/showreel-poster.jpg'],
    videoUrl: videoUrl ? String(videoUrl).trim() : '',
    description: description
      ? String(description).trim()
      : 'A custom cinematic production crafted by Creative Cuts by CineVibes.',
    isSample: !videoUrl,
    featured: true,
    createdAt: new Date().toISOString(),
  };

  items.unshift(newProject);
  writeJson(PORTFOLIO_PATH, items);

  res.status(201).json({ item: newProject, message: 'Project added to portfolio.' });
});

// Delete a portfolio project by ID
app.delete('/api/portfolio/:id', (req, res) => {
  const targetId = Number(req.params.id);
  const items = readJson(PORTFOLIO_PATH, []);
  const nextItems = items.filter((item) => Number(item.id) !== targetId);
  if (nextItems.length === items.length) {
    return res.status(404).json({ error: 'Project not found.' });
  }
  writeJson(PORTFOLIO_PATH, nextItems);
  res.json({ deleted: targetId, total: nextItems.length });
});

// Contact form inquiry endpoint
app.post('/api/contact', (req, res) => {
  const { name, phone, service, message } = req.body || {};

  if (!name || !phone || !message) {
    return res.status(400).json({ error: 'Please fill in your name, phone number, and message.' });
  }

  const inquiry = {
    id: Date.now(),
    name: String(name).trim(),
    phone: String(phone).trim(),
    service: service ? String(service).trim() : 'General Inquiry',
    message: String(message).trim(),
    createdAt: new Date().toISOString(),
  };

  const inquiries = readJson(INQUIRIES_PATH, []);
  inquiries.unshift(inquiry);
  writeJson(INQUIRIES_PATH, inquiries);

  const whatsappText = encodeURIComponent(
    `Hello Creative Cuts by CineVibes!\nName: ${inquiry.name}\nPhone: ${inquiry.phone}\nService: ${inquiry.service}\nProject Details: ${inquiry.message}`
  );

  res.status(201).json({
    success: true,
    inquiry,
    whatsappUrl: `https://wa.me/919309081575?text=${whatsappText}`,
    message: 'Thank you! Your inquiry has been received by CineVibes.',
  });
});

// List saved inquiries (for studio owners locally)
app.get('/api/inquiries', (_req, res) => {
  const inquiries = readJson(INQUIRIES_PATH, []);
  res.json({ inquiries, total: inquiries.length });
});

// Serve built production frontend when dist/ exists
if (fs.existsSync(DIST_DIR)) {
  app.use(express.static(DIST_DIR));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) return next();
    res.sendFile(path.join(DIST_DIR, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`🎬 CineVibes API running at http://localhost:${PORT}`);
});
