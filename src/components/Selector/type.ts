/**
 * Types for Selector component
 */

export interface SelectOption<T extends string | number = string> {
  value: T;
  label: string;
}

export interface SelectorProps<T extends string | number = string> {
  options: SelectOption<T>[];
  value?: T;
  onChange?: (value: T | undefined) => void;
  placeholder?: string;
  isDisabled?: boolean;
  isClearable?: boolean;
  className?: string;
  /** Outer wrapper min-width; default `min-w-[140px]`. Use `min-w-0` for narrow fields (e.g. qty). */
  minWrapperClass?: string;
}
