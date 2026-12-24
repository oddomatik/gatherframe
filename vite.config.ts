import adapter from '@sveltejs/adapter-node';
import { sveltekit } from '@sveltejs/kit/vite';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ mode }) => {
  // Make .env available to server code that reads process.env (DATA_DIR, APP_SECRET, PUBLIC_ORIGIN...).
  Object.assign(process.env, loadEnv(mode, process.cwd(), ''));
  return {
    plugins: [
      tailwindcss(),
      sveltekit({
        preprocess: vitePreprocess(),
        adapter: adapter({ out: 'build' }),
        // `$lib` is no longer implicit in SvelteKit 3; keep the existing import
        // paths working. `$server` and `$shared` remain project-private aliases.
        alias: { $lib: 'src/lib', $server: 'src/lib/server', $shared: 'src/lib/shared' }
      })
    ],
    server: { fs: { strict: true } },
    test: { include: ['src/**/*.test.ts'], environment: 'node' }
  };
});
