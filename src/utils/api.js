import { SEED_PRODUCTS } from '../data/seedData';

const DB_NAME = 'hurmo_market_db';
const STORE_PRODUCTS = 'products';
const STORE_ORDERS = 'orders';

function openDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_PRODUCTS)) {
        db.createObjectStore(STORE_PRODUCTS, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(STORE_ORDERS)) {
        db.createObjectStore(STORE_ORDERS, { keyPath: 'id' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function idbGetAll(storeName) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readonly');
    const req = tx.objectStore(storeName).getAll();
    req.onsuccess = () => resolve(req.result || []);
    req.onerror = () => reject(req.error);
  });
}

async function idbPutAll(storeName, items) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readwrite');
    const store = tx.objectStore(storeName);
    store.clear();
    items.forEach((item) => store.put(item));
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function fetchProducts() {
  try {
    const res = await fetch('/api/products');
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data.products)) {
        await idbPutAll(STORE_PRODUCTS, data.products).catch(() => {});
        return data.products;
      }
    }
  } catch {
    // Fall back to IndexedDB
  }
  const cached = await idbGetAll(STORE_PRODUCTS).catch(() => []);
  if (cached.length > 0) return cached;
  await idbPutAll(STORE_PRODUCTS, SEED_PRODUCTS).catch(() => {});
  return SEED_PRODUCTS;
}

export async function createProduct(payload) {
  try {
    const res = await fetch('/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (res.ok) {
      const data = await res.json();
      return data.product;
    }
  } catch {
    // Offline fallback
  }
  const price = Math.max(1000, Number(payload.price) || 100000);
  const oldPrice = Number(payload.oldPrice) > price ? Number(payload.oldPrice) : null;
  const discountPercent = oldPrice ? Math.round(((oldPrice - price) / oldPrice) * 100) : 0;
  const product = {
    id: `prod-user-${Date.now()}`,
    sku: `HM-${Math.floor(2000 + Math.random() * 7999)}`,
    rating: 5.0,
    reviewCount: 0,
    soldCount: 1,
    stock: 15,
    delivery: { express2h: true, tomorrow: true, freePvz: true },
    installmentMonths: 12,
    isUserCreated: true,
    reviews: [],
    ...payload,
    price,
    oldPrice,
    discountPercent
  };
  const all = await fetchProducts();
  await idbPutAll(STORE_PRODUCTS, [product, ...all]);
  return product;
}

export async function updateProduct(id, payload) {
  try {
    const res = await fetch(`/api/products/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (res.ok) {
      const data = await res.json();
      return data.product;
    }
  } catch {
    // Offline fallback
  }
  const all = await fetchProducts();
  const next = all.map((p) => (p.id === id ? { ...p, ...payload } : p));
  await idbPutAll(STORE_PRODUCTS, next);
  return next.find((p) => p.id === id);
}

export async function deleteProduct(id) {
  try {
    const res = await fetch(`/api/products/${id}`, { method: 'DELETE' });
    if (res.ok) return true;
  } catch {
    // Offline fallback
  }
  const all = await fetchProducts();
  await idbPutAll(STORE_PRODUCTS, all.filter((p) => p.id !== id));
  return true;
}

export async function submitProductReview(productId, reviewPayload) {
  try {
    const res = await fetch(`/api/products/${productId}/reviews`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(reviewPayload)
    });
    if (res.ok) {
      const data = await res.json();
      return data.product;
    }
  } catch {
    // Offline fallback
  }
  const all = await fetchProducts();
  const updated = all.map((p) => {
    if (p.id !== productId) return p;
    const rev = {
      id: `rev-${Date.now()}`,
      date: new Date().toISOString().slice(0, 10),
      ...reviewPayload
    };
    const reviews = [rev, ...(p.reviews || [])];
    const avg = Number((reviews.reduce((a, r) => a + r.rating, 0) / reviews.length).toFixed(1));
    return { ...p, reviews, reviewCount: (p.reviewCount || 0) + 1, rating: avg };
  });
  await idbPutAll(STORE_PRODUCTS, updated);
  return updated.find((p) => p.id === productId);
}

export async function fetchOrders() {
  try {
    const res = await fetch('/api/orders');
    if (res.ok) {
      const data = await res.json();
      return data.orders || [];
    }
  } catch {
    // Fallback
  }
  return idbGetAll(STORE_ORDERS).catch(() => []);
}

export async function placeOrder(orderPayload) {
  try {
    const res = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(orderPayload)
    });
    if (res.ok) {
      const data = await res.json();
      return data.order;
    }
  } catch {
    // Fallback
  }
  const order = {
    id: `ORD-${Math.floor(100000 + Math.random() * 899999)}`,
    createdAt: new Date().toISOString(),
    statusStep: 0,
    ...orderPayload
  };
  const existing = await idbGetAll(STORE_ORDERS).catch(() => []);
  await idbPutAll(STORE_ORDERS, [order, ...existing]);
  return order;
}

export async function advanceOrderStatus(orderId, statusStep) {
  try {
    const res = await fetch(`/api/orders/${orderId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ statusStep })
    });
    if (res.ok) {
      const data = await res.json();
      return data.order;
    }
  } catch {
    // Fallback
  }
  const existing = await idbGetAll(STORE_ORDERS).catch(() => []);
  const next = existing.map((o) => (o.id === orderId ? { ...o, statusStep } : o));
  await idbPutAll(STORE_ORDERS, next);
  return next.find((o) => o.id === orderId);
}
