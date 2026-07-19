import React from 'react';

/**
 * Button — All Things Snazzy call-to-action.
 * Two looks pulled from the source site:
 *  - "solid": the plain contact-form submit button (default browser-ish, Montserrat)
 *  - "outline": the .homepage-link — purple text, 2px purple border, transparent fill,
 *    inverts background-color on hover.
 */
export function Button({
  children,
  variant = 'outline',
  size = 'md',
  as = 'button',
  href,
  onClick,
  disabled = false,
  type = 'button',
  style = {},
  ...rest
}) {
  const sizes = {
    sm: { padding: '0.5em 1em', fontSize: 'var(--fs-ui)' },
    md: { padding: '0.6em 1.4em', fontSize: 'var(--fs-ui)' },
    lg: { padding: '1rem 2rem', fontSize: '1rem' },
  };

  const base = {
    fontFamily: 'var(--font-ui)',
    fontWeight: 'var(--fw-normal)',
    lineHeight: 1.1,
    letterSpacing: '0.02em',
    display: 'inline-block',
    textAlign: 'center',
    textDecoration: 'none',
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.5 : 1,
    transition: 'var(--transition-ui)',
    boxSizing: 'border-box',
    ...sizes[size],
  };

  const looks = {
    outline: {
      color: 'var(--snazzy-purple)',
      background: 'transparent',
      border: 'var(--border-button)',
    },
    solid: {
      color: 'var(--text-on-purple)',
      background: 'var(--snazzy-purple)',
      border: '2px solid var(--snazzy-purple)',
    },
  };

  const [hover, setHover] = React.useState(false);
  const hoverStyle = !disabled && hover
    ? (variant === 'outline'
        ? { background: 'var(--snazzy-purple)', color: 'var(--text-on-purple)' }
        : { background: 'var(--purple-700)', borderColor: 'var(--purple-700)' })
    : {};

  const props = {
    style: { ...base, ...looks[variant], ...hoverStyle, ...style },
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    onClick: disabled ? undefined : onClick,
    ...rest,
  };

  if (as === 'a') return <a href={href} {...props}>{children}</a>;
  return <button type={type} disabled={disabled} {...props}>{children}</button>;
}
