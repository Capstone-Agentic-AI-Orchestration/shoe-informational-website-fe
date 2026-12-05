import { renderToString } from 'react-dom/server';

import { App } from '../../src/App';

describe('App', () => {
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
    expect(markup).toContain('hero-flagship.jpg');
  });

  it('renders the three local silhouettes, filter controls, and collection empty state', () => {
    const markup = renderToString(<App />);
    for (const name of ['Road Runner', 'Craft Leather Low-Top', 'All-Weather Trail']) {
      expect(markup).toContain(name);
    }
    for (const label of ['All', 'Everyday', 'Leather', 'Trail']) expect(markup).toContain(label);
    expect(markup).toContain('aria-pressed="true"');
    expect(markup).toContain('View details');
  });

  it('includes product detail dialog semantics and specification fields', () => {
    const markup = renderToString(<App />);
    expect(markup).toContain('<dialog');
    expect(markup).toContain('aria-labelledby="dialog-title"');
    expect(markup).toContain('Specifications');
    expect(markup).toContain('Materials');
    expect(markup).toContain('Available sizes');
    expect(markup).toContain('Indicative in-store price');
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

  it('references all five existing JPEG photographs with descriptive alternatives', () => {
    const markup = renderToString(<App />);
    for (const filename of ['hero-flagship.jpg', 'shoe-runner.jpg', 'shoe-leather.jpg', 'shoe-trail.jpg', 'store-boutique.jpg']) {
      expect(markup).toContain(`/images/${filename}`);
    }
    expect(markup).toContain('alt="Inside the Kestrel Footwear flagship boutique');
  });
});
