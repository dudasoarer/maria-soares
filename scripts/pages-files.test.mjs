import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, mkdir, writeFile, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { checkContactServer, packagePages, serverOrigin } from "./pages-files.mjs";

test("Pages setup inherits the required workflow token permissions", async () => {
  const workflow = await readFile(new URL("../.github/workflows/deploy.yml", import.meta.url), "utf8");
  const permissions = workflow.match(/^permissions:\n((?: {2}[^\n]+\n)+)/m)?.[1];
  assert.ok(permissions, "workflow-level permissions must exist");
  for (const permission of ["contents: read", "pages: write", "id-token: write"]) {
    assert.ok(permissions.split("\n").includes(`  ${permission}`), `missing ${permission}`);
  }
});

test("Pages deploy uses compatible actions, deployment permissions and environment", async () => {
  const workflow = await readFile(new URL("../.github/workflows/deploy.yml", import.meta.url), "utf8");
  for (const action of ["checkout@v4", "configure-pages@v5", "upload-pages-artifact@v3", "deploy-pages@v4"]) {
    assert.ok(workflow.includes(`uses: actions/${action}`), `missing ${action}`);
  }
  const deploy = workflow.split("\n  deploy:\n")[1];
  assert.ok(deploy, "deployment job must exist");
  assert.match(deploy, /    permissions:\n      pages: write\n      id-token: write\n/);
  assert.match(deploy, /    environment:\n      name: github-pages\n      url: \$\{\{ steps\.deployment\.outputs\.page_url \}\}/);
  assert.match(deploy, /    needs: build/);
});

test("only a public HTTPS origin can be used as the contact server", () => {
  assert.equal(serverOrigin("https://portfolio.example/"), "https://portfolio.example");
  for (const value of ["", "http://portfolio.example", "https://user:pass@portfolio.example", "https://portfolio.example/path"]) {
    assert.throws(() => serverOrigin(value));
  }
});

test("deployment stops if the published contact endpoint is missing", async () => {
  const original = globalThis.fetch;
  globalThis.fetch = async () => new Response("Missing", { status: 404 });
  try { await assert.rejects(checkContactServer("https://portfolio.example"), /Publish the latest site/); }
  finally { globalThis.fetch = original; }
});

test("packages only static files and original photo bytes into dist", async () => {
  const root = await mkdtemp(join(tmpdir(), "pages-packaging-"));
  const original = globalThis.fetch;
  try {
    await mkdir(join(root, ".pages-build/client/assets"), { recursive: true });
    await mkdir(join(root, ".pages-build/server"), { recursive: true });
    await mkdir(join(root, "src/assets"), { recursive: true });
    await writeFile(join(root, ".pages-build/client/index.html"), '<script src="/maria-soares/assets/main.js"></script>');
    await writeFile(join(root, ".pages-build/client/assets/main.js"), "console.log('portfolio')");
    await writeFile(join(root, ".pages-build/server/private.js"), "server-only code");
    await writeFile(join(root, "src/assets/portrait.png.asset.json"), JSON.stringify({ url: "/__l5e/assets-v1/test/portrait.png", original_filename: "portrait.png", size: 3 }));
    globalThis.fetch = async () => new Response(new Uint8Array([1, 2, 3]), { headers: { "Content-Type": "image/png" } });
    await packagePages("https://portfolio.example", root);
    assert.deepEqual(new Uint8Array(await readFile(join(root, "dist/portfolio-media/portrait.png"))), new Uint8Array([1, 2, 3]));
    assert.equal(await readFile(join(root, "dist/.nojekyll"), "utf8"), "");
    await assert.rejects(readFile(join(root, "dist/server/private.js")), { code: "ENOENT" });
    await writeFile(join(root, ".pages-build/client/assets/main.js"), 'const value="sb_secret_must_not_ship"');
    await assert.rejects(packagePages("https://portfolio.example", root), /Server-only content/);
  } finally {
    globalThis.fetch = original;
    await rm(root, { recursive: true, force: true });
  }
});