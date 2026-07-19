import React from 'react';

/**
 * GalleryGrid — the cakes / art photo wall.
 * The source uses a Masonry column layout; this recreation uses CSS
 * multi-column (a clean, dependency-free approximation) so images of
 * varying heights pack top-to-bottom into evenly-spaced columns.
 * Children are typically <FramedPhoto> or plain <img>.
 */
export function GalleryGrid({
  children,
  columns = 4,
  gap = 'var(--gap-grid)',
  maxWidth = 'var(--content-max)',
  style = {},
}) {
  return (
    <div style={{
      columnCount: columns,
      columnGap: gap,
      width: '100%',
      maxWidth,
      margin: '0 auto',
      ...style,
    }}>
      {React.Children.map(children, (child, i) => (
        <div key={i} style={{
          breakInside: 'avoid',
          WebkitColumnBreakInside: 'avoid',
          marginBottom: gap,
        }}>{child}</div>
      ))}
    </div>
  );
}
