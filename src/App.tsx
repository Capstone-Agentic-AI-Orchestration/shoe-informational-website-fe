import { useEffect, useRef, useState } from 'react';

type Product = {
  name: string;
  category: 'Everyday' | 'Leather' | 'Trail';
  note: string;
  image: string;
  alt: string;
  materials: string;
  specs: string;
  sizes: string;
  price: string;
};

const silhouettes: Product[] = [
  { name: 'Road Runner', category: 'Everyday', note: 'Light on its feet. Ready for the long way home.', image: '/images/shoe-runner.jpg', alt: 'Kestrel Road Runner sneaker, shown in profile against a warm studio backdrop', materials: 'Breathable recycled knit upper, cushioned foam midsole, and a durable rubber outsole.', specs: 'Low profile · 8 mm drop · Everyday cushioning', sizes: 'US 5–13 · Half sizes available', price: '$148' },
  { name: 'Craft Leather Low-Top', category: 'Leather', note: 'An everyday form, cut from supple full-grain leather.', image: '/images/shoe-leather.jpg', alt: 'Kestrel Craft Leather Low-Top in full-grain leather, photographed in profile', materials: 'Responsibly sourced full-grain leather upper, leather-lined collar, and natural rubber sole.', specs: 'Low profile · Hand-finished seams · Leather footbed', sizes: 'US 5–13 · Half sizes available', price: '$178' },
  { name: 'All-Weather Trail', category: 'Trail', note: 'Considered grip and weather-ready protection for the open path.', image: '/images/shoe-trail.jpg', alt: 'Kestrel All-Weather Trail shoe with rugged tread and weather-ready upper', materials: 'Weather-resistant knit, protective overlays, and grippy recycled rubber outsole.', specs: 'Trail profile · Water-repellent finish · Lugged traction', sizes: 'US 5–13 · Half sizes available', price: '$168' },
];
const filters = ['All', 'Everyday', 'Leather', 'Trail'] as const;
type Filter = typeof filters[number];

