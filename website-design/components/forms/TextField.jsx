import React from 'react';

/**
 * TextField — the All Things Snazzy contact-form input.
 * Matches the source: full-width, white fill, thin border, square corners,
 * small font. Renders a single-line input or, when `multiline`, a textarea.
 */
export function TextField({
  as,
  multiline = false,
  rows = 4,
  placeholder,
  value,
  defaultValue,
  onChange,
  name,
  typeAttr = 'text',
  required = false,
  disabled = false,
  style = {},
  ...rest
}) {
  const field = {
    width: '100%',
    boxSizing: 'border-box',
    marginBottom: '1rem',
    padding: '0.5rem',
    fontSize: '0.75rem',
    fontFamily: 'var(--font-ui)',
    color: 'var(--snazzy-purple)',
    background: 'var(--snazzy-white)',
    border: '1px solid #999',
    borderRadius: 'var(--radius-none)',
    outline: 'none',
    resize: multiline ? 'vertical' : undefined,
    ...style,
  };

  const shared = {
    name,
    placeholder,
    value,
    defaultValue,
    onChange,
    required,
    disabled,
    style: field,
    ...rest,
  };

  const isMultiline = multiline || as === 'textarea';
  if (isMultiline) return <textarea rows={rows} {...shared} />;
  return <input type={typeAttr} {...shared} />;
}
