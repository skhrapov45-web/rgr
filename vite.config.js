import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {ViteImageOptimizer} from "vite-plugin-image-optimizer";
// https://vite.dev/config/

export default defineConfig({
    plugins: [react(), ViteImageOptimizer({
        webp: { quality: 75 },
        avif: { quality: 45 },
        svgo: { multipass: true }
    })],
    resolve: {
        alias: {
            '@': path.resolve(__dirname, './src'),
        },
    },
    base: '/streamvibe/',
    server: {
        host: true,
        port: 5173,
    },
});
