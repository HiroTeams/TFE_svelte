import adapter from '@sveltejs/adapter-node';
import preprocess from 'svelte-preprocess';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	// Consult https://github.com/sveltejs/svelte-preprocess
	// for more information about preprocessors
	preprocess: preprocess({
		experimental: {
			useVitePreprocess: true
		}
	}),
	//vite: {
	//	optimizeDeps: {
	//		include: ['sharp']
	//	},
	//},
	kit: {

		adapter: adapter({
			env: {
				host: 'HOST',
				port: 'PORT',
				origin: 'ORIGIN'
			}
		})

	}
};

export default config;
