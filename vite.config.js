import { defineConfig } from "vite";

export default defineConfig({
	root: "site",
	base: "./",
	publicDir: "static",
	build: {
		outDir: "../build",
		emptyOutDir: true,
	},
});