export function App() {
  const [filter, setFilter] = useState<Filter>('All');
  const [selected, setSelected] = useState<Product | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [imageError, setImageError] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const menuRef = useRef<HTMLElement>(null);
  const lastTrigger = useRef<HTMLElement | null>(null);
  const products = silhouettes.filter((shoe) => filter === 'All' || shoe.category === filter);
  const detailProduct = selected ?? silhouettes[0];

  useEffect(() => {
    if (!selected) return;
    const dialog = dialogRef.current;
    dialog?.showModal();
    dialog?.querySelector<HTMLElement>('[data-dialog-close]')?.focus();
    return () => { if (dialog?.open) dialog.close(); };
  }, [selected]);

  useEffect(() => {
    if (!menuOpen) return;
    const menu = menuRef.current;
    const focusable = () => Array.from(menu?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') ?? []);
    focusable()[0]?.focus();
    const trap = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setMenuOpen(false); return; }
      if (event.key !== 'Tab') return;
      const items = focusable();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && (document.activeElement === first || !menu?.contains(document.activeElement))) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', trap);
    return () => document.removeEventListener('keydown', trap);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);
  const openProduct = (product: Product, trigger: HTMLElement) => {
    lastTrigger.current = trigger;
    setSelected(product);
  };
  const closeProduct = () => {
    setSelected(null);
    window.setTimeout(() => lastTrigger.current?.focus(), 0);
  };

  return (
    <div className="min-h-screen bg-stone text-ink antialiased">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Kestrel Footwear home">KESTREL<span> / FOOTWEAR</span></a>
        <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={() => setMenuOpen(true)}>Menu <span aria-hidden="true">☰</span></button>
        <nav id="primary-navigation" ref={menuRef} aria-label="Main navigation" className={`site-nav ${menuOpen ? 'is-open' : ''}`}>
          <div className="drawer-heading"><span className="wordmark">KESTREL<span> / FOOTWEAR</span></span><button type="button" className="drawer-close" onClick={closeMenu} aria-label="Close navigation">×</button></div>
          <a href="#collection" onClick={closeMenu}>Collection</a><a href="#craft" onClick={closeMenu}>Craft</a><a href="#sizing" onClick={closeMenu}>Sizing</a><a href="#visit" onClick={closeMenu}>Visit</a>
          <a className="header-cta" href="#visit" onClick={closeMenu}>Book Fitting <span aria-hidden="true">↗</span></a>
        </nav>
      </header>
      <main id="main-content">
        <section id="top" className="hero-section">
          <div className="hero-editorial">
            <figure className="hero-image"><img src="/images/hero-flagship.jpg" alt="The Kestrel flagship collection arranged in warm natural light" onError={() => setImageError(true)} /><figcaption>Considered from the ground up · Kestrel Footwear</figcaption></figure>
            {imageError && <p className="image-status" role="status">The flagship photograph is unavailable. Explore the collection below.</p>}
            <div className="hero-copy"><p className="eyebrow">Made for the miles that matter</p><h1>Good shoes.<br /><em>Grounded living.</em></h1><p className="hero-intro">Thoughtful footwear, made with honest materials and built to take the long way.</p><div className="hero-actions"><a className="button-primary" href="#collection">Explore the collection <span aria-hidden="true">↗</span></a><a className="text-link" href="#craft">Discover our craft <span aria-hidden="true">↓</span></a></div></div>
          </div>
        </section>
        <section id="collection" className="collection-section" aria-labelledby="collection-title">
          <div className="section-heading"><div><p className="eyebrow">The Kestrel line</p><h2 id="collection-title">Three ways to move.</h2></div><p>Everyday silhouettes, shaped by purpose and made to wear in beautifully.</p></div>
          <div className="filter-row" role="group" aria-label="Filter shoes by use">
            {filters.map((item) => <button key={item} type="button" className={filter === item ? 'filter-button active' : 'filter-button'} aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>)}
          </div>
          {products.length ? <div className="product-grid">{products.map((shoe, index) => <article className="product-card" key={shoe.name}><button type="button" className="product-trigger" onClick={(event) => openProduct(shoe, event.currentTarget)} aria-label={`View ${shoe.name} details`}><span className="product-image"><img src={shoe.image} alt={shoe.alt} loading="lazy" /><span className="product-number">0{index + 1}</span><span className="view-details">View details ↗</span></span><span className="product-copy"><span className="product-title">{shoe.name}</span><span className="product-note">{shoe.note}</span></span></button></article>)}</div> : <p className="empty-state" role="status">No shoes match this filter. Choose another category.</p>}
        </section>
        <section id="craft" className="craft-section" aria-labelledby="craft-title">
          <figure className="craft-image"><img src="/images/shoe-leather.jpg" alt="Close view of the leather upper and careful stitching on a Kestrel shoe" loading="lazy" /></figure>
          <div className="craft-copy"><p className="eyebrow">Materials, with intention</p><h2 id="craft-title">Made to be<br /><em>worn, not kept.</em></h2><p>We choose dependable materials, thoughtful construction, and familiar forms that only get better with time.</p>
            <ul className="material-list"><li><span>01</span><div><h3>Breathable knit</h3><p>Light, airy recycled yarn moves with you from the first step.</p></div></li><li><span>02</span><div><h3>Full-grain leather</h3><p>Supple, responsibly sourced hides develop a character all their own.</p></div></li><li><span>03</span><div><h3>All-weather traction</h3><p>Grounded rubber outsoles hold steady when the path turns uncertain.</p></div></li></ul>
          </div>
        </section>
        <section id="sizing" className="planned-anchor" aria-label="Sizing guide"><span className="sr-only">Sizing guide coming soon</span></section>
        <section id="visit" className="visit-section" aria-labelledby="visit-title">
          <div className="visit-copy"><p className="eyebrow">Come by, try them on</p><h2 id="visit-title">A better fit<br /><em>starts here.</em></h2><p>Our first flagship is a place to slow down, find your size, and meet the people behind the shoes.</p><a className="visit-link" href="#visit">Book an in-store fitting <span aria-hidden="true">↗</span></a></div>
          <figure className="visit-image"><img src="/images/store-boutique.jpg" alt="Inside the Kestrel Footwear flagship boutique, with shoes displayed on timber shelves" loading="lazy" /></figure>
        </section>
      </main>
      <footer className="site-footer"><a className="wordmark" href="#top">KESTREL<span> / FOOTWEAR</span></a><p>Thoughtful footwear for wherever you’re headed.</p><a href="#top">Back to top ↑</a></footer>
      <dialog ref={dialogRef} className="product-dialog" aria-labelledby="dialog-title" onCancel={(event) => { event.preventDefault(); closeProduct(); }} onClick={(event) => { if (event.target === dialogRef.current) closeProduct(); }}>
        <div className="dialog-content"><button type="button" data-dialog-close className="dialog-close" aria-label="Close product details" onClick={closeProduct}>×</button><img className="dialog-image" src={detailProduct.image} alt={detailProduct.alt} /><div className="dialog-copy"><p className="eyebrow">Kestrel silhouette</p><h2 id="dialog-title">{detailProduct.name}</h2><p>{detailProduct.note}</p><dl><div><dt>Specifications</dt><dd>{detailProduct.specs}</dd></div><div><dt>Materials</dt><dd>{detailProduct.materials}</dd></div><div><dt>Available sizes</dt><dd>{detailProduct.sizes}</dd></div></dl><p className="price-note">Indicative in-store price <strong>{detailProduct.price}</strong></p></div></div>
      </dialog>
    </div>
  );
}
