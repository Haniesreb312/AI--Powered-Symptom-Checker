import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
   plugins: [react()],
   resolve: {
      alias: {
         '@': '/src',
         '@types': '/src/types',
      },
   },
   server: {
      port: 5173,
   },
   build: {
      outDir: 'dist',
      sourcemap: true,
   },
   css: {
      modules: {
         localsConvention: 'camelCase',
      },
      preprocessorOptions: {
         css: {
            charset: false,
         },
      },
   },
});
