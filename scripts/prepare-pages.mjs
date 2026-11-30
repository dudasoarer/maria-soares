import { checkContactServer, serverOrigin } from "./pages-files.mjs";
await checkContactServer(serverOrigin(process.env.LOVABLE_SITE_URL || ""));
console.log("Published contact server is ready for GitHub Pages.");
