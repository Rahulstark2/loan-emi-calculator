import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  define: {
    'process.env.NODE_ENV': JSON.stringify('production'),
  },
  build: {
    outDir: 'dist-wc',
    emptyOutDir: true,
    lib: {
      entry: 'src/web-component.tsx',
      name: 'EmiCalculatorWidget',
      fileName: () => 'emi-calculator.js',
      formats: ['es'],
    },
  },
});
