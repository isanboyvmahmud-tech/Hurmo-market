import React, { useEffect, useState } from 'react';
import { X, Package, CheckCircle2, MapPin, Star, ShoppingCart, Trash2, Smartphone, Copy, Check } from 'lucide-react';
import QRCode from 'qrcode';
import { CITIES } from '../data/seedData';
import { formatPrice, getText } from '../utils/format';

export function OrdersModal({ t, lang, orders, onClose, onAdvanceStatus }) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" style={{ maxWidth: 760 }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 style={{ fontSize: 19, fontWeight: 800 }}>{t.ordersModal.title}</h2>
          <button type="button" className="close-btn" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>
        <div className="modal-body">
          {orders.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '48px 16px', color: 'var(--text-secondary)' }}>
              <Package size={46} style={{ margin: '0 auto 12px', opacity: 0.6 }} />
              {t.ordersModal.empty}
            </div>
          ) : (
            <div style={{ display: 'grid', gap: 16 }}>
              {orders.map((order) => (
                <div
                  key={order.id}
                  style={{
                    border: '1px solid var(--border-color)',
                    borderRadius: 18,
                    padding: 16,
                    background: 'var(--bg-subtle)'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
                    <div>
                      <strong>
                        {t.ordersModal.orderNum} #{order.id}
                      </strong>
                      <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                        {order.address} • {order.phone}
                      </div>
                    </div>
                    <div style={{ fontSize: 16, fontWeight: 800, color: 'var(--brand-hurmo)' }}>
                      {t.ordersModal.totalPaid}: {formatPrice(order.total)} {t.currency}
                    </div>
                  </div>

                  {/* Progress Tracker */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 6, marginBottom: 14 }}>
                    {t.ordersModal.statusSteps.map((label, idx) => {
                      const active = idx <= (order.statusStep || 0);
                      return (
                        <div key={label} style={{ textAlign: 'center' }}>
                          <div
                            style={{
                              height: 6,
                              borderRadius: 999,
                              background: active ? 'var(--brand-green)' : 'var(--border-strong)',
                              marginBottom: 5
                            }}
                          />
                          <span
                            style={{
                              fontSize: 11.5,
                              fontWeight: active ? 700 : 500,
                              color: active ? 'var(--brand-green)' : 'var(--text-muted)'
                            }}
                          >
                            {label}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 10 }}>
                    {(order.items || []).map((item) => (
                      <div
                        key={item.id}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 8,
                          background: 'var(--bg-surface)',
                          padding: '6px 10px',
                          borderRadius: 10,
                          fontSize: 12.5
                        }}
                      >
                        <img
                          src={item.image}
                          alt=""
                          style={{ width: 32, height: 32, borderRadius: 6, objectFit: 'cover' }}
                        />
                        <span>
                          {getText(item.title, lang)} × {item.qty}
                        </span>
                      </div>
                    ))}
                  </div>

                  {(order.statusStep || 0) < 3 && (
                    <button
                      type="button"
                      className="btn-secondary"
                      style={{ fontSize: 12.5, padding: '6px 12px' }}
                      onClick={() => onAdvanceStatus(order.id, (order.statusStep || 0) + 1)}
                    >
                      <CheckCircle2 size={14} />
                      {t.ordersModal.advanceStatus}
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function CompareModal({ t, lang, products, onClose, onRemove, onClear, onAddToCart }) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" style={{ maxWidth: 980 }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 style={{ fontSize: 19, fontWeight: 800 }}>{t.compareModal.title}</h2>
          <div style={{ display: 'flex', gap: 8 }}>
            {products.length > 0 && (
              <button type="button" className="btn-secondary" onClick={onClear}>
                <Trash2 size={15} />
                {t.compareModal.clearAll}
              </button>
            )}
            <button type="button" className="close-btn" onClick={onClose} aria-label="Close">
              <X size={18} />
            </button>
          </div>
        </div>
        <div className="modal-body">
          {products.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '44px 16px', color: 'var(--text-secondary)' }}>
              {t.compareModal.empty}
            </div>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13.5 }}>
                <thead>
                  <tr>
                    <th style={{ textAlign: 'left', padding: 10, width: 140 }} />
                    {products.map((p) => (
                      <th key={p.id} style={{ padding: 10, minWidth: 200, verticalAlign: 'top', textAlign: 'left' }}>
                        <div style={{ position: 'relative' }}>
                          <button
                            type="button"
                            onClick={() => onRemove(p.id)}
                            style={{ position: 'absolute', top: 4, right: 4 }}
                            className="close-btn"
                          >
                            ×
                          </button>
                          <img
                            src={p.images[0]}
                            alt=""
                            style={{ width: '100%', aspectRatio: '1/1', objectFit: 'cover', borderRadius: 12, marginBottom: 8 }}
                          />
                          <div style={{ fontWeight: 700, marginBottom: 8 }}>{getText(p.title, lang)}</div>
                          <button
                            type="button"
                            className="btn-primary"
                            style={{ width: '100%', padding: '8px 12px', fontSize: 13 }}
                            onClick={() => onAddToCart(p.id)}
                          >
                            <ShoppingCart size={14} /> {t.addToCart}
                          </button>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ background: 'var(--bg-subtle)' }}>
                    <td style={{ padding: 12, fontWeight: 700 }}>{t.compareModal.price}</td>
                    {products.map((p) => (
                      <td key={p.id} style={{ padding: 12, fontWeight: 800, color: 'var(--brand-hurmo)' }}>
                        {formatPrice(p.price)} {t.currency}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td style={{ padding: 12, fontWeight: 700 }}>{t.compareModal.rating}</td>
                    {products.map((p) => (
                      <td key={p.id} style={{ padding: 12 }}>
                        <Star size={14} fill="#F59E0B" color="#F59E0B" style={{ display: 'inline', marginRight: 4 }} />
                        {p.rating}
                      </td>
                    ))}
                  </tr>
                  <tr style={{ background: 'var(--bg-subtle)' }}>
                    <td style={{ padding: 12, fontWeight: 700 }}>{t.compareModal.delivery}</td>
                    {products.map((p) => (
                      <td key={p.id} style={{ padding: 12 }}>
                        {p.delivery?.express2h ? t.expressDelivery : t.tomorrowDelivery}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td style={{ padding: 12, fontWeight: 700 }}>{t.compareModal.seller}</td>
                    {products.map((p) => (
                      <td key={p.id} style={{ padding: 12 }}>{p.seller?.name}</td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function FavoritesModal({ t, lang, products, onClose, onToggleFav, onAddToCart, onOpenProduct }) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" style={{ maxWidth: 820 }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 style={{ fontSize: 19, fontWeight: 800 }}>{t.favoritesModal.title}</h2>
          <button type="button" className="close-btn" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>
        <div className="modal-body">
          {products.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '44px 16px', color: 'var(--text-secondary)' }}>
              {t.favoritesModal.empty}
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 14 }}>
              {products.map((p) => (
                <div
                  key={p.id}
                  style={{
                    border: '1px solid var(--border-color)',
                    borderRadius: 16,
                    padding: 12,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 8
                  }}
                >
                  <img
                    src={p.images[0]}
                    alt=""
                    style={{ width: '100%', aspectRatio: '1/1', objectFit: 'cover', borderRadius: 12, cursor: 'pointer' }}
                    onClick={() => { onClose(); onOpenProduct(p); }}
                  />
                  <div style={{ fontWeight: 700, fontSize: 13.5 }}>{getText(p.title, lang)}</div>
                  <div style={{ fontWeight: 800, fontSize: 16 }}>
                    {formatPrice(p.price)} {t.currency}
                  </div>
                  <div style={{ display: 'flex', gap: 8, marginTop: 'auto' }}>
                    <button
                      type="button"
                      className="btn-primary"
                      style={{ flex: 1, padding: 8, fontSize: 13 }}
                      onClick={() => onAddToCart(p.id)}
                    >
                      {t.addToCart}
                    </button>
                    <button type="button" className="btn-secondary" onClick={() => onToggleFav(p.id)}>
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function CityModal({ t, lang, cityId, onSelectCity, onClose }) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" style={{ maxWidth: 480 }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 style={{ fontSize: 18, fontWeight: 800 }}>{t.selectCity}</h2>
          <button type="button" className="close-btn" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>
        <div className="modal-body" style={{ display: 'grid', gap: 8 }}>
          {CITIES.map((city) => (
            <button
              key={city.id}
              type="button"
              onClick={() => {
                onSelectCity(city.id);
                onClose();
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '12px 14px',
                borderRadius: 12,
                border:
                  cityId === city.id
                    ? '2px solid var(--brand-hurmo)'
                    : '1px solid var(--border-color)',
                background: 'var(--bg-subtle)'
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontWeight: 700 }}>
                <MapPin size={16} color="var(--brand-hurmo)" />
                {getText(city.name, lang)}
              </span>
              <span style={{ fontSize: 12.5, color: 'var(--brand-green)', fontWeight: 600 }}>
                {getText(city.speed, lang)}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function PhoneAccessModal({ t, onClose }) {
  const [urls, setUrls] = useState([]);
  const [primaryUrl, setPrimaryUrl] = useState(window.location.origin);
  const [qrSrc, setQrSrc] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    fetch('/api/network-info')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.primaryUrl) {
          setPrimaryUrl(data.primaryUrl);
          setUrls(data.urls || [data.primaryUrl]);
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!primaryUrl) return;
    QRCode.toDataURL(primaryUrl, {
      width: 240,
      margin: 2,
      color: { dark: '#18181B', light: '#FFFFFF' }
    })
      .then(setQrSrc)
      .catch(() => {});
  }, [primaryUrl]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(primaryUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" style={{ maxWidth: 460 }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Smartphone size={20} color="var(--brand-hurmo)" />
            <h2 style={{ fontSize: 18, fontWeight: 800 }}>{t.phoneModal.title}</h2>
          </div>
          <button type="button" className="close-btn" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <div className="modal-body" style={{ textAlign: 'center', display: 'grid', gap: 14 }}>
          <div
            style={{
              fontSize: 13,
              fontWeight: 700,
              color: 'var(--brand-hurmo)',
              background: 'var(--brand-hurmo-soft)',
              padding: '8px 12px',
              borderRadius: 12
            }}
          >
            {t.phoneModal.subtitle}
          </div>

          <p style={{ fontSize: 13.5, color: 'var(--text-secondary)' }}>{t.phoneModal.scanHint}</p>

          {qrSrc && (
            <div
              style={{
                background: '#FFFFFF',
                padding: 14,
                borderRadius: 18,
                width: 'fit-content',
                margin: '0 auto',
                boxShadow: 'var(--shadow-sm)',
                border: '1px solid var(--border-color)'
              }}
            >
              <img src={qrSrc} alt="Hurmo market QR" style={{ width: 200, height: 200 }} />
            </div>
          )}

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              background: 'var(--bg-subtle)',
              padding: '10px 12px',
              borderRadius: 12,
              border: '1px solid var(--border-color)'
            }}
          >
            <code
              style={{
                flex: 1,
                fontSize: 14,
                fontWeight: 800,
                color: 'var(--text-primary)',
                wordBreak: 'break-all'
              }}
            >
              {primaryUrl}
            </code>
            <button type="button" className="btn-primary" style={{ padding: '7px 12px', fontSize: 12.5 }} onClick={handleCopy}>
              {copied ? <Check size={14} /> : <Copy size={14} />}
              {copied ? t.phoneModal.copied : t.phoneModal.copyLink}
            </button>
          </div>

          {urls.length > 1 && (
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
              {urls.join(' • ')}
            </div>
          )}

          <div
            style={{
              fontSize: 12.5,
              color: 'var(--text-secondary)',
              background: 'var(--bg-subtle)',
              padding: 12,
              borderRadius: 12,
              textAlign: 'left'
            }}
          >
            {t.phoneModal.cameraTip}
          </div>
        </div>
      </div>
    </div>
  );
}
