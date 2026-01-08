/**
 * Merges CSS class names, handling Tailwind CSS class conflicts properly
 */
export function cn(...inputs: Array<string | undefined | null | boolean>): string {
  return inputs
    .filter(Boolean)
    .join(' ')
    .split(' ')
    .filter((item, idx, arr) => arr.indexOf(item) === idx)
    .join(' ');
}

/**
 * Generates a unique ID for components
 */
export function generateId(prefix: string = 'fyra'): string {
  return `${prefix}-${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Checks if a value is empty
 */
export function isEmpty(value: any): boolean {
  if (value === null || value === undefined) {
    return true;
  }

  if (typeof value === 'string' && value.trim() === '') {
    return true;
  }

  if (Array.isArray(value) && value.length === 0) {
    return true;
  }

  if (typeof value === 'object' && Object.keys(value).length === 0) {
    return true;
  }

  return false;
}