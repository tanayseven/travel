import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},

			adapter: adapter(),

			// Links such as #day-2 choose a view of the trip page; they are not element ids.
			prerender: { handleMissingId: 'ignore' }
		}),
		{
			// The photo recogniser loads a compressed copy from static/recogniser instead.
			name: 'drop-unused-wasm',
			generateBundle(_, bundle) {
				for (const file in bundle) if (/ort-wasm.*\.wasm$/.test(file)) delete bundle[file];
			}
		}
	]
});
