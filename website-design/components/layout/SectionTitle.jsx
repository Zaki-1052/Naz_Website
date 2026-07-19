import React from 'react';

/**
 * SectionTitle — the centered purple heading atop each content section
 * ("Some of My Cakes", "Procreate Art", "Some News:").
 * `level="display"` uses the big hand-drawn wordmark face for hero moments.
 */
export function SectionTitle({
  children,
  level = 'section',
  align = 'center',
  as = 'h2',
  style = {},
}) {
  const looks = {
    display: {
      fontFamily: 'var(--font-display)',
      fontSize: 'var(--fs-display)',
    },
    section: {
      fontFamily: 'var(--font-heading)',
      fontSize: 'var(--fs-section)',
    },
    sub: {
      fontFamily: 'var(--font-heading)',
      fontSize: 'var(--fs-subhead)',
    },
  };

  const Tag = as;
  return (
    <Tag style={{
      color: 'var(--snazzy-purple)',
      textAlign: align,
      margin: 0,
      marginBottom: 'var(--space-4)',
      lineHeight: 'var(--lh-snug)',
      ...looks[level],
      ...style,
    }}>{children}</Tag>
  );
}
