import React from 'react';

/**
 * SocialLinks — the centered row of social icons from the contact page.
 * The source uses white flaticon PNGs on Twitter/Instagram; icons are passed
 * in as image URLs so no glyphs are hand-drawn.
 */
export function SocialLinks({
  items = [],
  size = 40,
  gap = '2rem',
  style = {},
}) {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      gap,
      marginTop: '1.2rem',
      ...style,
    }}>
      {items.map((it, i) => (
        <a key={i} href={it.href} target="_blank" rel="noopener noreferrer" aria-label={it.label}>
          <img src={it.src} alt={it.label || ''} style={{ width: size, height: size, objectFit: 'contain' }} />
        </a>
      ))}
    </div>
  );
}
