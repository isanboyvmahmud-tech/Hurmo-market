import express from 'express';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SEED_PRODUCTS } from './src/data/seedData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

const DATA_DIR = path.join(__dirname, 'data');
const STORE_PATH = path.join(DATA_DIR, 'store.json');
const UPLOADS_DIR = path.join(__dirname, 'public', 'uploads');
const DIST_DIR = path.join(__dirname, 'dist');

fs.mkdirSync(DATA_DIR, { recursive: true });
fs.mkdirSync(UPLOADS_DIR, { recursive: true });

app.use(express.json({ limit: '25mb' }));
app.use('/images', express.static(path.join(__dirname, 'public', 'images')));
app.use('/uploads', express.static(UPLOADS_DIR));

function getLanIps() {
  const nets = os.networkInterfaces();
  const ips = [];
  for (const name of Object.keys(nets)) {
    for (const net of nets[name] || []) {
      if (net.family === 'IPv4' && !net.internal) {
        ips.push({ name, address: net.address });
      }
    }
  }
  return ips;
}

function loadStore() {
  if (!fs.existsSync(STORE_PATH)) {
    const initial = {
      products: SEED_PRODUCTS,
      orders: []
    };
    fs.writeFileSync(STORE_PATH, JSON.stringify(initial, null, 2), 'utf8');
    return initial;
  }
  try {
    const raw = fs.readFileSync(STORE_PATH, 'utf8');
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed.products) || parsed.products.length === 0) {
      parsed.products = SEED_PRODUCTS;
    }
    if (!Array.isArray(parsed.orders)) {
      parsed.orders = [];
    }
    return parsed;
  } catch {
    return { products: SEED_PRODUCTS, orders: [] };
  }
}

function saveStore(store) {
  fs.writeFileSync(STORE_PATH, JSON.stringify(store, null, 2), 'utf8');
}

function persistImage(imgStr, prefix = 'item') {
  if (typeof imgStr !== 'string' || !imgStr.startsWith('data:image/')) {
    return imgStr;
  }
  const match = imgStr.match(/^data:image\/(png|jpeg|jpg|webp);base64,(.+)$/i);
  if (!match) return imgStr;
  const ext = match[1].toLowerCase() === 'jpeg' ? 'jpg' : match[1].toLowerCase();
  const fileName = `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const filePath = path.join(UPLOADS_DIR, fileName);
  fs.writeFileSync(filePath, Buffer.from(match[2], 'base64'));
  return `/uploads/${fileName}`;
}

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'Hurmo market API' });
});

app.get('/api/network-info', (_req, res) => {
  const ips = getLanIps();
  const primaryIp = ips[0]?.address || '127.0.0.1';
  res.json({
    port: PORT,
    lanIps: ips,
    primaryUrl: `http://${primaryIp}:${PORT}`,
    urls: ips.map((item) => `http://${item.address}:${PORT}`)
  });
});

app.get('/api/products', (_req, res) => {
  const store = loadStore();
  res.json({ products: store.products });
});

app.post('/api/products', (req, res) => {
  const store = loadStore();
  const payload = req.body || {};
  const id = `prod-user-${Date.now()}`;
  const rawImages = Array.isArray(payload.images) && payload.images.length > 0
    ? payload.images
    : ['/images/prod-dates.jpg'];
  const savedImages = rawImages.map((img, idx) => persistImage(img, `${id}-${idx}`));

  const price = Math.max(1000, Number(payload.price) || 100000);
  const oldPrice = Number(payload.oldPrice) > price ? Number(payload.oldPrice) : null;
  const discountPercent = oldPrice ? Math.round(((oldPrice - price) / oldPrice) * 100) : 0;

  const newProduct = {
    id,
    sku: `HM-${Math.floor(2000 + Math.random() * 7999)}`,
    category: payload.category || 'hurmo_food',
    brand: payload.brand || 'Hurmo Seller',
    seller: payload.seller || { name: 'Mening Do‘konim', rating: 5.0, verified: true },
    title: payload.title || { uz: 'Yangi mahsulot', ru: 'Новый товар' },
    description: payload.description || { uz: '', ru: '' },
    price,
    oldPrice,
    discountPercent,
    rating: 5.0,
    reviewCount: 0,
    soldCount: 1,
    stock: Math.max(1, Number(payload.stock) || 15),
    delivery: payload.delivery || { express2h: true, tomorrow: true, freePvz: true },
    installmentMonths: Number(payload.installmentMonths) || 12,
    badges: Array.isArray(payload.badges) ? payload.badges : ['new', 'seller_added'],
    images: savedImages,
    variants: Array.isArray(payload.variants) ? payload.variants : [],
    specs: Array.isArray(payload.specs) ? payload.specs : [],
    isFlashDeal: Boolean(payload.isFlashDeal),
    isUserCreated: true,
    createdAt: new Date().toISOString(),
    reviews: []
  };

  store.products.unshift(newProduct);
  saveStore(store);
  res.status(201).json({ product: newProduct });
});

