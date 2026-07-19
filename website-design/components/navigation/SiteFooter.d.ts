import { CSSProperties } from 'react';

export interface FooterLogo {
  src: string;
  alt?: string;
  href?: string;
}

export interface SiteFooterProps {
  /** Optional partner-logo row (SCBWI, 12x12, etc.). */
  logos?: FooterLogo[];
  /** Optional copyright line. */
  copyright?: string;
  designerName?: string;
  designerHref?: string;
  hostName?: string;
  hostHref?: string;
  style?: CSSProperties;
}

/**
 * The lilac site footer with optional logo row, copyright, and the
 * right-aligned "Designed by / Hosted on" credit block.
 */
export function SiteFooter(props: SiteFooterProps): JSX.Element;
