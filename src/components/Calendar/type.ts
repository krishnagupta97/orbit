/**
 * Types for Calendar component
 */

export type DateRange = {
  from: number; // UTC epoch milliseconds
  to: number; // UTC epoch milliseconds
} | null;

export type CommonCalendarProps = {
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  /**
   * First selectable calendar day (local). Days strictly before this are disabled; this day is allowed.
   */
  minDate?: Date;
  /**
   * Last selectable calendar day (local). Days after this are disabled; this day is allowed.
   */
  maxDate?: Date;
  /**
   * Input display pattern (react-date-object tokens), e.g. DD-MM-YYYY.
   * @default "MM/DD/YYYY"
   */
  format?: string;
};

export type RangeCalendarProps = CommonCalendarProps & {
  mode?: "range";
  value?: DateRange;
  onChange?: (range: DateRange) => void;
  /** Omit the default left calendar icon (use when wrapping with your own icon/label). */
  hideLeadingIcon?: boolean;
  /**
   * `embed`: no inner border or shadow — use inside a pill/toolbar so the field matches its parent.
   * @default "default"
   */
  inputVariant?: "default" | "embed";
};

export type SingleCalendarProps = CommonCalendarProps & {
  mode: "single";
  /** Start of the selected local day (epoch ms), or null when empty */
  value?: number | null;
  onChange?: (dateMs: number | null) => void;
  /** Omit the default left calendar icon (use when wrapping with your own icon/label). */
  hideLeadingIcon?: boolean;
  /**
   * When false, the input is read-only and opens the calendar on click/focus only.
   * @default true
   */
  editable?: boolean;
  /**
   * `embed`: no inner border or shadow — use inside a pill/toolbar so the field matches its parent.
   * @default "default"
   */
  inputVariant?: "default" | "embed";
};

export type CalendarProps = RangeCalendarProps | SingleCalendarProps;
