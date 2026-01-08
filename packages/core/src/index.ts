// Export shared utilities
export { cn, generateId, isEmpty } from './utils/class-merger';
export type { 
  BaseComponentProps, 
  ButtonProps, 
  CardProps, 
  ComponentVariant, 
  ComponentSize 
} from './utils/types';

// Export shared styles configuration
// Note: Tailwind config is now ESM-based for v4 and used in build process

// Export shared icons if any
// export * from './icons';