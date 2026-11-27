import React, { useState, useRef, useEffect } from 'react';
import {
  X,
  Camera,
  Upload,
  Wand2,
  RefreshCw,
  Check,
  Trash2,
  Edit3,
  Plus
} from 'lucide-react';
import { CATEGORIES } from '../data/seedData';
import {
  formatPrice,
  getText,
  SELLER_TEMPLATES,
  generateAutoDetails
} from '../utils/format';

const FILTER_PRESETS = [
  { id: 'original', css: 'none' },
  { id: 'studio', css: 'brightness(1.08) contrast(1.07) saturate(1.06)' },
  { id: 'warm', css: 'brightness(1.05) sepia(0.14) saturate(1.18)' },
  { id: 'contrast', css: 'contrast(1.16) saturate(1.15) brightness(1.02)' }
];

async function renderStyledDataUrl(srcUrl, filterCss, badgeLabel) {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const size = 900;
      const canvas = document.createElement('canvas');
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext('2d');

      ctx.fillStyle = '#F6F7F9';
      ctx.fillRect(0, 0, size, size);

      const scale = Math.max(size / img.width, size / img.height);
      const dw = img.width * scale;
      const dh = img.height * scale;
      const dx = (size - dw) / 2;
      const dy = (size - dh) / 2;

      ctx.save();
      ctx.filter = filterCss || 'none';
      ctx.drawImage(img, dx, dy, dw, dh);
      ctx.restore();

      if (badgeLabel) {
        ctx.save();
        ctx.fillStyle = '#FFCC00';
        ctx.beginPath();
        ctx.roundRect(28, 28, Math.max(150, badgeLabel.length * 16 + 38), 46, 12);
        ctx.fill();
        ctx.fillStyle = '#18181B';
        ctx.font = '800 22px sans-serif';
        ctx.textBaseline = 'middle';
        ctx.fillText(badgeLabel, 48, 52);
        ctx.restore();
      }

      resolve(canvas.toDataURL('image/jpeg', 0.88));
    };
    img.onerror = () => resolve(srcUrl);
    img.src = srcUrl;
  });
}

