// Vitest setup file for Vue tests
import { config } from '@vue/test-utils';

// Configure Vue test utils if needed
config.global.mocks = {
  $t: (msg: string) => msg, // Mock translation function if using i18n
};