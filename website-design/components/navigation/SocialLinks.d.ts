import { CSSProperties } from 'react';

export interface SocialItem {
  /** Icon image URL (the site uses white PNG glyphs). */
  src: string;
  href: string;
  label?: string;
}

export interface SocialLinksProps {
  items?: SocialItem[];
  /** Icon size in px (default 40). */
  size?: number;
  gap?: string;
  style?: CSSProperties;
}

/** Centered row of social-media icon links (Twitter / Instagram on the source site). */
export function SocialLinks(props: SocialLinksProps): JSX.Element;
