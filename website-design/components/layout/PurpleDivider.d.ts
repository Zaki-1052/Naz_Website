import { CSSProperties } from 'react';

export interface PurpleDividerProps {
  /** Rule thickness (default 6px). */
  thickness?: string;
  style?: CSSProperties;
}

/** A solid 6px purple full-width rule separating major sections. */
export function PurpleDivider(props: PurpleDividerProps): JSX.Element;
