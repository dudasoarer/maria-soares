<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- All editable portfolio content (projects, videos, covers, portrait, links) lives in src/content/site.ts — keeps placeholders easy to replace in one place.
- Site is a single-page portfolio with hash-anchor sections in src/components/site/ — the brief asks for one scrolling experience.
- Animations use framer-motion and must respect prefers-reduced-motion.
- Contact uses a shared validation schema and a POST server function to store submissions privately in Lovable Cloud; only validated inserts are public, never submission reads — protects contact details while preserving every message.
- Instagram links are embedded via instagram.com/<type>/<id>/embed/ in VideoModal (vertical frame) — Maria's videos live on Instagram.
- Photos are Lovable Assets pointers in src/assets, exposed through `photos` in src/content/site.ts — one place to swap images.
- GitHub Pages uses a separate github-pages Vite mode with static prerendered HTML at the repository base path; default builds remain Lovable server deployments — preserves Git sync and existing hosting.
- Grant Pages and OIDC write permissions at workflow level and explicitly on the Pages deployment job — configure-pages also needs access in the build job.
- Package Pages photos from the published Lovable origin into dist, without changing source asset pointers — GitHub Pages does not serve Lovable's asset proxy.
- Pages contact requests go to an anonymous insert-only endpoint on the published Lovable server with strict validation and exact browser-origin CORS; never ship server bundles or private credentials to Pages — static hosting cannot run contact storage.
