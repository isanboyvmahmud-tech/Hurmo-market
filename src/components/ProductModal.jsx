import React, { useState } from 'react';
import {
  X,
  Star,
  ShieldCheck,
  Truck,
  MapPin,
  Heart,
  Scale,
  ShoppingCart,
  CreditCard
} from 'lucide-react';
import { formatPrice, getText } from '../utils/format';

export function ProductModal({
  product,
  t,
  lang,
  onClose,
  cartQty,
  onAddToCart,
  onUpdateQty,
  isFav,
  onToggleFav,
  isCompared,
  onToggleCompare,
  onSubmitReview
}) {
  const images = product.images?.length ? product.images : ['/images/prod-dates.jpg'];
  const [activeImg, setActiveImg] = useState(0);
  const [variantIdx, setVariantIdx] = useState(0);
  const [splitMonths, setSplitMonths] = useState(product.installmentMonths || 12);
  const [activeTab, setActiveTab] = useState('specs');
  const [revName, setRevName] = useState('');
  const [revRating, setRevRating] = useState(5);
  const [revText, setRevText] = useState('');

  const variantDelta = product.variants?.[variantIdx]?.priceDelta || 0;
  const effectivePrice = product.price + variantDelta;
  const monthlySplit = Math.round(effectivePrice / splitMonths);

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!revText.trim()) return;
    onSubmitReview(product.id, {
      author: revName.trim() || 'Hurmo Xaridor',
      rating: revRating,
      text: revText.trim()
    });
    setRevName('');
    setRevText('');
    setRevRating(5);
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 12.5, color: 'var(--text-muted)', fontWeight: 700 }}>
              SKU: {product.sku}
            </span>
            {product.brand && (
              <span className="sort-pill" style={{ fontSize: 12 }}>
                {product.brand}
              </span>
            )}
          </div>
          <button type="button" className="close-btn" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
              gap: 26,
              marginBottom: 28
            }}
          >
            {/* Left Gallery */}
            <div>
              <div
                style={{
                  background: 'var(--img-bg)',
                  borderRadius: 18,
                  overflow: 'hidden',
                  aspectRatio: '1/1',
                  marginBottom: 10
                }}
              >
                <img
                  src={images[activeImg]}
                  alt={getText(product.title, lang)}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              {images.length > 1 && (
                <div className="thumb-strip">
                  {images.map((img, i) => (
                    <button
                      key={i}
                      type="button"
                      className={`thumb-item ${activeImg === i ? 'active' : ''}`}
                      onClick={() => setActiveImg(i)}
                    >
                      <img src={img} alt="" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right Info */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <h2 style={{ fontSize: 22, fontWeight: 800, lineHeight: 1.25 }}>
                {getText(product.title, lang)}
              </h2>

              <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                  <Star size={16} fill="#F59E0B" color="#F59E0B" />
                  <strong>{product.rating}</strong>
                  <span style={{ color: 'var(--text-muted)', fontSize: 13 }}>
                    ({product.reviewCount} {t.productModal.reviews.toLowerCase()})
                  </span>
                </div>
                <span style={{ color: 'var(--brand-green)', fontSize: 13, fontWeight: 700 }}>
                  • {t.inStock} ({product.stock} {t.pcs})
                </span>
              </div>

              {/* Variants */}
              {product.variants?.length > 0 && (
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 8 }}>
                    {t.productModal.chooseVariant}:
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {product.variants.map((v, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setVariantIdx(idx)}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 8,
                          padding: '7px 12px',
                          borderRadius: 10,
                          border:
                            variantIdx === idx
                              ? '2px solid var(--brand-hurmo)'
                              : '1px solid var(--border-color)',
                          background: 'var(--bg-subtle)',
                          fontSize: 13,
                          fontWeight: 600
                        }}
                      >
                        <span
                          style={{
                            width: 14,
                            height: 14,
                            borderRadius: '50%',
                            background: v.colorHex,
                            border: '1px solid rgba(0,0,0,0.2)'
                          }}
                        />
                        {getText(v.label, lang)}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Price Box */}
              <div
                style={{
                  background: 'var(--bg-subtle)',
                  borderRadius: 16,
                  padding: 16,
                  border: '1px solid var(--border-color)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, flexWrap: 'wrap' }}>
                  <span style={{ fontSize: 28, fontWeight: 800 }}>
                    {formatPrice(effectivePrice)} {t.currency}
                  </span>
                  {product.oldPrice && (
                    <span style={{ fontSize: 15, color: 'var(--text-muted)', textDecoration: 'line-through' }}>
                      {formatPrice(product.oldPrice + variantDelta)} {t.currency}
                    </span>
                  )}
                  {product.discountPercent > 0 && (
                    <span className="badge-pill badge-discount">-{product.discountPercent}%</span>
                  )}
                </div>

                {/* Hurmo Split Selector */}
                <div
                  style={{
                    marginTop: 12,
                    paddingTop: 12,
                    borderTop: '1px solid var(--border-color)'
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 8,
                      flexWrap: 'wrap',
                      marginBottom: 8
                    }}
                  >
                    <span style={{ fontSize: 13, fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                      <CreditCard size={15} color="var(--brand-hurmo)" />
                      {t.productModal.splitPlan}
                    </span>
                    <div style={{ display: 'flex', gap: 6 }}>
                      {[3, 6, 12].map((m) => (
                        <button
                          key={m}
                          type="button"
                          className={`sort-pill ${splitMonths === m ? 'active' : ''}`}
                          onClick={() => setSplitMonths(m)}
                        >
                          {m} {t.months}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="split-pill" style={{ fontSize: 13 }}>
                    <strong>
                      {formatPrice(monthlySplit)} {t.currency}
                    </strong>{' '}
                    × {splitMonths} {t.months} • {t.productModal.splitNoOverpay}
                  </div>
                </div>
              </div>

              {/* Cart & Action Row */}
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <div style={{ flex: 1 }}>
                  {cartQty > 0 ? (
                    <div className="qty-stepper" style={{ padding: 6 }}>
                      <button type="button" onClick={() => onUpdateQty(product.id, cartQty - 1)}>
                        −
                      </button>
                      <span>
                        {cartQty} {t.pcs} ({t.inCart})
                      </span>
                      <button type="button" onClick={() => onUpdateQty(product.id, cartQty + 1)}>
                        +
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      className="btn-primary"
                      style={{ width: '100%', padding: '13px 20px', fontSize: 15 }}
                      onClick={() => onAddToCart(product.id)}
                    >
                      <ShoppingCart size={18} />
                      {t.addToCart}
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  className="btn-secondary"
                  style={{ padding: 13 }}
                  onClick={() => onToggleFav(product.id)}
                  title={t.favorites}
                >
                  <Heart size={18} fill={isFav ? '#EF4444' : 'none'} color={isFav ? '#EF4444' : 'currentColor'} />
                </button>
                <button
                  type="button"
                  className="btn-secondary"
                  style={{ padding: 13 }}
                  onClick={() => onToggleCompare(product.id)}
                  title={t.compare}
                >
                  <Scale size={18} color={isCompared ? 'var(--brand-blue)' : 'currentColor'} />
                </button>
              </div>

              {/* Delivery & Seller */}
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                  fontSize: 13,
                  color: 'var(--text-secondary)',
                  padding: '10px 14px',
                  borderRadius: 14,
                  border: '1px solid var(--border-color)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Truck size={16} color="var(--brand-green)" />
                  <span>{t.productModal.courierFast}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <MapPin size={16} color="var(--brand-hurmo)" />
                  <span>{t.productModal.pvzFree}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <ShieldCheck size={16} color="var(--brand-blue)" />
                  <span>
                    {t.productModal.seller}: <strong>{product.seller?.name || 'Hurmo Official'}</strong> ★{' '}
                    {product.seller?.rating || 4.9}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Tabs: Specs / Description / Reviews */}
          <div>
            <div style={{ display: 'flex', gap: 8, marginBottom: 16, borderBottom: '1px solid var(--border-color)', paddingBottom: 10 }}>
              <button
                type="button"
                className={`sort-pill ${activeTab === 'specs' ? 'active' : ''}`}
                onClick={() => setActiveTab('specs')}
              >
                {t.productModal.specs}
              </button>
              <button
                type="button"
                className={`sort-pill ${activeTab === 'desc' ? 'active' : ''}`}
                onClick={() => setActiveTab('desc')}
              >
                {t.productModal.description}
              </button>
              <button
                type="button"
                className={`sort-pill ${activeTab === 'reviews' ? 'active' : ''}`}
                onClick={() => setActiveTab('reviews')}
              >
                {t.productModal.reviews} ({product.reviews?.length || 0})
              </button>
            </div>

            {activeTab === 'specs' && (
              <div style={{ display: 'grid', gap: 8 }}>
                {(product.specs || []).length > 0 ? (
                  product.specs.map((sp, i) => (
                    <div
                      key={i}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        gap: 12,
                        padding: '10px 14px',
                        borderRadius: 10,
                        background: i % 2 === 0 ? 'var(--bg-subtle)' : 'transparent',
                        fontSize: 13.5
                      }}
                    >
                      <span style={{ color: 'var(--text-secondary)' }}>{getText(sp.key, lang)}</span>
                      <strong>{getText(sp.value, lang)}</strong>
                    </div>
                  ))
                ) : (
                  <p style={{ color: 'var(--text-muted)', fontSize: 13.5 }}>
                    {getText(product.description, lang)}
                  </p>
                )}
              </div>
            )}

            {activeTab === 'desc' && (
              <p style={{ fontSize: 14.5, lineHeight: 1.65, color: 'var(--text-secondary)' }}>
                {getText(product.description, lang)}
              </p>
            )}

            {activeTab === 'reviews' && (
              <div style={{ display: 'grid', gap: 18 }}>
                <form
                  onSubmit={handleReviewSubmit}
                  style={{
                    background: 'var(--bg-subtle)',
                    padding: 16,
                    borderRadius: 16,
                    display: 'grid',
                    gap: 10
                  }}
                >
                  <div style={{ fontWeight: 700, fontSize: 14 }}>{t.productModal.writeReview}</div>
                  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
                    <input
                      className="input-control"
                      style={{ maxWidth: 220, background: 'var(--bg-surface)' }}
                      placeholder={t.productModal.yourName}
                      value={revName}
                      onChange={(e) => setRevName(e.target.value)}
                    />
                    <div style={{ display: 'flex', gap: 4 }}>
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRevRating(star)}
                          aria-label={`Rate ${star}`}
                        >
                          <Star
                            size={20}
                            fill={star <= revRating ? '#F59E0B' : 'none'}
                            color={star <= revRating ? '#F59E0B' : 'var(--text-muted)'}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                  <textarea
                    rows={2}
                    className="input-control"
                    style={{ background: 'var(--bg-surface)' }}
                    placeholder={t.productModal.yourReview}
                    value={revText}
                    onChange={(e) => setRevText(e.target.value)}
                  />
                  <button type="submit" className="btn-primary" style={{ width: 'fit-content' }}>
                    {t.productModal.submitReview}
                  </button>
                </form>

                {(product.reviews || []).length === 0 ? (
                  <p style={{ color: 'var(--text-muted)', fontSize: 13.5 }}>
                    {t.productModal.noReviewsYet}
                  </p>
                ) : (
                  <div style={{ display: 'grid', gap: 10 }}>
                    {product.reviews.map((rev) => (
                      <div
                        key={rev.id}
                        style={{
                          border: '1px solid var(--border-color)',
                          borderRadius: 14,
                          padding: 14
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                          <strong>{rev.author}</strong>
                          <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{rev.date}</span>
                        </div>
                        <div style={{ display: 'flex', gap: 2, marginBottom: 6 }}>
                          {Array.from({ length: rev.rating }).map((_, k) => (
                            <Star key={k} size={13} fill="#F59E0B" color="#F59E0B" />
                          ))}
                        </div>
                        <p style={{ fontSize: 13.5, color: 'var(--text-secondary)' }}>
                          {getText(rev.text, lang)}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
