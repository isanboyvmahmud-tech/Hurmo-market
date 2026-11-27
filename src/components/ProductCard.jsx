import React, { useState } from 'react';
import { Heart, Scale, Star, Truck, ShoppingCart } from 'lucide-react';
import { formatPrice, getText } from '../utils/format';

export function ProductCard({
  product,
  t,
  lang,
  onOpen,
  cartQty,
  onAddToCart,
  onUpdateQty,
  isFav,
  onToggleFav,
  isCompared,
  onToggleCompare
}) {
  const [imgIndex, setImgIndex] = useState(0);
  const images = product.images && product.images.length > 0 ? product.images : ['/images/prod-dates.jpg'];
  const monthlyPrice = Math.round(product.price / (product.installmentMonths || 12));

  return (
    <article className="product-card">
      <div
        className="card-media"
        onClick={onOpen}
        onMouseMove={(e) => {
          if (images.length <= 1) return;
          const rect = e.currentTarget.getBoundingClientRect();
          const ratio = (e.clientX - rect.left) / rect.width;
          const idx = Math.min(images.length - 1, Math.max(0, Math.floor(ratio * images.length)));
          setImgIndex(idx);
        }}
        onMouseLeave={() => setImgIndex(0)}
      >
        <img src={images[imgIndex]} alt={getText(product.title, lang)} loading="lazy" />

        <div className="card-badges">
          {product.discountPercent > 0 && (
            <span className="badge-pill badge-discount">-{product.discountPercent}%</span>
          )}
          {product.isUserCreated ? (
            <span className="badge-pill badge-seller">{t.badges.seller_added}</span>
          ) : product.badges?.includes('super_price') ? (
            <span className="badge-pill badge-super">{t.badges.super_price}</span>
          ) : product.badges?.includes('new') ? (
            <span className="badge-pill badge-green">{t.badges.new}</span>
          ) : null}
        </div>

        <div className="card-quick-actions" onClick={(e) => e.stopPropagation()}>
          <button
            type="button"
            className={`icon-circle-btn ${isFav ? 'active-fav' : ''}`}
            onClick={onToggleFav}
            title={t.favorites}
          >
            <Heart size={15} fill={isFav ? 'currentColor' : 'none'} />
          </button>
          <button
            type="button"
            className={`icon-circle-btn ${isCompared ? 'active-cmp' : ''}`}
            onClick={onToggleCompare}
            title={t.compare}
          >
            <Scale size={15} />
          </button>
        </div>
      </div>

      <div className="card-price-row">
        <span className="price-now">
          {formatPrice(product.price)} {t.currency}
        </span>
        {product.oldPrice && (
          <span className="price-old">
            {formatPrice(product.oldPrice)} {t.currency}
          </span>
        )}
      </div>

      <div className="split-pill">
        <span>{t.splitTag}:</span>
        <span>
          {formatPrice(monthlyPrice)} {t.currency}/{t.perMonth}
        </span>
      </div>

      <h3 className="card-title" onClick={onOpen}>
        {getText(product.title, lang)}
      </h3>

      <div className="card-rating-row">
        <Star size={14} fill="#F59E0B" color="#F59E0B" />
        <strong style={{ color: 'var(--text-primary)' }}>{product.rating}</strong>
        <span>• {product.reviewCount || 0} {t.productModal.reviews.toLowerCase()}</span>
      </div>

      <div className="card-delivery">
        <Truck size={14} />
        <span>
          {product.delivery?.express2h ? t.expressDelivery : t.tomorrowDelivery}
        </span>
      </div>

      <div className="card-footer-btn">
        {cartQty > 0 ? (
          <div className="qty-stepper">
            <button type="button" onClick={() => onUpdateQty(cartQty - 1)} aria-label="Decrease">
              −
            </button>
            <span>
              {cartQty} {t.pcs}
            </span>
            <button type="button" onClick={() => onUpdateQty(cartQty + 1)} aria-label="Increase">
              +
            </button>
          </div>
        ) : (
          <button type="button" className="btn-cart-primary" onClick={onAddToCart}>
            <ShoppingCart size={16} />
            <span>{t.addToCart}</span>
          </button>
        )}
      </div>
    </article>
  );
}
