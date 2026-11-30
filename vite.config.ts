// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// Never set ssr.external or resolve.external: the Worker has no runtime module resolution, so
// the build fails. Never add compression (compressPublicAssets, vite-plugin-compression):
// hosting already compresses at the edge.
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { readFile } from "node:fs/promises";
import { loadEnv } from "vite";
import { PAGES_BASE_PATH, validateServerOrigin } from "./src/lib/pages-deployment";

export default async (configEnv: import("vite").ConfigEnv) => {
  const { mode } = configEnv;
  const pages = mode === "github-pages";
  const env = pages ? loadEnv(mode, process.cwd(), "VITE_") : {};
  if (pages) validateServerOrigin(env["VITE_LOVABLE_SITE_URL"] ?? "");
  return defineConfig({
    vite: {
      base: pages ? PAGES_BASE_PATH : "/",
      ...(pages ? { environments: { client: { build: { outDir: ".pages-build/client" } } } } : {}),
    },
    ...(pages ? {
      nitro: {
        preset: "node-server",
        output: { dir: ".pages-build", serverDir: ".pages-build/server", publicDir: ".pages-build/public" },
      },
      plugins: [{
        name: "pages-portfolio-photos",
        enforce: "pre" as const,
        async load(id: string) {
          if (!id.endsWith(".asset.json")) return null;
          const asset = JSON.parse(await readFile(id, "utf8"));
          return { code: JSON.stringify({ ...asset, url: `${PAGES_BASE_PATH}portfolio-media/${asset.original_filename}` }), map: null };
        },
      }],
    } : {}),
    tanstackStart: {
      server: { entry: "server" },
      ...(pages ? {
        router: { basepath: PAGES_BASE_PATH },
        pages: [{ path: "/" }],
        prerender: { enabled: true, autoStaticPathsDiscovery: false, crawlLinks: false, concurrency: 1 },
      } : {}),
    },
  })(configEnv);
};