export function SellerStudioModal({
  t,
  lang,
  userProducts,
  onClose,
  onCreateProduct,
  onUpdateProduct,
  onDeleteProduct
}) {
  const [tab, setTab] = useState('add'); // 'add' | 'list'
  const [editingId, setEditingId] = useState(null);

  const [images, setImages] = useState([]);
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);
  const [photoFilter, setPhotoFilter] = useState('studio');
  const [photoBadge, setPhotoBadge] = useState('YANGI');

  const [cameraOpen, setCameraOpen] = useState(false);
  const [facingMode, setFacingMode] = useState('environment');
  const [cameraError, setCameraError] = useState('');
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const cameraInputRef = useRef(null);

  const [titleUz, setTitleUz] = useState('');
  const [titleRu, setTitleRu] = useState('');
  const [category, setCategory] = useState('hurmo_food');
  const [price, setPrice] = useState('190000');
  const [oldPrice, setOldPrice] = useState('250000');
  const [brand, setBrand] = useState('Hurmo Seller');
  const [sellerName, setSellerName] = useState('Mening Do‘konim');
  const [descUz, setDescUz] = useState('');
  const [descRu, setDescRu] = useState('');
  const [specs, setSpecs] = useState([
    { keyUz: 'Holati', keyRu: 'Состояние', valUz: 'Yangi', valRu: 'Новый' }
  ]);
  const [saving, setSaving] = useState(false);

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setCameraOpen(false);
  };

  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  const startCamera = async (mode = facingMode) => {
    setCameraError('');
    // On mobile browsers over plain LAN HTTP (non-HTTPS), navigator.mediaDevices is unavailable;
    // directly invoke the native mobile camera file-capture input instead.
    if (!window.isSecureContext || !navigator.mediaDevices?.getUserMedia) {
      cameraInputRef.current?.click();
      return;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: mode, width: { ideal: 1080 }, height: { ideal: 1080 } },
        audio: false
      });
      streamRef.current = stream;
      setCameraOpen(true);
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      }, 60);
    } catch {
      // Fallback gracefully to native camera / picker on mobile devices
      if (/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)) {
        cameraInputRef.current?.click();
      } else {
        setCameraError(t.sellerStudio.cameraError);
      }
      setCameraOpen(false);
    }
  };

  const snapPhoto = () => {
    const video = videoRef.current;
    if (!video) return;
    const size = Math.min(video.videoWidth || 720, video.videoHeight || 720);
    const sx = ((video.videoWidth || size) - size) / 2;
    const sy = ((video.videoHeight || size) - size) / 2;
    const canvas = document.createElement('canvas');
    canvas.width = 900;
    canvas.height = 900;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(video, sx, sy, size, size, 0, 0, 900, 900);
    const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
    setImages((prev) => {
      const next = [...prev, dataUrl];
      setActivePhotoIdx(next.length - 1);
      return next;
    });
    stopCamera();
  };

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files || []);
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setImages((prev) => {
            const next = [...prev, reader.result];
            setActivePhotoIdx(next.length - 1);
            return next;
          });
        }
      };
      reader.readAsDataURL(file);
    });
    e.target.value = '';
  };

  const handleAutoFill = (tplCategory) => {
    const details = generateAutoDetails(titleUz || titleRu, tplCategory || category);
    setCategory(details.category);
    setTitleUz(details.titleUz);
    setTitleRu(details.titleRu);
    setBrand(details.brand);
    setPrice(String(details.price));
    setOldPrice(String(details.oldPrice));
    setDescUz(details.descriptionUz);
    setDescRu(details.descriptionRu);
    setSpecs(details.specs);
  };

  const resetForm = () => {
    setEditingId(null);
    setImages([]);
    setActivePhotoIdx(0);
    setTitleUz('');
    setTitleRu('');
    setCategory('hurmo_food');
    setPrice('190000');
    setOldPrice('250000');
    setDescUz('');
    setDescRu('');
    setSpecs([{ keyUz: 'Holati', keyRu: 'Состояние', valUz: 'Yangi', valRu: 'Новый' }]);
  };

  const startEditing = (prod) => {
    setEditingId(prod.id);
    setImages(prod.images || []);
    setActivePhotoIdx(0);
    setTitleUz(getText(prod.title, 'uz'));
    setTitleRu(getText(prod.title, 'ru'));
    setCategory(prod.category || 'hurmo_food');
    setPrice(String(prod.price || 100000));
    setOldPrice(prod.oldPrice ? String(prod.oldPrice) : '');
    setBrand(prod.brand || 'Hurmo Seller');
    setSellerName(prod.seller?.name || 'Mening Do‘konim');
    setDescUz(getText(prod.description, 'uz'));
    setDescRu(getText(prod.description, 'ru'));
    setSpecs(
      (prod.specs || []).map((s) => ({
        keyUz: getText(s.key, 'uz'),
        keyRu: getText(s.key, 'ru'),
        valUz: getText(s.value, 'uz'),
        valRu: getText(s.value, 'ru')
      }))
    );
    setTab('add');
  };

  const handlePublish = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const presetCss = FILTER_PRESETS.find((f) => f.id === photoFilter)?.css || 'none';
      const sourceImages = images.length > 0 ? images : ['/images/prod-dates.jpg'];

      const processedImages = await Promise.all(
        sourceImages.map((src, idx) =>
          src.startsWith('data:image/')
            ? renderStyledDataUrl(src, presetCss, idx === 0 ? photoBadge : '')
            : Promise.resolve(src)
        )
      );

      const finalTitleUz = titleUz.trim() || titleRu.trim() || 'Yangi Mahsulot';
      const finalTitleRu = titleRu.trim() || finalTitleUz;
      const auto = generateAutoDetails(finalTitleUz, category);

      const payload = {
        category,
        brand: brand.trim() || 'Hurmo Seller',
        seller: { name: sellerName.trim() || 'Mening Do‘konim', rating: 5.0, verified: true },
        title: { uz: finalTitleUz, ru: finalTitleRu },
        description: {
          uz: descUz.trim() || auto.descriptionUz,
          ru: descRu.trim() || auto.descriptionRu
        },
        price: Number(price) || auto.price,
        oldPrice: Number(oldPrice) || null,
        images: processedImages,
        badges: ['new', 'seller_added', 'fast_delivery'],
        specs: specs
          .filter((s) => s.keyUz.trim() || s.valUz.trim())
          .map((s) => ({
            key: { uz: s.keyUz, ru: s.keyRu || s.keyUz },
            value: { uz: s.valUz, ru: s.valRu || s.valUz }
          }))
      };

      if (editingId) {
        await onUpdateProduct(editingId, payload);
      } else {
        await onCreateProduct(payload);
      }
      resetForm();
      onClose();
    } finally {
      setSaving(false);
    }
  };

  const activeFilterCss = FILTER_PRESETS.find((f) => f.id === photoFilter)?.css || 'none';

  return (
    <div className="modal-backdrop" onClick={() => { stopCamera(); onClose(); }}>
      <div className="modal-card" style={{ maxWidth: 1040 }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h2 style={{ fontSize: 19, fontWeight: 800 }}>{t.sellerStudio.title}</h2>
            <p style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>{t.sellerStudio.subtitle}</p>
          </div>
          <button
            type="button"
            className="close-btn"
            onClick={() => { stopCamera(); onClose(); }}
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        <div style={{ padding: '12px 22px 0', display: 'flex', gap: 8, borderBottom: '1px solid var(--border-color)', paddingBottom: 12 }}>
          <button
            type="button"
            className={`sort-pill ${tab === 'add' ? 'active' : ''}`}
            onClick={() => setTab('add')}
          >
            <Camera size={14} style={{ display: 'inline', marginRight: 6 }} />
            {t.sellerStudio.tabAdd}
          </button>
          <button
            type="button"
            className={`sort-pill ${tab === 'list' ? 'active' : ''}`}
            onClick={() => { stopCamera(); setTab('list'); }}
          >
            {t.sellerStudio.tabMyList} ({userProducts.length})
          </button>
        </div>

        <div className="modal-body">
          {tab === 'list' ? (
            userProducts.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '44px 16px', color: 'var(--text-secondary)' }}>
                {t.sellerStudio.noUserProducts}
              </div>
            ) : (
              <div style={{ display: 'grid', gap: 12 }}>
                {userProducts.map((up) => (
                  <div
                    key={up.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 14,
                      padding: 12,
                      borderRadius: 16,
                      border: '1px solid var(--border-color)',
                      background: 'var(--bg-subtle)'
                    }}
                  >
                    <img
                      src={up.images[0]}
                      alt=""
                      style={{ width: 68, height: 68, borderRadius: 12, objectFit: 'cover' }}
                    />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 700, fontSize: 14.5 }}>{getText(up.title, lang)}</div>
                      <div style={{ fontSize: 13.5, fontWeight: 800, color: 'var(--brand-hurmo)' }}>
                        {formatPrice(up.price)} {t.currency}
                      </div>
                    </div>
                    <button type="button" className="btn-secondary" onClick={() => startEditing(up)}>
                      <Edit3 size={15} />
                      {t.sellerStudio.editBtn}
                    </button>
                    <button
                      type="button"
                      className="btn-secondary"
                      style={{ color: 'var(--brand-red)' }}
                      onClick={() => onDeleteProduct(up.id)}
                    >
                      <Trash2 size={15} />
                      {t.sellerStudio.deleteBtn}
                    </button>
                  </div>
                ))}
              </div>
            )
          ) : (
            <form onSubmit={handlePublish} className="studio-grid">
              {/* Left: Live Camera & Photo Design */}
              <div className="camera-stage">
                <div style={{ fontWeight: 800, fontSize: 14.5 }}>{t.sellerStudio.stepPhoto}</div>

                <div className="camera-preview-box">
                  {cameraOpen ? (
                    <video ref={videoRef} autoPlay playsInline muted />
                  ) : images[activePhotoIdx] ? (
                    <>
                      <img
                        src={images[activePhotoIdx]}
                        alt="Preview"
                        style={{ filter: activeFilterCss }}
                      />
                      {photoBadge && <span className="photo-badge-preview">{photoBadge}</span>}
                    </>
                  ) : (
                    <div style={{ textAlign: 'center', color: '#9CA3AF', padding: 24 }}>
                      <Camera size={46} style={{ margin: '0 auto 10px', opacity: 0.7 }} />
                      <div style={{ fontSize: 13 }}>{t.sellerStudio.openCamera} / {t.sellerStudio.uploadFile}</div>
                    </div>
                  )}
                </div>

                {cameraError && (
                  <div style={{ fontSize: 12.5, color: 'var(--brand-red)', fontWeight: 600 }}>
                    {cameraError}
                  </div>
                )}

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {!cameraOpen ? (
                    <button type="button" className="btn-hurmo" style={{ flex: 1 }} onClick={() => startCamera()}>
                      <Camera size={16} />
                      {t.sellerStudio.openCamera}
                    </button>
                  ) : (
                    <>
                      <button type="button" className="btn-primary" style={{ flex: 1 }} onClick={snapPhoto}>
                        <Check size={16} />
                        {t.sellerStudio.snapPhoto}
                      </button>
                      <button
                        type="button"
                        className="btn-secondary"
                        onClick={() => {
                          const nextMode = facingMode === 'environment' ? 'user' : 'environment';
                          setFacingMode(nextMode);
                          startCamera(nextMode);
                        }}
                      >
                        <RefreshCw size={15} />
                      </button>
                      <button type="button" className="btn-secondary" onClick={stopCamera}>
                        <X size={15} />
                      </button>
                    </>
                  )}

                  <input
                    ref={cameraInputRef}
                    type="file"
                    accept="image/*"
                    capture="environment"
                    hidden
                    onChange={handleFileUpload}
                  />

                  <label className="btn-secondary" style={{ cursor: 'pointer', flex: 1 }}>
                    <Upload size={16} />
                    <span>{t.sellerStudio.uploadFile}</span>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      hidden
                      onChange={handleFileUpload}
                    />
                  </label>
                </div>

                {images.length > 0 && (
                  <div className="thumb-strip">
                    {images.map((src, i) => (
                      <div
                        key={i}
                        className={`thumb-item ${activePhotoIdx === i ? 'active' : ''}`}
                        onClick={() => setActivePhotoIdx(i)}
                      >
                        <img src={src} alt="" />
                        <button
                          type="button"
                          className="thumb-remove"
                          onClick={(e) => {
                            e.stopPropagation();
                            setImages((prev) => prev.filter((_, idx) => idx !== i));
                            setActivePhotoIdx(0);
                          }}
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {/* Photo Design Controls */}
                <div style={{ paddingTop: 8, borderTop: '1px solid var(--border-color)' }}>
                  <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 8 }}>
                    {t.sellerStudio.photoDesignTitle}
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 10 }}>
                    {[
                      { id: 'original', label: t.sellerStudio.filterOriginal },
                      { id: 'studio', label: t.sellerStudio.filterStudio },
                      { id: 'warm', label: t.sellerStudio.filterWarm },
                      { id: 'contrast', label: t.sellerStudio.filterContrast }
                    ].map((fp) => (
                      <button
                        key={fp.id}
                        type="button"
                        className={`sort-pill ${photoFilter === fp.id ? 'active' : ''}`}
                        onClick={() => setPhotoFilter(fp.id)}
                      >
                        {fp.label}
                      </button>
                    ))}
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                    <span style={{ fontSize: 12, color: 'var(--text-secondary)', fontWeight: 600 }}>
                      {t.sellerStudio.frameLabel}
                    </span>
                    {['YANGI', 'SUPER NARX', '-20%', 'HURMO', ''].map((b) => (
                      <button
                        key={b || 'none'}
                        type="button"
                        className={`sort-pill ${photoBadge === b ? 'active' : ''}`}
                        onClick={() => setPhotoBadge(b)}
                      >
                        {b || '—'}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right: Smart Auto-Fill + Product Details */}
              <div style={{ display: 'grid', gap: 12, alignContent: 'start' }}>
                <div
                  style={{
                    background: 'var(--brand-hurmo-soft)',
                    border: '1px solid rgba(255, 107, 0, 0.25)',
                    borderRadius: 16,
                    padding: 12
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 8 }}>
                    <span style={{ fontSize: 12.5, fontWeight: 700 }}>
                      {t.sellerStudio.autoFillHint}
                    </span>
                    <button
                      type="button"
                      className="btn-hurmo"
                      style={{ padding: '7px 12px', fontSize: 12.5 }}
                      onClick={() => handleAutoFill()}
                    >
                      <Wand2 size={14} />
                      {t.sellerStudio.autoFillBtn}
                    </button>
                  </div>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
                    <span style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--text-secondary)' }}>
                      {t.sellerStudio.quickTemplates}
                    </span>
                    {SELLER_TEMPLATES.map((tpl) => (
                      <button
                        key={tpl.id}
                        type="button"
                        className="sort-pill"
                        style={{ background: 'var(--bg-surface)' }}
                        onClick={() => handleAutoFill(tpl.category)}
                      >
                        {getText(tpl.label, lang)}
                      </button>
                    ))}
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                  <div>
                    <label style={{ fontSize: 12.5, fontWeight: 700, display: 'block', marginBottom: 4 }}>
                      {t.sellerStudio.productNameUz}
                    </label>
                    <input
                      required
                      className="input-control"
                      value={titleUz}
                      onChange={(e) => setTitleUz(e.target.value)}
                      placeholder="Masalan: Shokoladli Hurmo 2kg"
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: 12.5, fontWeight: 700, display: 'block', marginBottom: 4 }}>
                      {t.sellerStudio.productNameRu}
                    </label>
                    <input
                      className="input-control"
                      value={titleRu}
                      onChange={(e) => setTitleRu(e.target.value)}
                      placeholder="Напр: Хурма Шоколадная 2кг"
                    />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
                  <div>
                    <label style={{ fontSize: 12.5, fontWeight: 700, display: 'block', marginBottom: 4 }}>
                      {t.sellerStudio.categoryLabel}
                    </label>
                    <select
                      className="input-control"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                    >
                      {CATEGORIES.filter((c) => c.id !== 'all').map((c) => (
                        <option key={c.id} value={c.id}>
                          {getText(c.name, lang)}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label style={{ fontSize: 12.5, fontWeight: 700, display: 'block', marginBottom: 4 }}>
                      {t.sellerStudio.priceLabel}
                    </label>
                    <input
                      required
                      type="number"
                      min="1000"
                      className="input-control"
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: 12.5, fontWeight: 700, display: 'block', marginBottom: 4 }}>
                      {t.sellerStudio.oldPriceLabel}
                    </label>
                    <input
                      type="number"
                      className="input-control"
                      value={oldPrice}
                      onChange={(e) => setOldPrice(e.target.value)}
                    />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                  <div>
                    <label style={{ fontSize: 12.5, fontWeight: 700, display: 'block', marginBottom: 4 }}>
                      {t.sellerStudio.brandLabel}
                    </label>
                    <input className="input-control" value={brand} onChange={(e) => setBrand(e.target.value)} />
                  </div>
                  <div>
                    <label style={{ fontSize: 12.5, fontWeight: 700, display: 'block', marginBottom: 4 }}>
                      {t.sellerStudio.sellerLabel}
                    </label>
                    <input
                      className="input-control"
                      value={sellerName}
                      onChange={(e) => setSellerName(e.target.value)}
                    />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                  <div>
                    <label style={{ fontSize: 12.5, fontWeight: 700, display: 'block', marginBottom: 4 }}>
                      {t.sellerStudio.descUz}
                    </label>
                    <textarea
                      rows={2}
                      className="input-control"
                      value={descUz}
                      onChange={(e) => setDescUz(e.target.value)}
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: 12.5, fontWeight: 700, display: 'block', marginBottom: 4 }}>
                      {t.sellerStudio.descRu}
                    </label>
                    <textarea
                      rows={2}
                      className="input-control"
                      value={descRu}
                      onChange={(e) => setDescRu(e.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                    <label style={{ fontSize: 12.5, fontWeight: 700 }}>{t.sellerStudio.specsLabel}</label>
                    <button
                      type="button"
                      className="sort-pill"
                      onClick={() =>
                        setSpecs((prev) => [...prev, { keyUz: '', keyRu: '', valUz: '', valRu: '' }])
                      }
                    >
                      <Plus size={12} style={{ display: 'inline' }} /> {t.sellerStudio.addSpec}
                    </button>
                  </div>
                  <div style={{ display: 'grid', gap: 6 }}>
                    {specs.map((sp, i) => (
                      <div key={i} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr auto', gap: 6 }}>
                        <input
                          className="input-control"
                          placeholder="Masalan: Rang / Цвет"
                          value={sp.keyUz}
                          onChange={(e) => {
                            const next = [...specs];
                            next[i] = { ...next[i], keyUz: e.target.value, keyRu: e.target.value };
                            setSpecs(next);
                          }}
                        />
                        <input
                          className="input-control"
                          placeholder="Qiymat / Значение"
                          value={sp.valUz}
                          onChange={(e) => {
                            const next = [...specs];
                            next[i] = { ...next[i], valUz: e.target.value, valRu: e.target.value };
                            setSpecs(next);
                          }}
                        />
                        <button
                          type="button"
                          className="close-btn"
                          onClick={() => setSpecs((prev) => prev.filter((_, idx) => idx !== i))}
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={saving}
                  className="btn-primary"
                  style={{ width: '100%', padding: 14, fontSize: 15, marginTop: 4 }}
                >
                  {editingId ? t.sellerStudio.updateBtn : t.sellerStudio.publishBtn}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
