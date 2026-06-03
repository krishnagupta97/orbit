import React from 'react';

/**
 * Button variant types
 */
export type ButtonVariant = 'primary' | 'secondary' | 'danger';

/**
 * CTA Button configuration
 */
export interface CTAButton {
  text: string;
  onClick?: () => void | Promise<void>;
  variant?: ButtonVariant;
  disabled?: boolean;
  loading?: boolean;
  keepOpen?: boolean; // If true, dialog won't close after button click
}

/**
 * Props for ConfirmDialogBox component
 */
export interface ConfirmDialogBoxProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  message?: string;
  icon?: React.ReactNode | 'default';
  primaryButton?: CTAButton;
  secondaryButton?: CTAButton;
  size?: 'small' | 'medium' | 'large';
}
