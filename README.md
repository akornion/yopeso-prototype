# Yopeso website prototype

This is the single active repository for the Yopeso grayscale mid-fidelity website prototype.

- Review site: https://akornion.github.io/yopeso-prototype/
- Working and release branch: `main`
- Design and collaboration instructions: [AGENTS.md](AGENTS.md)
- Typography source of truth: `typography.css` for tokens and rules; the Design library documents their roles and specimens.
- Approved components and measurements: [Design library](https://akornion.github.io/yopeso-prototype/design-library.html)

## Preview and review

Run `PORT=4710 node server.mjs` from the repository root, then open http://localhost:4710/.
Use local edits or a branch for experiments. Commit and push approved work to `main` to publish through GitHub Pages. Check the build and verify the published page. Keep relative links and `.nojekyll` intact.

## Consolidation, 27 November 2026

Previously, `akornion/yopeso-website` held working source and this repository held a separate review release. Their shared website files matched. Both histories were merged here without changing the approved website design; the local preview server was retained. The former working repository is retained as an archive, not a second publishing destination.

The ChatGPT Sites prototype and earlier local checkout remain historical references. New GitHub design decisions take precedence over those older copies. Onlook sessions must use this repository for future work; existing sessions connected to `yopeso-website` need to switch before further edits.

## Components reference

`/components/` is an unlisted composition reference built from the pre-content-update snapshot `e8e179c`. It contains content sections from all six main pages and seven role-detail pages, stacked without labels, contents lists or navigation. Navigation headers, heroes and footers are hidden in the listing. Archived styles, assets and scripts live in `components/source/` so future production-page changes do not alter these specimens. The small reference wrapper handles frame sizing and navigation; open an original page separately for its standalone viewport behaviour. Keep this reference out of the website navigation and footer.
