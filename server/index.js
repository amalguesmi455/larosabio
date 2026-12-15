const crypto = require('node:crypto');
const path = require('node:path');
require('dotenv').config();
const express = require('express');
const { rateLimit } = require('express-rate-limit');
const mongoose = require('mongoose');
const Order = require('./models/Order');
const Product = require('./models/Product');

const app = express();
const PORT = Number(process.env.PORT || 3000);
const MONGODB_URI = process.env.MONGODB_URI;
const DELIVERY_FEE_MILLIMES = process.env.DELIVERY_FEE_MILLIMES?.trim() ? Number(process.env.DELIVERY_FEE_MILLIMES) : 6000;
const CATALOG_FALLBACK = [
  { id: '', slug: 'poudre-depilatoire', name: 'Poudre dépilatoire La Rosa Bio', description: '', priceMillimes: null, imagePath: null },
  { id: '', slug: 'pack-decouverte', name: 'Découverte', description: '1 poudre · 1 eau de rose · Rituel essentiel', priceMillimes: 29000, imagePath: '/images/pack-decouverte.jpeg' },
  { id: '', slug: 'pack-duo-surprise', name: 'Duo Surprise', description: '2 poudres · 1 eau de rose · 1 cadeau mystère', priceMillimes: 45000, imagePath: '/images/la-rosa-kit-detail-a.jpg' },
  { id: '', slug: 'pack-signature', name: 'Signature', description: '2 poudres · 2 eaux de rose · 2 cadeaux mystères', priceMillimes: 59000, imagePath: '/images/la-rosa-kit-main.jpg' },
  { id: '', slug: 'pack-prestige-vip', name: 'Prestige VIP', description: 'Tous les cadeaux prévus · Surprise VIP', priceMillimes: 75000, imagePath: '/images/pack-prestige.jpeg' },
  { id: '', slug: 'extra-poudre', name: 'Poudre dépilatoire · supplément', description: '', priceMillimes: 12000, imagePath: '/images/la-rosa-jar.jpeg' },
  { id: '', slug: 'extra-eau-de-rose', name: 'Eau de rose · supplément', description: '', priceMillimes: 8000, imagePath: '/images/campaign-hydrolat.jpg' },
  { id: '', slug: 'extra-musc-tahara', name: 'Musc tahara · supplément', description: '', priceMillimes: 8000, imagePath: null },
  { id: '', slug: 'extra-spatule', name: 'Spatule silicone · supplément', description: '', priceMillimes: 6000, imagePath: null }
];
const SESSION_MS = 8 * 60 * 60 * 1000;
const sessions = new Map();

app.disable('x-powered-by');
app.use(express.json({ limit: '12kb' }));
app.use('/api/', rateLimit({ windowMs: 15 * 60 * 1000, limit: 120, standardHeaders: 'draft-8', legacyHeaders: false }));

const orderLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, limit: 4, standardHeaders: 'draft-8', legacyHeaders: false,
  handler: (_req, res) => res.status(429).json({ message: 'Trop de tentatives. Réessayez un peu plus tard.' })
});
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, limit: 5, standardHeaders: 'draft-8', legacyHeaders: false,
  handler: (_req, res) => res.status(429).json({ message: 'Trop de tentatives de connexion. Réessayez plus tard.' })
});
const quoteLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 30, standardHeaders: 'draft-8', legacyHeaders: false });

function tidyProduct(body, current = {}) {
  const name = typeof body.name === 'string' ? body.name.trim() : current.name;
  const description = typeof body.description === 'string' ? body.description.trim() : current.description ?? '';
  if (typeof name !== 'string' || name.length < 2 || name.length > 120) return { error: 'Le nom du produit doit contenir entre 2 et 120 caractères.' };
  if (typeof description !== 'string' || description.length > 1200) return { error: 'La description dépasse la longueur autorisée.' };
  const requestedSlug = typeof body.slug === 'string' && body.slug.trim() ? body.slug : name;
  const slug = requestedSlug.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 80);
  const priceMillimes = body.priceMillimes === undefined ? current.priceMillimes ?? null : body.priceMillimes;
  const imagePath = body.imagePath === undefined ? current.imagePath ?? null : body.imagePath;
  const isActive = body.isActive === undefined ? current.isActive ?? true : body.isActive;
  if (priceMillimes !== null && (!Number.isSafeInteger(priceMillimes) || priceMillimes < 1)) return { error: 'Le prix doit être saisi en millimes.' };
  if (imagePath !== null && (typeof imagePath !== 'string' || !imagePath.startsWith('/images/') || imagePath.length > 250)) return { error: 'Image produit invalide.' };
  if (typeof isActive !== 'boolean' || !slug) return { error: 'Les informations produit sont invalides.' };
  return { product: { slug, name, description, priceMillimes, imagePath, isActive } };
}

