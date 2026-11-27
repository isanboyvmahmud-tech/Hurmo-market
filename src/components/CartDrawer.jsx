import React, { useState } from 'react';
import { X, Trash2, ShoppingBag, CheckCircle2, Tag, Truck, MapPin, CreditCard } from 'lucide-react';
import { PICKUP_POINTS } from '../data/seedData';
import { formatPrice, getText } from '../utils/format';

export function CartDrawer({
  t,
  lang,
  products,
  cartMap,
  onUpdateQty,
  onClearCart,
  onClose,
  onPlaceOrder
}) {
  const [step, setStep] = useState('cart'); // 'cart' | 'checkout'
  const [promoInput, setPromoInput] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState(false);

  const [deliveryMethod, setDeliveryMethod] = useState('courier');
  const [pvzId, setPvzId] = useState(PICKUP_POINTS[0].id);
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('+998 90 ');
  const [paymentMethod, setPaymentMethod] = useState('card');

  const items = Object.entries(cartMap)
    .map(([id, qty]) => {
      const product = products.find((p) => p.id === id);
      return product && qty > 0 ? { product, qty } : null;
    })
    .filter(Boolean);

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.qty, 0);
  const oldTotal = items.reduce(
    (sum, item) => sum + (item.product.oldPrice || item.product.price) * item.qty,
    0
  );
  const catalogSavings = Math.max(0, oldTotal - subtotal);
  const promoDiscount = promoApplied ? Math.round(subtotal * 0.1) : 0;
  const finalTotal = Math.max(0, subtotal - promoDiscount);

  const handleApplyPromo = (e) => {
    e.preventDefault();
    if (promoInput.trim().toUpperCase() === 'HURMO10') {
      setPromoApplied(true);
      setPromoError(false);
    } else {
      setPromoApplied(false);
      setPromoError(true);
    }
  };

  const handleConfirmOrder = (e) => {
    e.preventDefault();
    const pvzObj = PICKUP_POINTS.find((p) => p.id === pvzId);
    onPlaceOrder({
      items: items.map((i) => ({
        id: i.product.id,
        title: i.product.title,
        image: i.product.images[0],
        price: i.product.price,
        qty: i.qty
      })),
      total: finalTotal,
      deliveryMethod,
      address:
        deliveryMethod === 'pickup'
          ? `${getText(pvzObj.name, lang)} (${getText(pvzObj.address, lang)})`
          : address || 'Toshkent shahri',
      phone,
      paymentMethod
    });
    onClose();
  };

  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 style={{ fontSize: 19, fontWeight: 800 }}>
            {step === 'cart' ? t.cartModal.title : t.cartModal.checkoutBtn}
          </h2>
          <button type="button" className="close-btn" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <div className="modal-body" style={{ flex: 1 }}>
          {items.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '56px 16px' }}>
              <ShoppingBag size={52} style={{ margin: '0 auto 14px', color: 'var(--text-muted)' }} />
              <h3 style={{ fontSize: 18, fontWeight: 800, marginBottom: 8 }}>{t.cartModal.emptyTitle}</h3>
              <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 20 }}>
                {t.cartModal.emptyDesc}
              </p>
              <button type="button" className="btn-primary" onClick={onClose}>
                {t.cartModal.goShopping}
              </button>
            </div>
          ) : step === 'cart' ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <button
                  type="button"
                  onClick={onClearCart}
                  style={{ fontSize: 12.5, color: 'var(--brand-red)', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 5 }}
                >
                  <Trash2 size={14} />
                  {t.cartModal.clearSelected}
                </button>
              </div>

              {items.map(({ product, qty }) => (
                <div
                  key={product.id}
                  style={{
                    display: 'flex',
                    gap: 12,
                    padding: 12,
                    borderRadius: 14,
                    border: '1px solid var(--border-color)',
                    background: 'var(--bg-subtle)'
                  }}
                >
                  <img
                    src={product.images[0]}
                    alt=""
                    style={{ width: 72, height: 72, borderRadius: 10, objectFit: 'cover', flexShrink: 0 }}
                  />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 13.5, fontWeight: 700, marginBottom: 4 }}>
                      {getText(product.title, lang)}
                    </div>
                    <div style={{ fontSize: 15, fontWeight: 800, marginBottom: 8 }}>
                      {formatPrice(product.price * qty)} {t.currency}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div className="qty-stepper" style={{ width: 120 }}>
                        <button type="button" onClick={() => onUpdateQty(product.id, qty - 1)}>
                          −
                        </button>
                        <span>{qty}</span>
                        <button type="button" onClick={() => onUpdateQty(product.id, qty + 1)}>
                          +
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(product.id, 0)}
                        style={{ color: 'var(--text-muted)' }}
                        aria-label="Remove item"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {/* Promo Code */}
              <form onSubmit={handleApplyPromo} style={{ display: 'flex', gap: 8, marginTop: 6 }}>
                <div style={{ position: 'relative', flex: 1 }}>
                  <input
                    className="input-control"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder={t.cartModal.promoCode}
                  />
                </div>
                <button type="submit" className="btn-secondary">
                  <Tag size={15} />
                  {t.cartModal.apply}
                </button>
              </form>
              {promoApplied && (
                <div style={{ fontSize: 12.5, color: 'var(--brand-green)', fontWeight: 700 }}>
                  <CheckCircle2 size={14} style={{ display: 'inline', marginRight: 5 }} />
                  {t.cartModal.promoApplied}
                </div>
              )}
              {promoError && (
                <div style={{ fontSize: 12.5, color: 'var(--brand-red)', fontWeight: 600 }}>
                  {t.cartModal.promoInvalid}
                </div>
              )}
            </div>
          ) : (
            <form id="checkout-form" onSubmit={handleConfirmOrder} style={{ display: 'grid', gap: 16 }}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 8 }}>
                  {t.cartModal.deliveryMethod}
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                  <button
                    type="button"
                    onClick={() => setDeliveryMethod('courier')}
                    style={{
                      padding: 12,
                      borderRadius: 12,
                      border:
                        deliveryMethod === 'courier'
                          ? '2px solid var(--brand-hurmo)'
                          : '1px solid var(--border-color)',
                      background: 'var(--bg-subtle)',
                      textAlign: 'left',
                      fontSize: 13,
                      fontWeight: 700
                    }}
                  >
                    <Truck size={16} style={{ marginBottom: 4 }} />
                    <div>{t.cartModal.courier}</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeliveryMethod('pickup')}
                    style={{
                      padding: 12,
                      borderRadius: 12,
                      border:
                        deliveryMethod === 'pickup'
                          ? '2px solid var(--brand-hurmo)'
                          : '1px solid var(--border-color)',
                      background: 'var(--bg-subtle)',
                      textAlign: 'left',
                      fontSize: 13,
                      fontWeight: 700
                    }}
                  >
                    <MapPin size={16} style={{ marginBottom: 4 }} />
                    <div>{t.cartModal.pickup}</div>
                  </button>
                </div>
              </div>

              {deliveryMethod === 'pickup' ? (
                <div style={{ display: 'grid', gap: 8 }}>
                  {PICKUP_POINTS.map((pvz) => (
                    <label
                      key={pvz.id}
                      style={{
                        display: 'flex',
                        gap: 10,
                        padding: 11,
                        borderRadius: 12,
                        border:
                          pvzId === pvz.id
                            ? '2px solid var(--brand-hurmo)'
                            : '1px solid var(--border-color)',
                        cursor: 'pointer',
                        fontSize: 13
                      }}
                    >
                      <input
                        type="radio"
                        name="pvz"
                        checked={pvzId === pvz.id}
                        onChange={() => setPvzId(pvz.id)}
                      />
                      <div>
                        <strong>{getText(pvz.name, lang)}</strong>
                        <div style={{ color: 'var(--text-secondary)' }}>
                          {getText(pvz.address, lang)} • {pvz.hours}
                        </div>
                      </div>
                    </label>
                  ))}
                </div>
              ) : (
                <div>
                  <label style={{ display: 'block', fontSize: 13, fontWeight: 700, marginBottom: 6 }}>
                    {t.cartModal.addressLabel}
                  </label>
                  <input
                    required
                    className="input-control"
                    placeholder={t.cartModal.addressPlaceholder}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                  />
                </div>
              )}

              <div>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 700, marginBottom: 6 }}>
                  {t.cartModal.phoneLabel}
                </label>
                <input
                  required
                  className="input-control"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>

              <div>
                <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 8 }}>
                  {t.cartModal.paymentMethod}
                </div>
                <div style={{ display: 'grid', gap: 8 }}>
                  {[
                    { id: 'card', label: t.cartModal.payCard },
                    { id: 'split', label: t.cartModal.paySplit },
                    { id: 'cash', label: t.cartModal.payCash }
                  ].map((pm) => (
                    <label
                      key={pm.id}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 10,
                        padding: 11,
                        borderRadius: 12,
                        border:
                          paymentMethod === pm.id
                            ? '2px solid var(--brand-hurmo)'
                            : '1px solid var(--border-color)',
                        cursor: 'pointer',
                        fontSize: 13.5,
                        fontWeight: 600
                      }}
                    >
                      <input
                        type="radio"
                        name="payment"
                        checked={paymentMethod === pm.id}
                        onChange={() => setPaymentMethod(pm.id)}
                      />
                      <CreditCard size={16} />
                      <span>{pm.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            </form>
          )}
        </div>

        {items.length > 0 && (
          <div
            style={{
              padding: 18,
              borderTop: '1px solid var(--border-color)',
              background: 'var(--bg-subtle)'
            }}
          >
            <div style={{ display: 'grid', gap: 6, fontSize: 13.5, marginBottom: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-secondary)' }}>{t.cartModal.itemsCount}:</span>
                <strong>
                  {formatPrice(subtotal)} {t.currency}
                </strong>
              </div>
              {catalogSavings + promoDiscount > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--brand-green)' }}>
                  <span>{t.cartModal.discountSavings}:</span>
                  <strong>
                    −{formatPrice(catalogSavings + promoDiscount)} {t.currency}
                  </strong>
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-secondary)' }}>{t.cartModal.deliveryFee}:</span>
                <strong style={{ color: 'var(--brand-green)' }}>{t.cartModal.free}</strong>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: 18,
                  fontWeight: 800,
                  paddingTop: 6,
                  borderTop: '1px solid var(--border-color)'
                }}
              >
                <span>{t.cartModal.total}:</span>
                <span>
                  {formatPrice(finalTotal)} {t.currency}
                </span>
              </div>
            </div>

            {step === 'cart' ? (
              <button
                type="button"
                className="btn-primary"
                style={{ width: '100%', padding: 14, fontSize: 15 }}
                onClick={() => setStep('checkout')}
              >
                {t.cartModal.checkoutBtn}
              </button>
            ) : (
              <div style={{ display: 'flex', gap: 10 }}>
                <button type="button" className="btn-secondary" onClick={() => setStep('cart')}>
                  ←
                </button>
                <button
                  type="submit"
                  form="checkout-form"
                  className="btn-hurmo"
                  style={{ flex: 1, padding: 14, fontSize: 15 }}
                >
                  {t.cartModal.confirmOrder}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
