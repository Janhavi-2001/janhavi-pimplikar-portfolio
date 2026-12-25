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
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Portfolio architecture
- Keep the single-page portfolio and its section anchors in `src/routes/index.tsx`; they provide a continuous editorial experience.
- Define portfolio colors and typography as semantic tokens in `src/styles.css`; this keeps the electric visual system consistent.
- Mark unverified project and skills content as illustrative, and do not invent personal contact links or résumé files; the owner must supply them.
- Keep portfolio reveals one-time and IntersectionObserver-driven inside a client effect, with visible no-JavaScript content and reduced-motion support, so motion never blocks reading.
- Use one shared content width and section rhythm; project artwork uses CDN asset pointers and reserved image proportions to avoid alignment shifts while loading.
- Keep the opening text and artwork side by side above the mobile breakpoint, with shrinkable grid columns and scaled orbits, so tablet layouts do not stack or overflow.

- Animate decorative hero elements with CSS individual transforms, with a pause control and reduced-motion opt-out; this preserves their positioned layout and avoids motion blocking reading.
- Keep project illustrations flat, minimal, and project-specific; use a restrained shared palette and label them conceptual so they never imply real screenshots.
- Use six desktop grid tracks with each project card spanning two; center a final pair while preserving card widths and row alignment.
- Keep the theme switch session-scoped in portfolio state and apply the root dark class in an effect; shared semantic tokens style both modes without browser storage or hydration mismatches.
- Keep navigation sticky in document flow; a passive scroll effect toggles its full-width, theme-token frosted backdrop without changing section alignment.
- Size the navigation backdrop to the portfolio inline container, not viewport units, and use horizontal overflow clipping without a scroll container so classic scrollbars and decorative motion cannot cause sideways scrolling or break sticky navigation.
- Clip horizontal overflow on both document roots as well as the portfolio wrapper; this prevents browser-level sideways scrolling while preserving vertical scrolling and sticky navigation.
- Resolve media pointers through `portfolioAssetUrl` on the published Lovable host so external deployments do not request Lovable asset paths from their own host.