async function priceCart(items) {
  if (!Array.isArray(items) || items.length < 1 || items.length > 10) return { error: 'Le panier est invalide.' };
  const quantities = new Map();
  for (const item of items) {
    if (!item || !mongoose.isValidObjectId(item.productId) || !Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > 5) return { error: 'Vérifiez les produits et quantités du panier.' };
    const nextQuantity = (quantities.get(String(item.productId)) ?? 0) + item.quantity;
    if (nextQuantity > 5) return { error: 'La quantité maximale par produit est de 5.' };
    quantities.set(String(item.productId), nextQuantity);
  }
  const ids = [...quantities.keys()];
    const products = await Product.find({ _id: { $in: ids }, isActive: true }).lean();
  if (products.length !== ids.length) return { error: 'Un produit du panier n’est plus disponible.' };
  if (products.some((product) => !Number.isSafeInteger(product.priceMillimes) || product.priceMillimes < 1)) return { unavailable: true };
  const pricedItems = products.map((product) => ({
    productId: product._id,
    name: product.name,
    unitPriceMillimes: product.priceMillimes,
    quantity: quantities.get(String(product._id)),
    lineTotal: product.priceMillimes * quantities.get(String(product._id))
  }));
  const subtotal = pricedItems.reduce((sum, item) => sum + item.lineTotal, 0);
  if (!Number.isSafeInteger(DELIVERY_FEE_MILLIMES) || DELIVERY_FEE_MILLIMES < 0) return { error: 'Les frais de livraison sont mal configurés.' };
  const total = subtotal + DELIVERY_FEE_MILLIMES;
  if (!Number.isSafeInteger(total)) return { error: 'Le total du panier est invalide.' };
  return { items: pricedItems, subtotal, deliveryFeeMillimes: DELIVERY_FEE_MILLIMES, total };
}

function adminAuth(req, res, next) {
  const token = req.get('authorization')?.replace(/^Bearer\s+/i, '');
  const expiresAt = token ? sessions.get(token) : undefined;
  if (!expiresAt || expiresAt < Date.now()) {
    if (token) sessions.delete(token);
    return res.status(401).json({ message: 'Session expirée. Reconnectez-vous.' });
  }
  next();
}

function sameSecret(candidate, expected) {
  const a = Buffer.from(String(candidate));
  const b = Buffer.from(String(expected));
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

app.get('/api/health', (_req, res) => res.json({ ok: mongoose.connection.readyState === 1 }));

app.get('/api/products', async (_req, res) => {
  if (mongoose.connection.readyState !== 1) return res.json(CATALOG_FALLBACK);
  try {
    const products = await Product.find({ isActive: true }).sort({ createdAt: 1 }).lean();
    res.json(products.map(({ _id, name, description, priceMillimes, slug, imagePath }) => ({ id: String(_id), name, description, priceMillimes, slug, imagePath })));
  } catch (error) {
    console.error('Product listing failed:', error.message);
    res.status(500).json({ message: 'Impossible de charger les produits.' });
  }
});

app.post('/api/cart/quote', quoteLimiter, async (req, res) => {
  if (mongoose.connection.readyState !== 1) return res.status(503).json({ message: 'Le panier sera disponible après configuration de la boutique.' });
  try {
    const quote = await priceCart(req.body?.items);
    if (quote.error) return res.status(400).json({ message: quote.error });
    if (quote.unavailable) return res.status(503).json({ message: 'Le prix de ce produit doit être configuré avant la commande.' });
    res.json(quote);
  } catch (error) {
    console.error('Cart quote failed:', error.message);
    res.status(500).json({ message: 'Impossible de calculer le panier.' });
  }
});

app.post('/api/orders', orderLimiter, async (req, res) => {
  try {
    const { fullName, phone, city, address, items } = req.body ?? {};
    const clean = { fullName, phone, city, address };
    if (Object.values(clean).some((value) => typeof value !== 'string' || value.trim().length < 2)) {
      return res.status(400).json({ message: 'Veuillez vérifier les informations saisies.' });
    }
    const phoneDigits = phone.replace(/\D/g, '');
    if (!/^\+?[0-9\s().-]{8,20}$/.test(phone.trim()) || phoneDigits.length < 8 || phoneDigits.length > 15) {
      return res.status(400).json({ message: 'Veuillez saisir un numéro de téléphone valide.' });
    }
    if (mongoose.connection.readyState !== 1) return res.status(503).json({ message: 'La commande est momentanément indisponible.' });
    const quote = await priceCart(items);
    if (quote.error) return res.status(400).json({ message: quote.error });
    if (quote.unavailable) return res.status(503).json({ message: 'Le prix de ce produit doit être configuré avant la commande.' });
    await Order.create({ fullName: fullName.trim(), phone: phone.trim(), city: city.trim(), address: address.trim(), items: quote.items, deliveryFeeMillimes: quote.deliveryFeeMillimes, total: quote.total, status: 'new' });
    return res.status(201).json({ message: 'Merci ! Votre demande de commande a bien été reçue.' });
  } catch (error) {
    if (error.name === 'ValidationError') return res.status(400).json({ message: 'Veuillez vérifier les informations saisies.' });
    console.error('Order creation failed:', error.message);
    return res.status(500).json({ message: 'Une erreur est survenue. Réessayez plus tard.' });
  }
});

app.post('/api/admin/login', loginLimiter, (req, res) => {
  const configuredPassword = process.env.ADMIN_PASSWORD;
  if (!configuredPassword) return res.status(503).json({ message: 'L’accès administrateur n’est pas configuré.' });
  if (!sameSecret(req.body?.password ?? '', configuredPassword)) return res.status(401).json({ message: 'Mot de passe incorrect.' });
  const token = crypto.randomBytes(32).toString('hex');
  sessions.set(token, Date.now() + SESSION_MS);
  return res.json({ token, expiresIn: SESSION_MS });
});

app.get('/api/admin/orders', adminAuth, async (_req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 }).limit(500).lean();
    res.json(orders);
  } catch (error) {
    console.error('Order listing failed:', error.message);
    res.status(500).json({ message: 'Impossible de charger les commandes.' });
  }
});

