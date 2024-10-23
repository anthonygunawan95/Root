import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import dts from "vite-plugin-dts";
import { resolve } from "path";

export default defineConfig({
	plugins: [
		react({
			babel: {
				plugins: ["babel-plugin-macros", "babel-plugin-styled-components"],
			},
		}),
		dts(),
	],
	build: {
		lib: {
			entry: resolve(__dirname, "src/index.ts"),
			name: "UI",
			formats: ["es", "umd"],
			fileName: (format) => `ui.${format}.js`,
		},
		rollupOptions: {
			external: ["react", "react-dom"],
			output: {
				globals: {
					react: "React",
					"react-dom": "ReactDOM",
				},
			},
		},
		cssCodeSplit: false,
	},
	// HACK: https://stackoverflow.com/questions/75576741/how-to-solve-error-big-integer-literals-are-not-available-in-the-configured-tar
	optimizeDeps: {
		esbuildOptions: {
			target: "es2020",
		},
	},
	esbuild: {
		// https://github.com/vitejs/vite/issues/8644#issuecomment-1159308803
		logOverride: { "this-is-undefined-in-esm": "silent" },
	},
});
