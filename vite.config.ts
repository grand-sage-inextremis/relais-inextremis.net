import 'dotenv/config';
import { defineConfig } from 'vite';
import { viteStaticCopy } from 'vite-plugin-static-copy';



export default defineConfig({
	root: './assets/',
	build: {
		outDir: '../public/',
		emptyOutDir: true,
		rollupOptions: {
			input: {
				index: './assets/index.ts'
			},
			output: {
				entryFileNames: 'js/[name].js',
				chunkFileNames: 'js/[name].[hash].js',
				assetFileNames: function (assetInfo)
				{
					let name = assetInfo.names[0];
					let splitName = name.split('.');
					let extension = splitName.pop();
					let nameWithoutExtension = splitName.join('.')

					if (extension === 'css')
					{
						return `css/${nameWithoutExtension}.[ext]`;
					}

					return `assets/${nameWithoutExtension}.[ext]`;
				}
			}
		},
		minify: process.env.NODE_ENV !== 'development',
		cssMinify: process.env.NODE_ENV !== 'development'
	},
	plugins: [
		viteStaticCopy({
			targets: [
				{
					src: './img/*',
					dest: './img/'
				},
				{
					src: './fonts/*',
					dest: './fonts/'
				}
			]
		})
	]
});
