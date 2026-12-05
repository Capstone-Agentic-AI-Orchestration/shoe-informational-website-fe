import { readFileSync } from 'node:fs';
import { renderToString } from 'react-dom/server';

import { App, fittingRequestForModel, newFittingRequest, prepareFittingSubmission, validateFittingRequest } from '../../src/App';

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
      expect(markup).toContain('Request a fitting');
      expect(fittingRequestForModel('Road Runner').model).toBe('Road Runner');
      expect(fittingRequestForModel('Road Runner').fullName).toBe('');
      for (const detail of ['184 Elizabeth Street', 'New York, NY 10012', 'Monday–Saturday', '(212) 555-0148', 'Spring Street', 'Broadway–Lafayette']) expect(markup).toContain(detail);
      for (const id of ['fitting-name', 'fitting-email', 'fitting-model', 'fitting-size', 'fitting-date', 'fitting-notes']) expect(markup).toContain(`id="${id}"`);
    });

    it('validates required fields, email format, and future visit date', () => {
      const blank = { fullName: '', email: '', model: '', shoeSize: '', visitDate: '', notes: '' };
      expect(validateFittingRequest(blank, '2026-12-05')).toEqual({
        fullName: 'Enter your full name.', email: 'Enter your email address.', model: 'Choose a preferred model.',
        shoeSize: 'Choose your shoe size.', visitDate: 'Choose a visit date.',
      });
      expect(validateFittingRequest({ ...blank, fullName: 'Ari', email: 'bad-email', model: 'Road Runner', shoeSize: '8', visitDate: '2026-12-05' }, '2026-12-05')).toMatchObject({
        email: 'Enter a valid email address.', visitDate: 'Choose a future visit date.',
      });
      const request = { ...blank, fullName: 'Ari', email: 'ari@example.com', model: 'Road Runner', shoeSize: '8', visitDate: '2026-12-06' };
      expect(validateFittingRequest(request, '2026-12-05')).toEqual({});
      expect(prepareFittingSubmission(request, '2026-12-05')).toEqual({ errors: {}, confirmation: request });
      expect(prepareFittingSubmission(blank, '2026-12-05').confirmation).toBeNull();
      expect(newFittingRequest()).toEqual(blank);
        const markup = renderToString(<App />);
        expect(markup).toContain('aria-label="Footer navigation"');
        for (const href of ['#collection', '#craft', '#sizing', '#visit']) expect(markup).toContain(`href="${href}"`);
        expect(markup).toContain('Mon–Sat, 10 am–7 pm');
        expect(markup).toContain('Sun, 11 am–5 pm');
        expect(markup).toContain('© 2026 Kestrel Footwear');
        expect(markup).toContain('184 Elizabeth Street · Nolita');
        const html = readFileSync('index.html', 'utf8');
        expect(html).toContain('<title>Kestrel Footwear — Good shoes. Grounded living.</title>');
        expect(html).toMatch(/name="description" content="[^"]*Kestrel Footwear[^"]*"/);
        expect(html).toContain('<meta name="theme-color" content="#F6F3EE"');
    });
});