app.put('/api/products/:id', (req, res) => {
  const store = loadStore();
  const idx = store.products.findIndex((p) => p.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Not found' });

  const payload = req.body || {};
  const existing = store.products[idx];
  const rawImages = Array.isArray(payload.images) && payload.images.length > 0
    ? payload.images
    : existing.images;
  const savedImages = rawImages.map((img, i) => persistImage(img, `${existing.id}-${i}`));

  const price = Math.max(1000, Number(payload.price) || existing.price);
  const oldPrice = Number(payload.oldPrice) > price ? Number(payload.oldPrice) : null;
  const discountPercent = oldPrice ? Math.round(((oldPrice - price) / oldPrice) * 100) : 0;

  const updated = {
    ...existing,
    ...payload,
    id: existing.id,
    price,
    oldPrice,
    discountPercent,
    images: savedImages
  };
  store.products[idx] = updated;
  saveStore(store);
  res.json({ product: updated });
});

app.delete('/api/products/:id', (req, res) => {
  const store = loadStore();
  const next = store.products.filter((p) => p.id !== req.params.id);
  if (next.length === store.products.length) {
    return res.status(404).json({ error: 'Not found' });
  }
  store.products = next;
  saveStore(store);
  res.json({ ok: true });
});

app.post('/api/products/:id/reviews', (req, res) => {
  const store = loadStore();
  const product = store.products.find((p) => p.id === req.params.id);
  if (!product) return res.status(404).json({ error: 'Not found' });

  const { author, rating, text } = req.body || {};
  const review = {
    id: `rev-${Date.now()}`,
    author: (author || 'Hurmo Xaridor').trim(),
    rating: Math.min(5, Math.max(1, Number(rating) || 5)),
    date: new Date().toISOString().slice(0, 10),
    text: typeof text === 'string' ? { uz: text, ru: text } : (text || { uz: '', ru: '' })
  };

  product.reviews = [review, ...(product.reviews || [])];
  const sum = product.reviews.reduce((acc, r) => acc + r.rating, 0);
  product.reviewCount = (product.reviewCount || 0) + 1;
  product.rating = Number((sum / product.reviews.length).toFixed(1));
  saveStore(store);
  res.status(201).json({ product });
});

app.get('/api/orders', (_req, res) => {
  const store = loadStore();
  res.json({ orders: store.orders });
});

app.post('/api/orders', (req, res) => {
  const store = loadStore();
  const order = {
    id: `ORD-${Math.floor(100000 + Math.random() * 899999)}`,
    createdAt: new Date().toISOString(),
    statusStep: 0,
    ...req.body
  };
  store.orders.unshift(order);
  saveStore(store);
  res.status(201).json({ order });
});

app.patch('/api/orders/:id', (req, res) => {
  const store = loadStore();
  const order = store.orders.find((o) => o.id === req.params.id);
  if (!order) return res.status(404).json({ error: 'Not found' });
  order.statusStep = Math.min(3, Math.max(0, Number(req.body.statusStep ?? order.statusStep + 1)));
  saveStore(store);
  res.json({ order });
});

if (fs.existsSync(DIST_DIR)) {
  app.use(express.static(DIST_DIR));
  app.get('*', (_req, res) => {
    res.sendFile(path.join(DIST_DIR, 'index.html'));
  });
}

app.listen(PORT, HOST, () => {
  console.log(`Hurmo market server running on http://localhost:${PORT}`);
  const ips = getLanIps();
  ips.forEach((ip) => {
    console.log(`Phone / Wi-Fi URL: http://${ip.address}:${PORT}`);
  });
});
