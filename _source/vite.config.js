import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';
import prune from './scripts/prune-css.mjs';
export default defineConfig({plugins:[react(),prune()],server:{port:8767,host:'localhost'}});
