import { useEffect, useRef, useState } from 'react';

import { lookupFootLength, sizeRows } from './sizeGuide';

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

type FittingRequest = { fullName: string; email: string; model: string; shoeSize: string; visitDate: string; notes: string };
type FittingErrors = Partial<Record<'fullName' | 'email' | 'model' | 'shoeSize' | 'visitDate', string>>;
const emptyRequest: FittingRequest = { fullName: '', email: '', model: '', shoeSize: '', visitDate: '', notes: '' };
export const fittingRequestForModel = (model: string): FittingRequest => ({ ...emptyRequest, model });
export const newFittingRequest = (): FittingRequest => ({ ...emptyRequest });
export function prepareFittingSubmission(request: FittingRequest, today: string): { errors: FittingErrors; confirmation: FittingRequest | null } {
  const errors = validateFittingRequest(request, today);
  return { errors, confirmation: Object.keys(errors).length === 0 ? request : null };
}
export function validateFittingRequest(request: FittingRequest, today = new Date().toISOString().slice(0, 10)): FittingErrors {
  const errors: FittingErrors = {};
  if (!request.fullName.trim()) errors.fullName = 'Enter your full name.';
  if (!request.email.trim()) errors.email = 'Enter your email address.';
  else if (!request.email.trim().includes('@') || !request.email.trim().split('@')[1]?.includes('.') || /\\s/.test(request.email.trim())) errors.email = 'Enter a valid email address.';
  if (!request.model) errors.model = 'Choose a preferred model.';
  if (!request.shoeSize) errors.shoeSize = 'Choose your shoe size.';
  if (!request.visitDate) errors.visitDate = 'Choose a visit date.';
  else if (request.visitDate <= today) errors.visitDate = 'Choose a future visit date.';
  return errors;
}

