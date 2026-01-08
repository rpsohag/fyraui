// Shared build configuration for FyraUI packages
// This file contains common build settings that can be reused across packages

const fs = require('fs');
const path = require('path');

// Common plugins for all packages
const commonPlugins = (tsconfigPath = './tsconfig.json') => {
  const plugins = [];
  
  // Add TypeScript plugin if tsconfig exists
  if (fs.existsSync(tsconfigPath)) {
    const typescript = require('@rollup/plugin-typescript');
    plugins.push(typescript({
      tsconfig: tsconfigPath,
    }));
  }
  
  return plugins;
};

// Common output configurations
const commonOutput = {
  esm: {
    dir: 'dist/esm',
    format: 'es',
    sourcemap: true,
  },
  cjs: {
    dir: 'dist/cjs',
    format: 'cjs',
    sourcemap: true,
  }
};

// Common input configuration
const commonInput = (entryPoint = 'src/index.ts') => ({
  input: entryPoint,
});

module.exports = {
  commonPlugins,
  commonOutput,
  commonInput
};