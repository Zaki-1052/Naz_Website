import React from 'react';
import { FramedPhoto } from './FramedPhoto.jsx';

/**
 * MediaCard — the teacher-page "book" / "craft" card:
 * a purple centered subheading (one or two lines), a framed photo, and
 * optional purple caption lines beneath. Centered column layout.
 */
export function MediaCard({
  title,
  subtitles = [],
  src,
  alt = '',
  captions = [],
  imageWidth = '60%',
  style = {},
}) {
  const arr = (x) => (Array.isArray(x) ? x : x == null ? [] : [x]);

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      textAlign: 'center',
      marginBottom: 'var(--space-6)',
      ...style,
    }}>
      {arr(title).concat(arr(subtitles)).map((line, i) => (
        <h3 key={i} style={{
          fontFamily: 'var(--font-heading)',
          fontSize: 'var(--fs-subhead)',
          color: 'var(--snazzy-purple)',
          margin: 0,
          marginBottom: '0.4rem',
          lineHeight: 'var(--lh-snug)',
        }}>{line}</h3>
      ))}
      <FramedPhoto src={src} alt={alt} width={imageWidth} style={{ marginTop: '0.5rem' }} />
      {arr(captions).map((c, i) => (
        <p key={i} style={{
          fontFamily: 'var(--font-body)',
          fontSize: 'var(--fs-caption)',
          color: 'var(--snazzy-purple)',
          margin: 0,
          marginTop: '0.5rem',
        }}>{c}</p>
      ))}
    </div>
  );
}
