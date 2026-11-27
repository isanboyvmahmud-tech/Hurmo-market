import React, { useState, useRef, useEffect } from 'react';
import {
  MapPin,
  Sun,
  Moon,
  Menu,
  X,
  Search,
  Camera,
  Package,
  Scale,
  Heart,
  ShoppingCart,
  ChevronRight,
  Zap,
  Smartphone
} from 'lucide-react';
import { HurmoLogo } from './Logo';
import { CATEGORIES, CITIES } from '../data/seedData';
import { formatPrice, getText } from '../utils/format';

export function Header({
  t,
  lang,
  setLang,
  theme,
  setTheme,
  cityId,
  onOpenCityModal,
  searchQuery,
  setSearchQuery,
  products,
  activeCategory,
  onSelectCategory,
  onOpenProduct,
  onOpenSellerStudio,
  onOpenOrders,
  onOpenCompare,
  onOpenFavorites,
  onOpenCart,
  cartCount,
  favCount,
  compareCount,
  ordersCount,
  onResetHome,
  onOpenPhoneModal
}) {
  const [megaOpen, setMegaOpen] = useState(false);
  const [hoverCat, setHoverCat] = useState('smartphones');
  const [searchFocus, setSearchFocus] = useState(false);
  const searchRef = useRef(null);

  const cityObj = CITIES.find((c) => c.id === cityId) || CITIES[0];

  useEffect(() => {
    const onDocClick = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setSearchFocus(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const searchMatches = searchQuery.trim()
    ? products
        .filter((p) => {
          const q = searchQuery.toLowerCase();
          return (
            getText(p.title, 'uz').toLowerCase().includes(q) ||
            getText(p.title, 'ru').toLowerCase().includes(q) ||
            (p.brand || '').toLowerCase().includes(q)
          );
        })
        .slice(0, 6)
    : [];

  const popularQueries =
    lang === 'uz'
      ? ['Smartfon', 'Hurmo', 'Qahva mashina', 'Krossovka', 'Noutbuk']
      : ['Смартфон', 'Хурма', 'Кофемашина', 'Кроссовки', 'Ноутбук'];

  const activeMegaCat = CATEGORIES.find((c) => c.id === hoverCat) || CATEGORIES[1];

  return (
    <>
      <div className="topbar">
        <div className="container topbar-inner">
          <div className="topbar-left">
            <button className="city-btn" onClick={onOpenCityModal} type="button">
              <MapPin size={14} />
              <span>{t.deliveryTo}</span>
              <strong>{getText(cityObj.name, lang)}</strong>
              <span style={{ opacity: 0.7 }}>• {getText(cityObj.speed, lang)}</span>
            </button>
            <span className="topbar-promo">
              <Zap size={13} />
              {t.freeShippingBanner}
            </span>
          </div>

          <div className="topbar-right">
            <button type="button" className="city-btn" onClick={onOpenPhoneModal}>
              <Smartphone size={14} color="#FFCC00" />
              <span>{t.phoneAccessBtn}</span>
            </button>

            {/* Theme toggle: Tongi / Tungi */}
            <div className="pill-switch" role="group" aria-label="Theme toggle">
              <button
                type="button"
                className={theme === 'light' ? 'active' : ''}
                onClick={() => setTheme('light')}
                title={t.dayMode}
              >
                <Sun size={12} />
                {t.dayMode}
              </button>
              <button
                type="button"
                className={theme === 'dark' ? 'active' : ''}
                onClick={() => setTheme('dark')}
                title={t.nightMode}
              >
                <Moon size={12} />
                {t.nightMode}
              </button>
            </div>

            {/* Language toggle: UZ / RU */}
            <div className="pill-switch" role="group" aria-label="Language toggle">
              <button
                type="button"
                className={lang === 'uz' ? 'active' : ''}
                onClick={() => setLang('uz')}
              >
                O‘Z
              </button>
              <button
                type="button"
                className={lang === 'ru' ? 'active' : ''}
                onClick={() => setLang('ru')}
              >
                РУ
              </button>
            </div>
          </div>
        </div>
      </div>

      <header className="main-header">
        <div className="container header-inner">
          <button
            type="button"
            className="logo-btn"
            onClick={() => {
              onResetHome();
              setMegaOpen(false);
            }}
          >
            <HurmoLogo subtitle={t.tagline} />
          </button>

          <button
            type="button"
            className="catalog-btn"
            onClick={() => setMegaOpen((prev) => !prev)}
          >
            {megaOpen ? <X size={18} /> : <Menu size={18} />}
            <span>{t.catalog}</span>
          </button>

          <div className="search-wrap" ref={searchRef}>
            <form
              className="search-box"
              onSubmit={(e) => {
                e.preventDefault();
                setSearchFocus(false);
              }}
            >
              <input
                type="text"
                value={searchQuery}
                onFocus={() => setSearchFocus(true)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSearchFocus(true);
                }}
                placeholder={t.searchPlaceholder}
              />
              {searchQuery && (
                <button
                  type="button"
                  className="search-clear"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                >
                  <X size={16} />
                </button>
              )}
              <button type="submit" className="search-submit">
                <Search size={17} />
              </button>
            </form>

            {searchFocus && (
              <div className="search-dropdown">
                {searchQuery.trim() ? (
                  searchMatches.length > 0 ? (
                    searchMatches.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        className="search-sug-item"
                        onClick={() => {
                          setSearchFocus(false);
                          onOpenProduct(item);
                        }}
                      >
                        <img src={item.images[0]} alt="" className="search-sug-img" />
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div
                            style={{
                              fontSize: 13.5,
                              fontWeight: 600,
                              whiteSpace: 'nowrap',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis'
                            }}
                          >
                            {getText(item.title, lang)}
                          </div>
                          <div style={{ fontSize: 12, color: 'var(--brand-hurmo)', fontWeight: 700 }}>
                            {formatPrice(item.price)} {t.currency}
                          </div>
                        </div>
                      </button>
                    ))
                  ) : (
                    <div style={{ padding: 12, fontSize: 13.5, color: 'var(--text-muted)' }}>
                      {t.noResultsTitle}
                    </div>
                  )
                ) : (
                  <div>
                    <div
                      style={{
                        fontSize: 12,
                        fontWeight: 700,
                        color: 'var(--text-muted)',
                        marginBottom: 8
                      }}
                    >
                      {t.popularSearches}
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                      {popularQueries.map((pq) => (
                        <button
                          key={pq}
                          type="button"
                          className="sort-pill"
                          onClick={() => {
                            setSearchQuery(pq);
                            setSearchFocus(false);
                          }}
                        >
                          {pq}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="header-actions">
            <button
              type="button"
              className="seller-cta-btn"
              onClick={onOpenSellerStudio}
            >
              <Camera size={17} />
              <span className="seller-full">{t.sellBtn}</span>
            </button>

            <button type="button" className="nav-icon-btn" onClick={onOpenOrders}>
              <Package size={20} />
              <span className="nav-label">{t.orders}</span>
              {ordersCount > 0 && <span className="nav-badge">{ordersCount}</span>}
            </button>

            <button type="button" className="nav-icon-btn" onClick={onOpenCompare}>
              <Scale size={20} />
              <span className="nav-label">{t.compare}</span>
              {compareCount > 0 && <span className="nav-badge">{compareCount}</span>}
            </button>

            <button type="button" className="nav-icon-btn" onClick={onOpenFavorites}>
              <Heart size={20} />
              <span className="nav-label">{t.favorites}</span>
              {favCount > 0 && <span className="nav-badge">{favCount}</span>}
            </button>

            <button type="button" className="nav-icon-btn" onClick={onOpenCart}>
              <ShoppingCart size={20} />
              <span className="nav-label">{t.cart}</span>
              {cartCount > 0 && <span className="nav-badge">{cartCount}</span>}
            </button>
          </div>
        </div>
      </header>

      {megaOpen && (
        <div className="mega-menu-backdrop" onClick={() => setMegaOpen(false)}>
          <div className="mega-menu" onClick={(e) => e.stopPropagation()}>
            <div className="mega-left">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  className={`mega-cat-btn ${
                    (hoverCat === cat.id || activeCategory === cat.id) ? 'active' : ''
                  }`}
                  onMouseEnter={() => {
                    if (cat.id !== 'all') setHoverCat(cat.id);
                  }}
                  onClick={() => {
                    onSelectCategory(cat.id);
                    setMegaOpen(false);
                  }}
                >
                  <span>{getText(cat.name, lang)}</span>
                  <ChevronRight size={16} />
                </button>
              ))}
            </div>
            <div className="mega-right">
              <h3 style={{ fontSize: 20, fontWeight: 800, marginBottom: 14 }}>
                {getText(activeMegaCat.name, lang)}
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 22 }}>
                {activeMegaCat.subcategories.map((sub, i) => (
                  <button
                    key={i}
                    type="button"
                    className="btn-secondary"
                    onClick={() => {
                      onSelectCategory(activeMegaCat.id);
                      setMegaOpen(false);
                    }}
                  >
                    {getText(sub, lang)}
                  </button>
                ))}
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
                  gap: 12
                }}
              >
                {products
                  .filter((p) => p.category === activeMegaCat.id)
                  .slice(0, 3)
                  .map((prod) => (
                    <button
                      key={prod.id}
                      type="button"
                      onClick={() => {
                        setMegaOpen(false);
                        onOpenProduct(prod);
                      }}
                      style={{
                        textAlign: 'left',
                        background: 'var(--bg-subtle)',
                        borderRadius: 14,
                        padding: 10
                      }}
                    >
                      <img
                        src={prod.images[0]}
                        alt=""
                        style={{
                          width: '100%',
                          aspectRatio: '1/1',
                          objectFit: 'cover',
                          borderRadius: 10,
                          marginBottom: 8
                        }}
                      />
                      <div style={{ fontSize: 12.5, fontWeight: 600, marginBottom: 4 }}>
                        {getText(prod.title, lang)}
                      </div>
                      <div style={{ fontSize: 13.5, fontWeight: 800, color: 'var(--brand-hurmo)' }}>
                        {formatPrice(prod.price)} {t.currency}
                      </div>
                    </button>
                  ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
