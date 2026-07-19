import React from 'react';

/**
 * FramedPhoto — THE signature All Things Snazzy device.
 * Every photo on the site wears a 3px solid black border plus a hard, un-blurred
 * offset drop shadow (2px 2px 0 0 black) — a flat scrapbook/sticker look.
 * Optional caption sits centered in purple beneath the frame.
 */
export function FramedPhoto({
  src,
  alt = '',
  caption,
  width,
  maxWidth,
  shadow = 'md',
  block = false,
  style = {},
  imgStyle = {},
  ...rest
}) {
  const shadows = {
    md: 'var(--shadow-hard)',
    lg: 'var(--shadow-hard-lg)',
  };

  const img = {
    display: 'block',
    width: width || '100%',
    maxWidth: maxWidth,
    height: 'auto',
    border: 'var(--border-photo)',
    boxShadow: shadows[shadow],
    boxSizing: 'border-box',
    ...imgStyle,
  };

  const wrap = {
    display: block ? 'block' : 'inline-block',
    margin: block ? '0 auto' : undefined,
    textAlign: 'center',
    ...style,
  };

  return (
    <figure style={wrap} {...rest}>
      <img src={src} alt={alt} style={img} loading="lazy" />
      {caption && (
        <figcaption style={{
          marginTop: '0.5rem',
          fontFamily: 'var(--font-body)',
          fontSize: 'var(--fs-caption)',
          color: 'var(--snazzy-purple)',
        }}>{caption}</figcaption>
      )}
    </figure>
  );
}
