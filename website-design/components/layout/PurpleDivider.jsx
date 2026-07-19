import React from 'react';

/**
 * PurpleDivider — the solid 6px purple rule the site uses to separate
 * major sections (e.g. between the books grid and the crafts grid).
 */
export function PurpleDivider({ thickness = 'var(--divider-purple)', style = {} }) {
  return (
    <div
      role="separator"
      style={{
        background: 'var(--snazzy-purple)',
        height: thickness,
        width: '100%',
        border: 'none',
        ...style,
      }}
    />
  );
}