app.patch('/api/admin/orders/:id/status', adminAuth, async (req, res) => {
  const validStatuses = ['new', 'confirmed', 'shipped', 'delivered', 'cancelled'];
  if (!validStatuses.includes(req.body?.status)) return res.status(400).json({ message: 'Statut invalide.' });
  try {
    const order = await Order.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true, runValidators: true }).lean();
    if (!order) return res.status(404).json({ message: 'Commande introuvable.' });
    res.json(order);
  } catch (error) {
    if (error.name === 'CastError') return res.status(400).json({ message: 'Identifiant invalide.' });
    console.error('Order update failed:', error.message);
    res.status(500).json({ message: 'Impossible de modifier la commande.' });
  }
});

app.post('/api/admin/logout', adminAuth, (req, res) => {
  const token = req.get('authorization')?.replace(/^Bearer\s+/i, '');
  if (token) sessions.delete(token);
  res.status(204).end();
});

app.get('/api/admin/products', adminAuth, async (_req, res) => {
  try { res.json(await Product.find().sort({ createdAt: 1 }).lean()); }
  catch (error) { console.error('Admin product listing failed:', error.message); res.status(500).json({ message: 'Impossible de charger les produits.' }); }
});

app.post('/api/admin/products', adminAuth, async (req, res) => {
  const result = tidyProduct(req.body ?? {});
  if (result.error) return res.status(400).json({ message: result.error });
  try { res.status(201).json(await Product.create(result.product)); }
  catch (error) {
    if (error.code === 11000) return res.status(409).json({ message: 'Ce slug produit existe déjà.' });
    if (error.name === 'ValidationError') return res.status(400).json({ message: 'Vérifiez les informations produit.' });
    console.error('Product creation failed:', error.message); res.status(500).json({ message: 'Impossible de créer le produit.' });
  }
});

app.patch('/api/admin/products/:id', adminAuth, async (req, res) => {
  try {
    const current = await Product.findById(req.params.id);
    if (!current) return res.status(404).json({ message: 'Produit introuvable.' });
    const result = tidyProduct(req.body ?? {}, current.toObject());
    if (result.error) return res.status(400).json({ message: result.error });
    current.set(result.product);
    await current.save();
    res.json(current);
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ message: 'Ce slug produit existe déjà.' });
    if (error.name === 'CastError' || error.name === 'ValidationError') return res.status(400).json({ message: 'Vérifiez les informations produit.' });
    console.error('Product update failed:', error.message); res.status(500).json({ message: 'Impossible de modifier le produit.' });
  }
});

const publicDir = path.resolve(__dirname, '../dist/la-rosa-bio');
app.use(express.static(publicDir, { maxAge: '1d', index: false }));
app.get('*path', (_req, res, next) => {
  res.sendFile(path.join(publicDir, 'index.html'), (error) => { if (error) next(); });
});

async function start() {
  if (!MONGODB_URI) console.warn('MONGODB_URI is missing; order persistence is disabled.');
  else {
    try {
      await mongoose.connect(MONGODB_URI);
      await Product.updateOne({ slug: 'poudre-depilatoire' }, { $setOnInsert: { name: 'Poudre dépilatoire La Rosa Bio', description: '', priceMillimes: null, isActive: true } }, { upsert: true });
      await Product.updateOne({ slug: 'pack-decouverte' }, { $setOnInsert: { name: 'Pack Découverte', description: '', priceMillimes: 29000, imagePath: '/images/pack-decouverte.jpeg', isActive: true } }, { upsert: true });
      await Product.updateOne({ slug: 'pack-prestige-vip' }, { $setOnInsert: { name: 'Pack Prestige VIP', description: '', priceMillimes: 75000, imagePath: '/images/pack-prestige.jpeg', isActive: true } }, { upsert: true });
      for (const item of CATALOG_FALLBACK.filter(({ slug }) => !['poudre-depilatoire', 'pack-decouverte', 'pack-prestige-vip'].includes(slug))) {
        await Product.updateOne({ slug: item.slug }, { $setOnInsert: { name: item.name, description: item.description, priceMillimes: item.priceMillimes, imagePath: item.imagePath, isActive: true } }, { upsert: true });
      }
      console.log('MongoDB connected.');
    }
    catch (error) { console.error('MongoDB connection failed:', error.message); }
  }
  app.listen(PORT, () => console.log(`La Rosa Bio server listening on ${PORT}`));
}

start();
