
// Fix: Import React to resolve 'Cannot find namespace React' errors for ReactNode and InputHTMLAttributes
import React from 'react';

export interface SocialButtonProps {
  icon: React.ReactNode;
  label: string;
  onClick?: () => void;
}

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  icon?: string;
  onIconClick?: () => void;
  helperText?: string;
}
