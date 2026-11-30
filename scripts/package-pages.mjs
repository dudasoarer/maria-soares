import { packagePages, serverOrigin } from "./pages-files.mjs";
await packagePages(serverOrigin(process.env.LOVABLE_SITE_URL || ""));
console.log("Static website and portfolio photos are ready in dist.");
