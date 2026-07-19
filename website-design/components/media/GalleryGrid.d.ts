import { ReactNode, CSSProperties } from 'react';

export interface GalleryGridProps {
  children: ReactNode;
  /** Number of masonry columns (default 4). */
  columns?: number;
  gap?: string;
  maxWidth?: string;
  style?: CSSProperties;
}

/**
 * A masonry-style photo wall (CSS multi-column). Drop FramedPhoto or img children in.
 * Mirrors the cakes / art galleries on the source site.
 */
export function GalleryGrid(props: GalleryGridProps): JSX.Element;
