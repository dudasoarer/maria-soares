import { cp, mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";

export function serverOrigin(value) {
  const url = new URL(value);
  if (url.protocol !== "https:" || url.username || url.password || url.search || url.hash || url.pathname !== "/") {
    throw new Error("Set LOVABLE_SITE_URL to the published HTTPS origin, without a path or credentials.");
  }
  return url.origin;
}
export async function checkContactServer(origin) {
  // Invalid data probes the endpoint without creating a submission.
  const response = await fetch(`${origin}/api/public/contact`, {
    method: "POST",
    headers: { "Origin": "https://dudasoarer.github.io", "Content-Type": "application/json" },
    body: "{}", redirect: "manual", signal: AbortSignal.timeout(20000),
  });
  if (response.status !== 400 || response.headers.get("access-control-allow-origin") !== "https://dudasoarer.github.io") {
    throw new Error("Publish the latest site on Lovable first: its contact endpoint is not ready for GitHub Pages.");
  }
}
export async function packagePages(origin, root = process.cwd()) {
  const output = join(root, "dist");
  const source = join(root, ".pages-build/client");
  await readFile(join(source, "index.html"));
  await rm(output, { recursive: true, force: true });
  await mkdir(output, { recursive: true });
  await cp(source, output, { recursive: true });
  await mkdir(join(output, "portfolio-media"), { recursive: true });
  for (const name of await readdir(join(root, "src/assets"))) {
    if (!name.endsWith(".asset.json")) continue;
    const pointer = JSON.parse(await readFile(join(root, "src/assets", name), "utf8"));
    if (!/^\/__l5e\/assets-v1\//.test(pointer.url) || !/^[\w.-]+$/.test(pointer.original_filename)) {
      throw new Error(`Unexpected asset pointer: ${name}`);
    }
    const response = await fetch(`${origin}${pointer.url}`, { redirect: "manual", signal: AbortSignal.timeout(30000) });
    const bytes = new Uint8Array(await response.arrayBuffer());
    if (!response.ok || !response.headers.get("content-type")?.startsWith("image/") || bytes.length !== pointer.size) {
      throw new Error(`Portfolio photo could not be downloaded: ${name}. Publish on Lovable first.`);
    }
    await writeFile(join(output, "portfolio-media", pointer.original_filename), bytes);
  }
  await writeFile(join(output, ".nojekyll"), "");
  const html = await readFile(join(output, "index.html"), "utf8");
  if (!html.includes("/maria-soares/assets/")) throw new Error("Missing GitHub Pages base path in generated HTML.");
  // Pages receives only static client files, not the privileged server bundle or environment files.
  async function checkFiles(directory) {
    for (const entry of await readdir(directory, { withFileTypes: true })) {
      if ([".env", "server", "client.server"].some((word) => entry.name.includes(word))) throw new Error(`Private file in Pages output: ${entry.name}`);
      const path = join(directory, entry.name);
      if (entry.isDirectory()) await checkFiles(path);
      else if (/\.(js|html|json|map|txt)$/.test(entry.name)) {
        const text = await readFile(path, "utf8");
        if (/sb_secret_|SUPABASE_SERVICE_ROLE_KEY|LOVABLE_API_KEY/.test(text)) throw new Error(`Server-only content in Pages output: ${entry.name}`);
      }
    }
  }
  await checkFiles(output);
}
