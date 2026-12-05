import { readFileSync } from 'node:fs';
import { renderToString } from 'react-dom/server';

import { App } from '../../src/App';

describe('App', () => {
  it('renders semantic storefront landmarks and editorial sections', () => {
    const markup = renderToString(<App />);
    expect(markup).toContain('href="#main-content"');
    expect(markup).toContain('<header');
    expect(markup).toContain('<nav');
    expect(markup).toContain('<main id="main-content">');
    expect(markup).toContain('<footer');
    expect(markup).toContain('aria-labelledby="craft-title"');
    expect(markup).toContain('aria-labelledby="visit-title"');
  });

  it('renders the sticky showroom navigation and editorial hero content', () => {
    const markup = renderToString(<App />);
    expect(markup).toContain('Kestrel Footwear home');
    for (const label of ['Collection', 'Craft', 'Sizing', 'Visit', 'Book Fitting']) {
      expect(markup).toContain(label);
    }
    expect(markup).toContain('aria-label="Main navigation"');
    expect(markup).toContain('Good shoes.');
    expect(markup).toContain('Grounded living.');
    expect(markup).toContain('Explore the collection');
    expect(markup).toContain('Discover our craft');
    expect(markup).toContain('/images/hero-flagship.jpg');
  });

  it('renders the three local silhouettes, filter controls, and collection empty state', () => {
    const markup = renderToString(<App />);
    for (const name of ['Road Runner', 'Craft Leather Low-Top', 'All-Weather Trail']) {
      expect(markup).toContain(name);
    }
    for (const label of ['All', 'Everyday', 'Leather', 'Trail']) expect(markup).toContain(label);
    expect(markup).toContain('aria-pressed="true"');
    expect(markup).toContain('View details');
    expect(markup.match(/class="product-card"/g)).toHaveLength(3);
  });

  it('includes product detail dialog semantics and specification fields', () => {
    const markup = renderToString(<App />);
    expect(markup).toContain('<dialog');
    expect(markup).toContain('aria-labelledby="dialog-title"');
    expect(markup).toContain('Specifications');
    expect(markup).toContain('Materials');
    expect(markup).toContain('Available sizes');
    expect(markup).toContain('Indicative in-store price');
    expect(markup).toContain('data-dialog-close');
  });

  it('presents the three materials and keeps the remaining flagship sections linked', () => {
    const markup = renderToString(<App />);
    for (const heading of ['Breathable knit', 'Full-grain leather', 'All-weather traction']) {
      expect(markup).toContain(heading);
    }
    expect(markup).toContain('id="sizing"');
    expect(markup).toContain('id="visit"');
    expect(markup).toContain('store-boutique.jpg');
  });

  it('renders the interactive size chart, fit notes, and labelled foot-length lookup', () => {
      const markup = renderToString(<App />);
      expect(markup).toContain('id="foot-length"');
      expect(markup).toContain('type="number"');
      for (const heading of ['US Men', 'US Women', 'EU', 'UK', 'CM']) expect(markup).toContain(heading);
      expect(markup).toContain('aria-current="true"');
      expect(markup).toContain('role="status"');
      for (const name of ['Road Runner', 'Craft Leather Low-Top', 'All-Weather Trail']) expect(markup).toContain(name);
      expect(markup).toContain('half a size up');
      expect(markup).toContain('not a grading chart');
    });

    it('references all five brand photographs with descriptive alternatives and image ratios', () => {
    const markup = renderToString(<App />);
    for (const filename of ['hero-flagship.jpg', 'shoe-runner.jpg', 'shoe-leather.jpg', 'shoe-trail.jpg', 'store-boutique.jpg']) {
      expect(markup).toContain(`/images/${filename}`);
    }
    expect(markup).toContain('alt="Inside the Kestrel Footwear flagship boutique');
    expect(markup).toContain('alt="The Kestrel flagship collection arranged in warm natural light"');
    expect(markup).toContain('alt="Kestrel Road Runner sneaker');
    expect(markup).toContain('alt="Kestrel Craft Leather Low-Top');
    expect(markup).toContain('alt="Kestrel All-Weather Trail');
    const styles = readFileSync('src/index.css', 'utf8');
    expect(styles).toContain('aspect-ratio: 16 / 9');
  });
});
