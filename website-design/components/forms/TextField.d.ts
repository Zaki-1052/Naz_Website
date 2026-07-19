import { CSSProperties, ChangeEvent } from 'react';

export interface TextFieldProps {
  /** Force element type; usually inferred. */
  as?: 'input' | 'textarea';
  /** Render a multi-line textarea. */
  multiline?: boolean;
  rows?: number;
  placeholder?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (e: ChangeEvent) => void;
  name?: string;
  /** HTML input type (text | email | ...). */
  typeAttr?: string;
  required?: boolean;
  disabled?: boolean;
  style?: CSSProperties;
}

/**
 * All Things Snazzy form field — white, thin-bordered, square-cornered input or textarea.
 * Copy of the contact-form field styling from the source site.
 */
export function TextField(props: TextFieldProps): JSX.Element;
