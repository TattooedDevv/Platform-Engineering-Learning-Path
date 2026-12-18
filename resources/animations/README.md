# Animated lesson diagrams (Rive)

Use animations where motion clarifies a Kubernetes operation, not merely to decorate a lesson. This is an authoring convention; the Rive player and dependency are not installed yet.

## Repository layout

- `docs/certifications/<cert>/chapter-XX-<topic>/<section>/` — Markdown or MDX lessons.
- `.../<section>/diagrams/` — original editable design backups and storyboards when available.
- `.../<section>/images/` — static SVG/PNG fallback illustrations.
- `static/animations/<cert>/chapter-XX/section-XX/` — exported, self-contained `.riv` runtime assets for the website.
- `resources/animations/` — shared authoring guide and planning notes.

Keep original design sources or editable backups separately from runtime exports. Do not commit credentials, private employer diagrams, or unlicensed graphics. Include attribution for third-party assets.

## Authoring workflow

1. Identify the lesson's learning objective and what movement makes clearer.
2. Sketch the entities and their relationships; name Rive objects, artboards, and animations descriptively.
3. Create an animation or state machine in Rive. Use labels as well as color for state changes.
4. Export the runtime file and test it locally. Save editable backups when available.
5. Add the runtime file under the appropriate section in `static/animations/`. Keep a static fallback and a text explanation for accessibility and GitHub readers.
6. Once web integration is implemented, embed the animation in the lesson using an MDX/React component with a base-URL-aware asset path. Avoid external hosted embed URLs.
7. Test playback, mobile layout, reduced-motion behavior, and keyboard-accessible controls before publishing. Do not rely on autoplay for understanding.

## First lesson assets

See [Chapter 1, Section 1.1 storyboards](ckad-chapter-01-section-01.md). The runtime asset folder is intentionally empty until the first real export is ready.

## Future integration

After the first real Rive export is available, add a compatible Rive React runtime and a reusable client-side animation player. The player should provide a descriptive title, static fallback, play/pause and reset controls where appropriate, and an accessible explanation. Use Docusaurus base URL handling for the GitHub Pages project path. No dependency or placeholder binary is added by this scaffolding change.

## References

- [Rive documentation](https://rive.app/docs/)
- [Rive runtimes](https://rive.app/docs/runtimes)
- [Docusaurus static assets](https://docusaurus.io/docs/static-assets)
- [Docusaurus Markdown and React](https://docusaurus.io/docs/markdown-features/react)
