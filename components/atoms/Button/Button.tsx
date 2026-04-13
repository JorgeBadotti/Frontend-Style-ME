import React from 'react';
import styles from './Button.module.css';
import { ButtonVariant } from '../../../types';
import Icon from '../Icon/Icon';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children?: React.ReactNode;
  variant?: ButtonVariant;
  icon?: string; // Material Symbols icon name
  iconPosition?: 'left' | 'right';
  className?: string;
}

const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  icon,
  iconPosition = 'left',
  className,
  ...props
}) => {
  const buttonClasses = [
    styles.button,
    styles[variant],
    className,
  ].filter(Boolean).join(' ');

  // Auto-generate accessible label if none provided for icon-only buttons
  let defaultLabel = props['aria-label'];
  let defaultTitle = props.title;

  if (variant === 'iconOnly' && !children && icon && !defaultLabel && !defaultTitle) {
    // Convert snake_case or kebab-case to Title Case (e.g., "arrow_back" -> "Arrow Back")
    const formattedLabel = icon
      .replace(/[_-]/g, ' ')
      .replace(/\b\w/g, (l) => l.toUpperCase());

    defaultLabel = formattedLabel;
    defaultTitle = formattedLabel;
  }

  return (
    <button
      className={buttonClasses}
      aria-label={defaultLabel}
      title={defaultTitle}
      {...props}
    >
      {icon && iconPosition === 'left' && <Icon name={icon} className={children ? styles.iconLeft : ''} />}
      {children}
      {icon && iconPosition === 'right' && <Icon name={icon} className={children ? styles.iconRight : ''} />}
    </button>
  );
};

export default Button;