import { cn, generateId, isEmpty } from '../utils/class-merger';

describe('Utility Functions', () => {
  describe('cn', () => {
    it('should merge class names', () => {
      expect(cn('class1', 'class2')).toBe('class1 class2');
    });

    it('should handle undefined values', () => {
      expect(cn('class1', undefined, 'class2')).toBe('class1 class2');
    });

    it('should handle null values', () => {
      expect(cn('class1', null, 'class2')).toBe('class1 class2');
    });

    it('should remove duplicates', () => {
      expect(cn('class1', 'class1', 'class2')).toBe('class1 class2');
    });

    it('should handle boolean values', () => {
      expect(cn('class1', true && 'class2', false && 'class3')).toBe('class1 class2');
    });
  });

  describe('generateId', () => {
    it('should generate an ID with the default prefix', () => {
      const id = generateId();
      expect(id).toMatch(/^fyra-[a-z0-9]+$/);
    });

    it('should generate an ID with a custom prefix', () => {
      const id = generateId('custom');
      expect(id).toMatch(/^custom-[a-z0-9]+$/);
    });

    it('should generate different IDs on each call', () => {
      const id1 = generateId();
      const id2 = generateId();
      expect(id1).not.toBe(id2);
    });
  });

  describe('isEmpty', () => {
    it('should return true for null', () => {
      expect(isEmpty(null)).toBe(true);
    });

    it('should return true for undefined', () => {
      expect(isEmpty(undefined)).toBe(true);
    });

    it('should return true for empty string', () => {
      expect(isEmpty('')).toBe(true);
    });

    it('should return true for whitespace string', () => {
      expect(isEmpty('   ')).toBe(true);
    });

    it('should return true for empty array', () => {
      expect(isEmpty([])).toBe(true);
    });

    it('should return true for empty object', () => {
      expect(isEmpty({})).toBe(true);
    });

    it('should return false for non-empty string', () => {
      expect(isEmpty('hello')).toBe(false);
    });

    it('should return false for non-empty array', () => {
      expect(isEmpty([1, 2, 3])).toBe(false);
    });

    it('should return false for non-empty object', () => {
      expect(isEmpty({ key: 'value' })).toBe(false);
    });
  });
});