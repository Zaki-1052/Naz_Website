import React from 'react';

/**
 * SiteFooter — the lilac footer used across the site. Optional partner-logo row,
 * optional copyright line, and the "Designed by / Hosted on" credit block
 * (right-aligned, tiny type) that appears on every page.
 */
export function SiteFooter({
  logos = [],
  copyright,
  designerName = 'Zakir Alibhai',
  designerHref = '#',
  hostName = 'GitHub Pages',
  hostHref = '#',
  style = {},
}) {
  return (
    <footer style={{
      background: 'var(--bg-footer)',
      padding: 'var(--pad-footer)',
      marginTop: 'auto',
      ...style,
    }}>
      {logos.length > 0 && (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '20px', marginBottom: '1rem' }}>
          {logos.map((l, i) => (
            <a key={i} href={l.href || '#'} target="_blank" rel="noopener noreferrer">
              <img src={l.src} alt={l.alt || 'Logo'} style={{ width: 100, height: 100, objectFit: 'contain' }} />
            </a>
          ))}
        </div>
      )}
      {copyright && (
        <p style={{
          textAlign: 'center',
          color: 'var(--text-copyright)',
          fontFamily: 'var(--font-ui)',
          fontSize: 'var(--fs-fine)',
          margin: '0 0 0.5rem',
        }}>{copyright}</p>
      )}
      <div style={{ textAlign: 'right', fontSize: 'var(--fs-fine)', paddingRight: '10px', fontFamily: 'var(--font-ui)' }}>
        <p style={{ margin: 0 }}>Designed by <a href={designerHref} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--snazzy-black)', textDecoration: 'none' }}>{designerName}</a></p>
        <p style={{ margin: 0, fontStyle: 'italic' }}>Hosted on <a href={hostHref} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--snazzy-black)', textDecoration: 'none' }}>{hostName}</a></p>
      </div>
    </footer>
  );
}
