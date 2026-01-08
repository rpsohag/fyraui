/**
 * Common component props that are shared across frameworks
 */

export interface BaseComponentProps {
  className?: string;
  style?: Record<string, any>;
}

export interface ButtonProps extends BaseComponentProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'link';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  children: any; // This will be framework-specific (React.ReactNode, Vue slots, etc.)
  onClick?: () => void;
}

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'link';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface CardProps extends BaseComponentProps {
  children: any;
  shadow?: 'sm' | 'md' | 'lg' | 'xl';
  rounded?: 'sm' | 'md' | 'lg' | 'full';
}

export type ComponentVariant = 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info';
export type ComponentSize = 'sm' | 'md' | 'lg' | 'xl';