import babel from '@rolldown/plugin-babel';
import react, {reactCompilerPreset} from '@vitejs/plugin-react';
import {defineConfig} from 'vitest/config';

export default defineConfig({
  plugins: [react(), babel({presets: [reactCompilerPreset()]})],
  test: {
    environment: 'jsdom',
    setupFiles: './src/setup-tests.ts',
    globals: false,
    coverage: {
      include: ['src/hooks/**/*.ts', 'src/hooks/**/*.tsx'],
      exclude: ['src/hooks/README.md', '**/*.test.*'],
    },
  },
});
