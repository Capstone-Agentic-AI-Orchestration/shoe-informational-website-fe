import { renderToString } from 'react-dom/server';

import { App } from '../../src/App';

describe('App', () => {
  it('renders semantic storefront landmarks and editorial sections', () => {
    const markup = renderToString(<App />);
    expect(markup).toContain('<header');
    expect(markup).toContain('<main');
    expect(markup).toContain('<footer');
    expect(markup).toContain('Three ways to move.');
  });

  it('references all five brand photographs with descriptive alternatives and image ratios', () => {
    const markup = renderToString(<App />);
    for (const filename of ['hero-flagship.jpg', 'shoe-runner.jpg', 'shoe-leather.jpg', 'shoe-trail.jpg', 'store-boutique.jpg']) {
      expect(markup).toContain(`/images/${filename}`);
    }
    expect(markup).toContain('alt="Inside the Kestrel Footwear flagship boutique');
    expect(markup).toContain('aspect-[4/3]');
  });
});
