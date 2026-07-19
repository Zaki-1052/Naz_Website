import { CSSProperties } from 'react';

export interface NavLinkItem {
  label: string;
  href: string;
}

export interface NavBarProps {
  /** The hand-drawn wordmark text. */
  wordmark?: string;
  /** Nav items; defaults to the site's seven-item menu. */
  links?: NavLinkItem[];
  /** href of the current page (renders that link in the active/inverted state). */
  activeHref?: string;
  style?: CSSProperties;
}

/**
 * The All Things Snazzy site header — white bar, purple hand-drawn wordmark,
 * horizontal nav that inverts to black-on-white on hover.
 */
export function NavBar(props: NavBarProps): JSX.Element;
