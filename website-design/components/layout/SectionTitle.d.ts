import { ReactNode, CSSProperties } from 'react';

export interface SectionTitleProps {
  children: ReactNode;
  /** "display" (hand-drawn face) | "section" (default) | "sub" (smaller). */
  level?: 'display' | 'section' | 'sub';
  align?: 'left' | 'center' | 'right';
  as?: 'h1' | 'h2' | 'h3';
  style?: CSSProperties;
}

/**
 * Centered purple section heading. Use "display" for hero titles, "section" for
 * content headers, "sub" for subheadings.
 */
export function SectionTitle(props: SectionTitleProps): JSX.Element;
