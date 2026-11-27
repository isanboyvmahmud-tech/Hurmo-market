import React, { useState, useEffect, useMemo } from 'react';
import { SlidersHorizontal, RotateCcw, SearchX, CheckCircle2, Camera, Home, LayoutGrid, ShoppingCart, Package } from 'lucide-react';
import { TRANSLATIONS } from './i18n/translations';
import { CATEGORIES, SEED_PRODUCTS } from './data/seedData';
import {
  fetchProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  submitProductReview,
  fetchOrders,
  placeOrder,
  advanceOrderStatus
} from './utils/api';
import { getText } from './utils/format';
import { Header } from './components/Header';
import { HeroAndFlash } from './components/HeroAndFlash';
import { ProductCard } from './components/ProductCard';
import { ProductModal } from './components/ProductModal';
import { CartDrawer } from './components/CartDrawer';
import { SellerStudioModal } from './components/SellerStudioModal';
import { OrdersModal, CompareModal, FavoritesModal, CityModal, PhoneAccessModal } from './components/UtilityModals';
import { HurmoLogo } from './components/Logo';

function readLS(key, fallback) {
  try {
    const val = localStorage.getItem(key);
    return val ? JSON.parse(val) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [lang, setLang] = useState(() => readLS('hurmo_lang', 'uz'));
  const [theme, setTheme] = useState(() => readLS('hurmo_theme', 'light'));
  const [cityId, setCityId] = useState(() => readLS('hurmo_city', 'tashkent'));
  const [cartMap, setCartMap] = useState(() => readLS('hurmo_cart', {}));
  const [favorites, setFavorites] = useState(() => readLS('hurmo_favs', []));
  const [compareIds, setCompareIds] = useState(() => readLS('hurmo_cmp', []));

  const [products, setProducts] = useState(SEED_PRODUCTS);
  const [orders, setOrders] = useState([]);

  // Filters & Search
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [minRating, setMinRating] = useState(0);
  const [onlyExpress, setOnlyExpress] = useState(false);
  const [onlyDiscounts, setOnlyDiscounts] = useState(false);
  const [onlyMyProducts, setOnlyMyProducts] = useState(false);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [sortBy, setSortBy] = useState('popular');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Modals
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [sellerOpen, setSellerOpen] = useState(false);
  const [ordersOpen, setOrdersOpen] = useState(false);
  const [compareOpen, setCompareOpen] = useState(false);
  const [favoritesOpen, setFavoritesOpen] = useState(false);
  const [cityOpen, setCityOpen] = useState(false);
  const [phoneOpen, setPhoneOpen] = useState(false);

  const [toast, setToast] = useState('');

  const t = TRANSLATIONS[lang];

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3200);
  };

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('hurmo_theme', JSON.stringify(theme));
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('hurmo_lang', JSON.stringify(lang));
  }, [lang]);

  useEffect(() => {
    localStorage.setItem('hurmo_city', JSON.stringify(cityId));
  }, [cityId]);

  useEffect(() => {
    localStorage.setItem('hurmo_cart', JSON.stringify(cartMap));
  }, [cartMap]);

  useEffect(() => {
    localStorage.setItem('hurmo_favs', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('hurmo_cmp', JSON.stringify(compareIds));
  }, [compareIds]);

  useEffect(() => {
    fetchProducts().then(setProducts).catch(() => {});
    fetchOrders().then(setOrders).catch(() => {});
  }, []);

  const allBrands = useMemo(
    () => Array.from(new Set(products.map((p) => p.brand).filter(Boolean))),
    [products]
  );

  const flashProducts = useMemo(
    () => products.filter((p) => p.isFlashDeal || p.discountPercent >= 20),
    [products]
  );

  const userProducts = useMemo(
    () => products.filter((p) => p.isUserCreated),
    [products]
  );

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = products.filter((p) => {
      if (activeCategory !== 'all' && p.category !== activeCategory) return false;
      if (onlyExpress && !p.delivery?.express2h) return false;
      if (onlyDiscounts && !(p.discountPercent > 0)) return false;
      if (onlyMyProducts && !p.isUserCreated) return false;
      if (minRating > 0 && (p.rating || 0) < minRating) return false;
      if (minPrice !== '' && p.price < Number(minPrice)) return false;
      if (maxPrice !== '' && p.price > Number(maxPrice)) return false;
      if (selectedBrands.length > 0 && !selectedBrands.includes(p.brand)) return false;
      if (q) {
        const hay = `${getText(p.title, 'uz')} ${getText(p.title, 'ru')} ${getText(
          p.description,
          'uz'
        )} ${getText(p.description, 'ru')} ${p.brand || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    if (sortBy === 'price_asc') sorted.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price_desc') sorted.sort((a, b) => b.price - a.price);
    else if (sortBy === 'rating') sorted.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    else if (sortBy === 'newest') {
      sorted.sort((a, b) => (b.isUserCreated ? 1 : 0) - (a.isUserCreated ? 1 : 0));
    } else {
      sorted.sort((a, b) => (b.soldCount || 0) - (a.soldCount || 0));
    }
    return sorted;
  }, [
    products,
    searchQuery,
    activeCategory,
    onlyExpress,
    onlyDiscounts,
    onlyMyProducts,
    minRating,
    minPrice,
    maxPrice,
    selectedBrands,
    sortBy
  ]);

  const cartCount = Object.values(cartMap).reduce((sum, q) => sum + q, 0);

  const handleAddToCart = (id) => {
    setCartMap((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
    showToast(`${t.inCart}!`);
  };

  const handleUpdateQty = (id, qty) => {
    setCartMap((prev) => {
      const next = { ...prev };
      if (qty <= 0) delete next[id];
      else next[id] = qty;
      return next;
    });
  };

  const toggleFav = (id) => {
    setFavorites((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const toggleCompare = (id) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 4) return [...prev.slice(1), id];
      return [...prev, id];
    });
  };

  const resetFilters = () => {
    setSearchQuery('');
    setActiveCategory('all');
    setMinPrice('');
    setMaxPrice('');
    setMinRating(0);
    setOnlyExpress(false);
    setOnlyDiscounts(false);
    setOnlyMyProducts(false);
    setSelectedBrands([]);
    setSortBy('popular');
  };

  const handleCreateProduct = async (payload) => {
    const created = await createProduct(payload);
    setProducts((prev) => [created, ...prev]);
    setActiveCategory('all');
    setSortBy('newest');
    showToast(t.sellerStudio.publishedToast);
  };

  const handleUpdateProduct = async (id, payload) => {
    const updated = await updateProduct(id, payload);
    setProducts((prev) => prev.map((p) => (p.id === id ? updated : p)));
    showToast(t.sellerStudio.publishedToast);
  };

  const handleDeleteProduct = async (id) => {
    await deleteProduct(id);
    setProducts((prev) => prev.filter((p) => p.id !== id));
    showToast(t.sellerStudio.deletedToast);
  };

  const handleSubmitReview = async (productId, reviewPayload) => {
    const updated = await submitProductReview(productId, reviewPayload);
    setProducts((prev) => prev.map((p) => (p.id === productId ? updated : p)));
    setSelectedProduct(updated);
  };

  const handlePlaceOrder = async (orderPayload) => {
    const order = await placeOrder(orderPayload);
    setOrders((prev) => [order, ...prev]);
    setCartMap({});
    showToast(t.cartModal.orderSuccess);
    setOrdersOpen(true);
  };

  const handleAdvanceOrder = async (orderId, nextStep) => {
    const updated = await advanceOrderStatus(orderId, nextStep);
    setOrders((prev) => prev.map((o) => (o.id === orderId ? updated : o)));
  };

  return (
    <div>
      <Header
        t={t}
        lang={lang}
        setLang={setLang}
        theme={theme}
        setTheme={setTheme}
        cityId={cityId}
        onOpenCityModal={() => setCityOpen(true)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        products={products}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        onOpenProduct={setSelectedProduct}
        onOpenSellerStudio={() => setSellerOpen(true)}
        onOpenOrders={() => setOrdersOpen(true)}
        onOpenCompare={() => setCompareOpen(true)}
        onOpenFavorites={() => setFavoritesOpen(true)}
        onOpenCart={() => setCartOpen(true)}
        cartCount={cartCount}
        favCount={favorites.length}
        compareCount={compareIds.length}
        ordersCount={orders.length}
        onResetHome={resetFilters}
        onOpenPhoneModal={() => setPhoneOpen(true)}
      />

      <main className="container">
        <HeroAndFlash
          t={t}
          lang={lang}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          flashProducts={flashProducts}
          onOpenProduct={setSelectedProduct}
          cartMap={cartMap}
          onAddToCart={handleAddToCart}
          onUpdateQty={handleUpdateQty}
          favorites={favorites}
          onToggleFav={toggleFav}
          compareIds={compareIds}
          onToggleCompare={toggleCompare}
        />

        {/* Seller Spotlight Callout */}
        <div
          style={{
            marginTop: 22,
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-color)',
            borderRadius: 18,
            padding: '14px 20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 14,
            flexWrap: 'wrap'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div
              style={{
                width: 42,
                height: 42,
                borderRadius: 12,
                background: 'var(--brand-hurmo-soft)',
                color: 'var(--brand-hurmo)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <Camera size={22} />
            </div>
            <div>
              <div style={{ fontWeight: 800, fontSize: 15 }}>{t.sellerStudio.title}</div>
              <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
                {t.sellerStudio.subtitle}
              </div>
            </div>
          </div>
          <button type="button" className="btn-hurmo" onClick={() => setSellerOpen(true)}>
            <Camera size={16} />
            {t.sellBtn}
          </button>
        </div>

        {/* Main Catalog */}
        <section id="catalog-section" className="catalog-layout">
          <aside className={`filter-sidebar ${mobileFiltersOpen ? 'mobile-open' : ''}`}>
            <div className="filter-section">
              <div className="filter-heading">
                <span>{t.filters}</span>
                <button
                  type="button"
                  onClick={resetFilters}
                  style={{ fontSize: 12, color: 'var(--brand-hurmo)', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 4 }}
                >
                  <RotateCcw size={12} /> {t.resetFilters}
                </button>
              </div>
            </div>

            <div className="filter-section">
              <div className="filter-heading">{t.allCategories}</div>
              {CATEGORIES.map((cat) => (
                <label key={cat.id} className="check-row">
                  <input
                    type="radio"
                    name="cat"
                    checked={activeCategory === cat.id}
                    onChange={() => setActiveCategory(cat.id)}
                  />
                  <span>{getText(cat.name, lang)}</span>
                </label>
              ))}
            </div>

            <div className="filter-section">
              <div className="filter-heading">{t.priceRange}</div>
              <div className="price-inputs">
                <input
                  type="number"
                  className="input-control"
                  placeholder={t.minPrice}
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                />
                <input
                  type="number"
                  className="input-control"
                  placeholder={t.maxPrice}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                />
              </div>
            </div>

            <div className="filter-section">
              <div className="filter-heading">{t.deliveryAndPay}</div>
              <label className="check-row">
                <input
                  type="checkbox"
                  checked={onlyExpress}
                  onChange={(e) => setOnlyExpress(e.target.checked)}
                />
                <span>{t.onlyExpress}</span>
              </label>
              <label className="check-row">
                <input
                  type="checkbox"
                  checked={onlyDiscounts}
                  onChange={(e) => setOnlyDiscounts(e.target.checked)}
                />
                <span>{t.onlyDiscounts}</span>
              </label>
              <label className="check-row">
                <input
                  type="checkbox"
                  checked={onlyMyProducts}
                  onChange={(e) => setOnlyMyProducts(e.target.checked)}
                />
                <span>
                  {t.onlyMyProducts} ({userProducts.length})
                </span>
              </label>
            </div>

            <div className="filter-section">
              <div className="filter-heading">{t.ratingFilter}</div>
              {[
                { val: 4.5, label: t.rating45 },
                { val: 4.0, label: t.rating40 }
              ].map((r) => (
                <label key={r.val} className="check-row">
                  <input
                    type="checkbox"
                    checked={minRating === r.val}
                    onChange={() => setMinRating(minRating === r.val ? 0 : r.val)}
                  />
                  <span>★ {r.label}</span>
                </label>
              ))}
            </div>

            <div className="filter-section">
              <div className="filter-heading">{t.brands}</div>
              <div style={{ maxHeight: 170, overflowY: 'auto' }}>
                {allBrands.map((b) => (
                  <label key={b} className="check-row">
                    <input
                      type="checkbox"
                      checked={selectedBrands.includes(b)}
                      onChange={() =>
                        setSelectedBrands((prev) =>
                          prev.includes(b) ? prev.filter((x) => x !== b) : [...prev, b]
                        )
                      }
                    />
                    <span>{b}</span>
                  </label>
                ))}
              </div>
            </div>
          </aside>

          <div>
            <div className="catalog-toolbar">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <button
                  type="button"
                  className="btn-secondary mobile-filter-toggle"
                  onClick={() => setMobileFiltersOpen((v) => !v)}
                >
                  <SlidersHorizontal size={15} />
                  {t.filters}
                </button>
                <span style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--text-secondary)' }}>
                  {filteredProducts.length} {t.foundItems}
                </span>
              </div>

              <div className="sort-pills">
                {[
                  { id: 'popular', label: t.sortPopular },
                  { id: 'price_asc', label: t.sortPriceAsc },
                  { id: 'price_desc', label: t.sortPriceDesc },
                  { id: 'rating', label: t.sortRating },
                  { id: 'newest', label: t.sortNewest }
                ].map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    className={`sort-pill ${sortBy === s.id ? 'active' : ''}`}
                    onClick={() => setSortBy(s.id)}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            {filteredProducts.length === 0 ? (
              <div
                style={{
                  background: 'var(--bg-surface)',
                  border: '1px solid var(--border-color)',
                  borderRadius: 20,
                  padding: '56px 20px',
                  textAlign: 'center'
                }}
              >
                <SearchX size={48} style={{ margin: '0 auto 12px', color: 'var(--text-muted)' }} />
                <h3 style={{ fontSize: 18, fontWeight: 800, marginBottom: 6 }}>{t.noResultsTitle}</h3>
                <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 16 }}>
                  {t.noResultsDesc}
                </p>
                <button type="button" className="btn-primary" onClick={resetFilters}>
                  {t.resetFilters}
                </button>
              </div>
            ) : (
              <div className="products-grid">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    t={t}
                    lang={lang}
                    onOpen={() => setSelectedProduct(product)}
                    cartQty={cartMap[product.id] || 0}
                    onAddToCart={() => handleAddToCart(product.id)}
                    onUpdateQty={(q) => handleUpdateQty(product.id, q)}
                    isFav={favorites.includes(product.id)}
                    onToggleFav={() => toggleFav(product.id)}
                    isCompared={compareIds.includes(product.id)}
                    onToggleCompare={() => toggleCompare(product.id)}
                  />
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <HurmoLogo subtitle={t.tagline} />
              <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginTop: 12, maxWidth: 340 }}>
                {t.footer.aboutDesc}
              </p>
            </div>
            <div>
              <h4 style={{ fontSize: 14, fontWeight: 800, marginBottom: 10 }}>{t.footer.buyers}</h4>
              <div style={{ display: 'grid', gap: 6, fontSize: 13, color: 'var(--text-secondary)' }}>
                {t.footer.buyersLinks.map((lnk) => (
                  <span key={lnk}>{lnk}</span>
                ))}
              </div>
            </div>
            <div>
              <h4 style={{ fontSize: 14, fontWeight: 800, marginBottom: 10 }}>{t.footer.sellers}</h4>
              <div style={{ display: 'grid', gap: 6, fontSize: 13, color: 'var(--text-secondary)' }}>
                {t.footer.sellersLinks.map((lnk) => (
                  <span key={lnk}>{lnk}</span>
                ))}
              </div>
            </div>
            <div>
              <h4 style={{ fontSize: 14, fontWeight: 800, marginBottom: 10 }}>{t.footer.support}</h4>
              <div style={{ fontSize: 13, color: 'var(--text-secondary)', display: 'grid', gap: 6 }}>
                <span>+998 (71) 200-44-55</span>
                <span>support@hurmomarket.uz</span>
                <span>Toshkent, Amir Temur 108</span>
              </div>
            </div>
          </div>
          <div
            style={{
              paddingTop: 18,
              borderTop: '1px solid var(--border-color)',
              fontSize: 12.5,
              color: 'var(--text-muted)',
              display: 'flex',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 10
            }}
          >
            <span>{t.footer.rights}</span>
            <span>Promo: HURMO10 (-10%)</span>
          </div>
        </div>
      </footer>

      {/* Modals & Drawers */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          t={t}
          lang={lang}
          onClose={() => setSelectedProduct(null)}
          cartQty={cartMap[selectedProduct.id] || 0}
          onAddToCart={handleAddToCart}
          onUpdateQty={handleUpdateQty}
          isFav={favorites.includes(selectedProduct.id)}
          onToggleFav={toggleFav}
          isCompared={compareIds.includes(selectedProduct.id)}
          onToggleCompare={toggleCompare}
          onSubmitReview={handleSubmitReview}
        />
      )}

      {cartOpen && (
        <CartDrawer
          t={t}
          lang={lang}
          products={products}
          cartMap={cartMap}
          onUpdateQty={handleUpdateQty}
          onClearCart={() => setCartMap({})}
          onClose={() => setCartOpen(false)}
          onPlaceOrder={handlePlaceOrder}
        />
      )}

      {sellerOpen && (
        <SellerStudioModal
          t={t}
          lang={lang}
          userProducts={userProducts}
          onClose={() => setSellerOpen(false)}
          onCreateProduct={handleCreateProduct}
          onUpdateProduct={handleUpdateProduct}
          onDeleteProduct={handleDeleteProduct}
        />
      )}

      {ordersOpen && (
        <OrdersModal
          t={t}
          lang={lang}
          orders={orders}
          onClose={() => setOrdersOpen(false)}
          onAdvanceStatus={handleAdvanceOrder}
        />
      )}

      {compareOpen && (
        <CompareModal
          t={t}
          lang={lang}
          products={products.filter((p) => compareIds.includes(p.id))}
          onClose={() => setCompareOpen(false)}
          onRemove={toggleCompare}
          onClear={() => setCompareIds([])}
          onAddToCart={handleAddToCart}
        />
      )}

      {favoritesOpen && (
        <FavoritesModal
          t={t}
          lang={lang}
          products={products.filter((p) => favorites.includes(p.id))}
          onClose={() => setFavoritesOpen(false)}
          onToggleFav={toggleFav}
          onAddToCart={handleAddToCart}
          onOpenProduct={setSelectedProduct}
        />
      )}

      {cityOpen && (
        <CityModal
          t={t}
          lang={lang}
          cityId={cityId}
          onSelectCity={setCityId}
          onClose={() => setCityOpen(false)}
        />
      )}

      {phoneOpen && <PhoneAccessModal t={t} onClose={() => setPhoneOpen(false)} />}

      {/* Mobile Bottom Navigation */}
      <nav className="mobile-bottom-nav" aria-label="Mobile Navigation">
        <button
          type="button"
          className="mobile-nav-btn"
          onClick={() => {
            resetFilters();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <Home size={20} />
          <span>{t.mobileNav.home}</span>
        </button>

        <button
          type="button"
          className="mobile-nav-btn"
          onClick={() => {
            document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth' });
          }}
        >
          <LayoutGrid size={20} />
          <span>{t.mobileNav.catalog}</span>
        </button>

        <button
          type="button"
          className="mobile-nav-btn sell-center"
          onClick={() => setSellerOpen(true)}
        >
          <span className="mobile-nav-sell-pill">
            <Camera size={20} />
          </span>
          <span>{t.mobileNav.sell}</span>
        </button>

        <button type="button" className="mobile-nav-btn" onClick={() => setCartOpen(true)}>
          <ShoppingCart size={20} />
          <span>{t.mobileNav.cart}</span>
          {cartCount > 0 && <span className="mobile-nav-badge">{cartCount}</span>}
        </button>

        <button type="button" className="mobile-nav-btn" onClick={() => setOrdersOpen(true)}>
          <Package size={20} />
          <span>{t.mobileNav.orders}</span>
          {orders.length > 0 && <span className="mobile-nav-badge">{orders.length}</span>}
        </button>
      </nav>

      {toast && (
        <div className="toast-pill" role="status">
          <CheckCircle2 size={18} color="#FFCC00" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
