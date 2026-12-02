// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

const PORT = 4321;
const LIVE_URL = 'https://mjavoso.github.io/Portafolio';
const LOCALHOST_URL = `http://localhost:${PORT}`;
const BASE = import.meta.env.PROD
    ? '/Portafolio'
    : '/';

const BASE_URL = import.meta.env.PROD
    ? LIVE_URL
    : LOCALHOST_URL;

// https://astro.build/config
export default defineConfig({
    server: { port: PORT },
    site: BASE_URL,
    base: BASE,
    vite: {
        plugins: [ tailwindcss() ]
    }
});
