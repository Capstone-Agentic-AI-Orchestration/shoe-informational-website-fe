const silhouettes = [
  { name: 'Road Runner', note: 'Light on its feet. Ready for the long way home.', image: '/images/shoe-runner.jpg', alt: 'Kestrel Road Runner sneaker, shown in profile against a warm studio backdrop' },
  { name: 'Craft Leather Low-Top', note: 'An everyday form, cut from supple full-grain leather.', image: '/images/shoe-leather.jpg', alt: 'Kestrel Craft Leather Low-Top in full-grain leather, photographed in profile' },
  { name: 'All-Weather Trail', note: 'Considered grip and weather-ready protection for the open path.', image: '/images/shoe-trail.jpg', alt: 'Kestrel All-Weather Trail shoe with rugged tread and weather-ready upper' },
];

export function App() {
  return (
    <div className="min-h-screen bg-stone text-ink antialiased">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Kestrel Footwear home">KESTREL<span> / FOOTWEAR</span></a>
        <nav aria-label="Main navigation" className="site-nav"><a href="#collection">Collection</a><a href="#craft">Our approach</a><a href="#visit">Visit the flagship</a></nav>
      </header>
      <main id="main-content">
        <section id="top" className="hero-section">
          <div className="hero-copy"><p className="eyebrow">Made for the miles that matter</p><h1>Good shoes.<br /><em>Grounded living.</em></h1><p className="hero-intro">Thoughtful footwear, made with honest materials and built to take the long way.</p><a className="text-link" href="#collection">Explore the collection <span aria-hidden="true">↗</span></a></div>
          <figure className="hero-image"><img src="/images/hero-flagship.jpg" alt="The Kestrel flagship collection arranged in warm natural light" /><figcaption>Considered from the ground up · Kestrel Footwear</figcaption></figure>
          <div className="hero-index" aria-hidden="true">01 <span>—</span> 05</div>
        </section>
        <section id="collection" className="collection-section" aria-labelledby="collection-title">
          <div className="section-heading"><div><p className="eyebrow">The Kestrel line</p><h2 id="collection-title">Three ways to move.</h2></div><p>Everyday silhouettes, shaped by purpose and made to wear in beautifully.</p></div>
          <div className="product-grid">{silhouettes.map((shoe, index) => <article className="product-card" key={shoe.name}><div className="product-image aspect-[4/3]"><img src={shoe.image} alt={shoe.alt} loading="lazy" /><span className="product-number">0{index + 1}</span></div><div className="product-copy"><h3>{shoe.name}</h3><p>{shoe.note}</p></div></article>)}</div>
        </section>
        <section id="craft" className="craft-section" aria-labelledby="craft-title">
          <figure className="craft-image"><img src="/images/shoe-leather.jpg" alt="Close view of the leather upper and careful stitching on a Kestrel shoe" loading="lazy" /></figure>
          <div className="craft-copy"><p className="eyebrow">Materials, with intention</p><h2 id="craft-title">Made to be<br /><em>worn, not kept.</em></h2><p>We choose dependable materials, thoughtful construction, and familiar forms that only get better with time.</p><a className="text-link" href="#visit">A little more about Kestrel <span aria-hidden="true">↗</span></a></div>
        </section>
        <section id="visit" className="visit-section" aria-labelledby="visit-title">
          <div className="visit-copy"><p className="eyebrow">Come by, try them on</p><h2 id="visit-title">A better fit<br /><em>starts here.</em></h2><p>Our first flagship is a place to slow down, find your size, and meet the people behind the shoes.</p><a className="visit-link" href="#visit">Visit our flagship <span aria-hidden="true">↗</span></a></div>
          <figure className="visit-image"><img src="/images/store-boutique.jpg" alt="Inside the Kestrel Footwear flagship boutique, with shoes displayed on timber shelves" loading="lazy" /></figure>
        </section>
      </main>
      <footer className="site-footer"><a className="wordmark" href="#top">KESTREL<span> / FOOTWEAR</span></a><p>Thoughtful footwear for wherever you’re headed.</p><a href="#top">Back to top ↑</a></footer>
    </div>
  );
}