export function App() {
  const [filter, setFilter] = useState<Filter>('All');
  const [selected, setSelected] = useState<Product | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [footLength, setFootLength] = useState('25');
  const [request, setRequest] = useState<FittingRequest>(emptyRequest);
  const [errors, setErrors] = useState<FittingErrors>({});
  const [confirmation, setConfirmation] = useState<FittingRequest | null>(null);
  const today = new Date().toISOString().slice(0, 10);
  const sizeResult = lookupFootLength(Number(footLength));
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
  const updateRequest = (field: keyof FittingRequest, value: string) => {
    const next = { ...request, [field]: value };
    setRequest(next);
    if (errors[field as keyof FittingErrors]) setErrors(validateFittingRequest(next, today));
  };
  const submitRequest = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = prepareFittingSubmission(request, today);
    setErrors(result.errors);
    if (result.confirmation) setConfirmation(result.confirmation);
  };
  const startAnotherRequest = () => { setConfirmation(null); setErrors({}); setRequest(newFittingRequest()); };
  const requestFittingFor = (product: Product) => {
    setRequest(fittingRequestForModel(product.name));
    setErrors({});
    setSelected(null);
    window.setTimeout(() => document.getElementById('visit')?.scrollIntoView({ behavior: 'smooth' }), 0);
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
        <section id="sizing" className="sizing-section" aria-labelledby="sizing-title"><div className="section-heading sizing-heading"><div><p className="eyebrow">Find your footing</p><h2 id="sizing-title">A considered fit.</h2></div><p>Use foot length as a starting point. Our team can help fine-tune the fit in store.</p></div>
            <div className="size-guide-layout">
              <div className="size-chart-wrap">
                <div className="size-lookup"><label htmlFor="foot-length">Your foot length <span>(cm)</span></label>
                  <div className="lookup-control"><input id="foot-length" type="number" min={sizeRows[0].cm} max={sizeRows[sizeRows.length - 1].cm} step="0.1" value={footLength} onChange={(event) => setFootLength(event.target.value)} aria-describedby="length-help size-feedback" /><span>cm</span></div>
                  <p id="length-help">Measure from heel to longest toe. Supported lengths: {sizeRows[0].cm}–{sizeRows[sizeRows.length - 1].cm} cm.</p>
                  <p id="size-feedback" className={sizeResult.status === 'supported' ? 'size-feedback' : 'size-feedback is-out-of-range'} role="status" aria-live="polite">{sizeResult.status === 'supported' ? <>Suggested starting point: <strong>US Men {sizeResult.row.usMen}</strong> · EU {sizeResult.row.eu} · UK {sizeResult.row.uk}.</> : sizeResult.status === 'below-range' ? 'That length is below our supported range. Please enter 22–30 cm or visit us for a fitting.' : 'That length is above our supported range. Please enter 22–30 cm or visit us for a fitting.'}</p>
                </div>
                <div className="size-table-scroll"><table className="size-table"><caption>Approximate Kestrel size conversion. Use foot length as your guide.</caption>
                  <thead><tr><th scope="col">US Men</th><th scope="col">US Women</th><th scope="col">EU</th><th scope="col">UK</th><th scope="col">CM</th></tr></thead>
                  <tbody>{sizeRows.map((row) => { const recommended = sizeResult.status === 'supported' && sizeResult.row.cm === row.cm; return <tr key={row.cm} className={recommended ? 'is-recommended' : ''} aria-current={recommended ? 'true' : undefined}><td>{row.usMen}</td><td>{row.usWomen}</td><td>{row.eu}</td><td>{row.uk}</td><td>{row.cm.toFixed(1)}</td></tr>; })}</tbody>
                </table></div><p className="size-note">Conversions are a consistent reference guide, not a grading chart. Fit can vary by foot shape and preferred feel.</p>
              </div>
              <aside className="fit-guidance" aria-labelledby="fit-title"><p className="eyebrow">Fit notes</p><h3 id="fit-title">Made for your stride.</h3><p className="fit-intro">Our starting recommendation is true to size. If you have wider feet, consider going up half a size for a little more room.</p>
                <ul className="fit-list"><li><h4>Road Runner</h4><p>Choose your usual size for a secure everyday fit; wide feet may prefer half a size up.</p></li><li><h4>Craft Leather Low-Top</h4><p>Start true to size. For wider feet, half a size up can provide extra comfort.</p></li><li><h4>All-Weather Trail</h4><p>Start true to size for a close trail feel; wide feet may prefer half a size up.</p></li></ul>
                <a className="sizing-visit-link" href="#visit">Try your size in store <span aria-hidden="true">↗</span></a>
              </aside>
            </div></section>
        <section id="visit" className="visit-section" aria-labelledby="visit-title">
          <div className="visit-copy"><p className="eyebrow">Come by, try them on</p><h2 id="visit-title">A better fit<br /><em>starts here.</em></h2><p>Our first flagship is a place to slow down, find your size, and meet the people behind the shoes.</p><a className="visit-link" href="#visit">Book an in-store fitting <span aria-hidden="true">↗</span></a></div>
          <figure className="visit-image"><img src="/images/store-boutique.jpg" alt="Inside the Kestrel Footwear flagship boutique, with shoes displayed on timber shelves" loading="lazy" /></figure>
            <div className="boutique-details"><p className="eyebrow">The flagship · New York</p><h3>Find us in Nolita.</h3><address>184 Elizabeth Street<br />New York, NY 10012</address><dl className="store-facts"><div><dt>Hours</dt><dd>Monday–Saturday, 10 am–7 pm<br />Sunday, 11 am–5 pm</dd></div><div><dt>Call</dt><dd><a href="tel:+12125550148">(212) 555-0148</a></dd></div></dl><p className="transit-note"><strong>Getting here</strong><br />A short walk from Spring Street (6) and Broadway–Lafayette (B, D, F, M). Bike racks are nearby on Prince Street.</p></div>
            <div className="fitting-panel"><p className="eyebrow">One-to-one, in store</p><h3>Request a fitting.</h3>{confirmation ? <div className="booking-confirmation" role="status" aria-live="polite"><p className="eyebrow">Request received</p><h4>We’ll see you soon, {confirmation.fullName}.</h4><p>Your fitting request for <strong>{confirmation.model}</strong>, size <strong>{confirmation.shoeSize}</strong>, is set for <strong>{confirmation.visitDate}</strong>.</p><p>We’ll use <strong>{confirmation.email}</strong> for your request.</p><button className="button-primary" type="button" onClick={startAnotherRequest}>Start another request</button></div> : <form className="fitting-form" noValidate onSubmit={submitRequest}>
              <div className="form-field"><label htmlFor="fitting-name">Full name</label><input id="fitting-name" autoComplete="name" value={request.fullName} onChange={(event) => updateRequest('fullName', event.target.value)} aria-invalid={Boolean(errors.fullName)} aria-describedby={errors.fullName ? 'fitting-name-error' : undefined} />{errors.fullName && <span className="field-error" id="fitting-name-error">{errors.fullName}</span>}</div>
              <div className="form-field"><label htmlFor="fitting-email">Email address</label><input id="fitting-email" type="email" autoComplete="email" value={request.email} onChange={(event) => updateRequest('email', event.target.value)} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'fitting-email-error' : undefined} />{errors.email && <span className="field-error" id="fitting-email-error">{errors.email}</span>}</div>
              <div className="form-field"><label htmlFor="fitting-model">Preferred model</label><select id="fitting-model" value={request.model} onChange={(event) => updateRequest('model', event.target.value)} aria-invalid={Boolean(errors.model)} aria-describedby={errors.model ? 'fitting-model-error' : undefined}><option value="">Choose a silhouette</option>{silhouettes.map((shoe) => <option key={shoe.name} value={shoe.name}>{shoe.name}</option>)}</select>{errors.model && <span className="field-error" id="fitting-model-error">{errors.model}</span>}</div>
              <div className="form-field"><label htmlFor="fitting-size">Shoe size <span>(US)</span></label><select id="fitting-size" value={request.shoeSize} onChange={(event) => updateRequest('shoeSize', event.target.value)} aria-invalid={Boolean(errors.shoeSize)} aria-describedby={errors.shoeSize ? 'fitting-size-error' : undefined}><option value="">Choose your size</option>{Array.from({ length: 17 }, (_, index) => (index + 5).toString()).map((size) => <option key={size} value={size}>{size}</option>)}</select>{errors.shoeSize && <span className="field-error" id="fitting-size-error">{errors.shoeSize}</span>}</div>
              <div className="form-field"><label htmlFor="fitting-date">Preferred visit date</label><input id="fitting-date" type="date" min={today} value={request.visitDate} onChange={(event) => updateRequest('visitDate', event.target.value)} aria-invalid={Boolean(errors.visitDate)} aria-describedby={errors.visitDate ? 'fitting-date-error' : undefined} />{errors.visitDate && <span className="field-error" id="fitting-date-error">{errors.visitDate}</span>}</div>
              <div className="form-field form-field-wide"><label htmlFor="fitting-notes">Anything we should know? <span>(optional)</span></label><textarea id="fitting-notes" rows={3} value={request.notes} onChange={(event) => updateRequest('notes', event.target.value)} /></div>
              <p className="form-hint">Requests are held locally for this visit preview.</p><button className="button-primary" type="submit">Review fitting request <span aria-hidden="true">↗</span></button>
            </form>}</div>
        </section>
      </main>
      <footer className="site-footer" aria-label="Site footer"><div className="footer-brand"><a className="wordmark" href="#top" aria-label="Kestrel Footwear, back to top">KESTREL<span> / FOOTWEAR</span></a><p>Thoughtful footwear for wherever you’re headed.</p></div><nav className="footer-nav" aria-label="Footer navigation"><a href="#collection">Collection</a><a href="#craft">Our craft</a><a href="#sizing">Size guide</a><a href="#visit">Visit the flagship</a></nav><div className="footer-hours"><h2>Flagship hours</h2><p>Mon–Sat, 10 am–7 pm<br />Sun, 11 am–5 pm</p><a href="#visit">184 Elizabeth Street · Nolita</a></div><div className="footer-note"><p>© 2026 Kestrel Footwear. Made with care for the long way.</p><a href="#top">Back to top ↑</a></div></footer>
      <dialog ref={dialogRef} className="product-dialog" aria-labelledby="dialog-title" onCancel={(event) => { event.preventDefault(); closeProduct(); }} onClick={(event) => { if (event.target === dialogRef.current) closeProduct(); }}>
        <div className="dialog-content"><button type="button" data-dialog-close className="dialog-close" aria-label="Close product details" onClick={closeProduct}>×</button><img className="dialog-image" src={detailProduct.image} alt={detailProduct.alt} /><div className="dialog-copy"><p className="eyebrow">Kestrel silhouette</p><h2 id="dialog-title">{detailProduct.name}</h2><p>{detailProduct.note}</p><dl><div><dt>Specifications</dt><dd>{detailProduct.specs}</dd></div><div><dt>Materials</dt><dd>{detailProduct.materials}</dd></div><div><dt>Available sizes</dt><dd>{detailProduct.sizes}</dd></div></dl><p className="price-note">Indicative in-store price <strong>{detailProduct.price}</strong></p><button type="button" className="button-primary dialog-fitting" onClick={() => requestFittingFor(detailProduct)}>Request a fitting <span aria-hidden="true">↗</span></button></div></div>
      </dialog>
    </div>
  );
}
