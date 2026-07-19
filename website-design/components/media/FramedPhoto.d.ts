import { CSSProperties, ReactNode } from 'react';

export interface FramedPhotoProps {
  src: string;
  alt?: string;
  /** Optional caption rendered in small purple type below the frame. */
  caption?: ReactNode;
  width?: string;
  maxWidth?: string;
  /** Offset shadow size: "md" (2px) or "lg" (4px). */
  shadow?: 'md' | 'lg';
  /** Center as a block instead of inline. */
  block?: boolean;
  style?: CSSProperties;
  imgStyle?: CSSProperties;
}

/**
 * The signature framed photo — 3px black border + hard offset shadow.
 * Use for every image in an All Things Snazzy layout.
 */
export function FramedPhoto(props: FramedPhotoProps): JSX.Element;
