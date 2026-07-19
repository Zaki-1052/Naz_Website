import { ReactNode, CSSProperties, MouseEvent } from 'react';

export interface ButtonProps {
  children: ReactNode;
  /** Visual style. "outline" = the site's .homepage-link; "solid" = filled purple. */
  variant?: 'outline' | 'solid';
  size?: 'sm' | 'md' | 'lg';
  /** Render as a <button> or an <a>. */
  as?: 'button' | 'a';
  href?: string;
  onClick?: (e: MouseEvent) => void;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  style?: CSSProperties;
}

/**
 * All Things Snazzy button — outline (purple border, inverts on hover) or solid purple.
 * Uses the brand UI font (Montserrat) and hard square corners.
 */
export function Button(props: ButtonProps): JSX.Element;
