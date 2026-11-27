import React, { useState, useEffect } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Flame,
  LayoutGrid,
  Smartphone,
  Laptop,
  Coffee,
  Sparkles,
  ShoppingBag,
  Heart,
  Armchair,
  ArrowRight
} from 'lucide-react';
import { HERO_BANNERS, CATEGORIES } from '../data/seedData';
import { getText } from '../utils/format';
import { ProductCard } from './ProductCard';

const ICON_MAP = {
  LayoutGrid,
  Smartphone,
  Laptop,
  Coffee,
  Sparkles,
  ShoppingBag,
  Heart,
  Armchair
};

export function HeroAndFlash({
  t,
  lang,
  activeCategory,
  onSelectCategory,
  flashProducts,
  onOpenProduct,
  cartMap,
  onAddToCart,
  onUpdateQty,
  favorites,
  onToggleFav,
  compareIds,
  onToggleCompare
}) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(5 * 3600 + 42 * 60 + 18);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_BANNERS.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const cd = setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 5 * 3600 + 42 * 60 + 18));
    }, 1000);
    return () => clearInterval(cd);
  }, []);

  const hrs = String(Math.floor(secondsLeft / 3600)).padStart(2, '0');
  const mins = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  const banner = HERO_BANNERS[slideIdx];

  return (
    <section className="hero-section">
      {/* Hero Carousel */}
      <div className="hero-slider">
        <img src={banner.image} alt={getText(banner.title, lang)} className="hero-slide-img" />
        <div className="hero-overlay">
          <span className="hero-badge" style={{ background: banner.accent }}>
            {getText(banner.badge, lang)}
          </span>
          <h1 className="hero-title">{getText(banner.title, lang)}</h1>
          <p className="hero-sub">{getText(banner.subtitle, lang)}</p>
          <button
            type="button"
            className="hero-cta"
            onClick={() => {
              onSelectCategory(banner.filterCategory);
              document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            <span>{getText(banner.cta, lang)}</span>
            <ArrowRight size={17} />
          </button>
        </div>

        <button
          type="button"
          className="hero-nav-btn hero-prev"
          onClick={() => setSlideIdx((slideIdx - 1 + HERO_BANNERS.length) % HERO_BANNERS.length)}
          aria-label="Previous slide"
        >
          <ChevronLeft size={20} />
        </button>
        <button
          type="button"
          className="hero-nav-btn hero-next"
          onClick={() => setSlideIdx((slideIdx + 1) % HERO_BANNERS.length)}
          aria-label="Next slide"
        >
          <ChevronRight size={20} />
        </button>

        <div className="hero-dots">
          {HERO_BANNERS.map((b, i) => (
            <button
              key={b.id}
              type="button"
              className={`hero-dot ${i === slideIdx ? 'active' : ''}`}
              onClick={() => setSlideIdx(i)}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Category Quick Strip */}
      <div className="cat-strip">
        {CATEGORIES.map((cat) => {
          const IconComp = ICON_MAP[cat.icon] || LayoutGrid;
          return (
            <button
              key={cat.id}
              type="button"
              className={`cat-pill ${activeCategory === cat.id ? 'active' : ''}`}
              onClick={() => onSelectCategory(cat.id)}
            >
              <span className="cat-icon-dot" style={{ background: cat.color }}>
                <IconComp size={16} />
              </span>
              <span>{getText(cat.name, lang)}</span>
            </button>
          );
        })}
      </div>

      {/* Flash Deals */}
      {flashProducts.length > 0 && (
        <div className="flash-box">
          <div className="flash-header">
            <div className="flash-title-wrap">
              <div className="flash-icon-badge">
                <Flame size={22} />
              </div>
              <div>
                <h2 style={{ fontSize: 20, fontWeight: 800 }}>{t.flashDealsTitle}</h2>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
                  {t.flashDealsSubtitle}
                </p>
              </div>
            </div>
            <div className="countdown-chip">
              <span>{t.endsIn}</span>
              <span className="timer-num">{hrs}</span>:
              <span className="timer-num">{mins}</span>:
              <span className="timer-num">{secs}</span>
            </div>
          </div>

          <div className="flash-grid">
            {flashProducts.slice(0, 4).map((product) => (
              <ProductCard
                key={`flash-${product.id}`}
                product={product}
                t={t}
                lang={lang}
                onOpen={() => onOpenProduct(product)}
                cartQty={cartMap[product.id] || 0}
                onAddToCart={() => onAddToCart(product.id)}
                onUpdateQty={(q) => onUpdateQty(product.id, q)}
                isFav={favorites.includes(product.id)}
                onToggleFav={() => onToggleFav(product.id)}
                isCompared={compareIds.includes(product.id)}
                onToggleCompare={() => onToggleCompare(product.id)}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
