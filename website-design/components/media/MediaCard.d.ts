import { CSSProperties } from 'react';

export interface MediaCardProps {
  /** Primary heading line. */
  title: string;
  /** Extra heading lines (e.g. a two-line book title). */
  subtitles?: string | string[];
  src: string;
  alt?: string;
  /** Caption lines below the photo (author/illustrator credits, notes). */
  captions?: string | string[];
  /** Photo width within the column (default 60%). */
  imageWidth?: string;
  style?: CSSProperties;
}

/**
 * A centered "book" / "craft" card — purple heading(s), a framed photo, purple captions.
 * Mirrors the teacher-page cards on the source site.
 */
export function MediaCard(props: MediaCardProps): JSX.Element;
