# Portofolio Workspace Rules

## 1. Git Delivery (Auto Commit & Push)
- Always commit and push changes to the active remote branch (`origin/main`) automatically once a task is complete and verified, unless the user explicitly asks to keep changes uncommitted or local-only.
- Run `npm run build` (`tsc -b && vite build`) and `npm run lint` (`eslint .`) after the final edit and confirm both exit `0` before committing and pushing.
- Use concise Conventional Commits (`feat:`, `fix:`, `chore:`) and stage only the intended files (never commit `.env*`, secrets, or runtime scratch files).

## 2. Multi-Agent Orchestration
- For multi-file or multi-area tasks that split cleanly across independent components or stages, prefer T3 Code orchestration (`delegate_task`) over single-agent sequential edits:
  - Call `orchestrator_capabilities` once per thread before delegating.
  - Spawn parallel `implementation` delegates with `isolation: "worktree"` on disjoint file scopes.
  - Merge/cherry-pick verified worktree commits cleanly, run `npm run build && npm run lint`, then run a `review` delegate before final commit & push.
- For quick single-line fixes or minor review findings, apply the fix directly without spawning extra delegates.

## 3. Production Data & Route Atlas Integrity
- Never leave raw placeholder strings (`[TODO]`, `[SCREENSHOT]`, `[FOTO]`) in rendered UI, and never fabricate unverified metrics, dates, issuers, or competition rankings.
- Guard optional fields with `isRealContent()` from `src/data/portfolioData.ts`.
- Preserve the "Jakarta Commuter Route Atlas" design system (`DESIGN.md`), Station Light/Dark Mode overrides (`--svg-node-fill`, `--svg-node-stroke`, `--svg-label-muted`, and `html[data-color-mode="dark"]` in `src/index.css`), and URL deep-linking (`?station=ST-0X`).
