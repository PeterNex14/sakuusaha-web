# SakuUsaha Web — Agent Rules

- **Planning & Source of Truth:** Product PRD, OpenSpec plans/specs, and `contracts/openapi.yaml` live in the sibling hub repo `../sakuusaha` (`PeterNex14/sakuusaha`). Always read `../sakuusaha/AGENTS.md` and `../sakuusaha/openspec/config.yaml` before implementing changes.
- **Collaboration:** Discuss one topic at a time and keep every PR small and focused on one concern.
- **Git & Releases:** Standard GitHub Flow (short-lived feature branch → PR to `main`, delete branch after merge). Versioning is handled via GitHub Releases on `main` (`v0.1.0`, `v0.2.0`, `v1.0.0`).
- **Verification before PR:** Run `pnpm lint`, `pnpm typecheck`, and `pnpm build`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
