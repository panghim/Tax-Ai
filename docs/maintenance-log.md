# Maintenance Log

This log records lightweight maintenance passes for Tax AI. It is intended to keep the open source project visibly maintained without creating noisy code churn.

## 2026-07-27

### Policy Governance Follow-up

- Confirmed PR #45 remains open with passing CI and issue #44 tracks TAI-017.
- Connected policy-source governance to AI provider responses through `services/ai/policyGovernance.ts`.
- Added provider-level tests for unverified grounding sources, explicitly verified policy sources and missing-source readiness failures.
- Refreshed the collaboration queue and roadmap so the next review step is clear.

## 2026-07-08

### Policy Governance

- Opened issue #44 as TAI-017 for verified policy-source metadata.
- Added provider-neutral policy source and tax-sensitive output contracts.
- Added deterministic checks for verification state, HTTPS sources, jurisdiction, recency and effective dates.
- Added unit tests and documented that validation does not replace qualified human review.

## 2026-07-06

### Repository Health

- `main` is up to date.
- Open PR count is zero.
- Open issue count is one: TAI-011 weekly collaboration queue and release readiness maintenance.
- `loyputh` retains `write` access.
- `v0.3.0` remains the latest public release.
- Public traction remains 60+ GitHub stars and 2 forks.

### Queue Changes

- Marked TAI-001 as `Done` because the framework baseline is already represented in the public releases and documentation.
- Marked TAI-013 as `Done` because PR #36 has been merged.
- Marked TAI-016 as `Done` because PR #38 has been merged.
- Refreshed TAI-011 with the current heartbeat maintenance state.

## 2026-07-02

### Repository Health

- Open issues were focused on README screenshots and ongoing weekly maintenance.
- `v0.3.0` remains the latest public release.
- Public traction remains 60+ GitHub stars and 2 forks.

### Documentation Follow-up

- Added module screenshots for the invoice workbench and AI tax assistant.
- Marked TAI-015 as `Done` in the collaboration queue.
- Issue #31 can be closed after this update is merged.

## 2026-06-30

### Repository Health

- `v0.3.0` is the latest public release.
- Open PR count is zero.
- Open issues are focused on README screenshots and ongoing weekly maintenance.
- Public traction remains 60+ GitHub stars and 2 forks.

### Release Follow-up

- Added `docs/releases/v0.3.0.md`.
- Updated README, roadmap and open source application notes to reference `v0.3.0`.
- Kept TAI-015 open for additional module-specific README screenshots.

## 2026-06-23

### Repository Health

- Public traction increased to 60+ GitHub stars and 2 forks.
- The GitHub Pages demo remains configured at `https://panghim.github.io/Tax-Ai/`.
- PR #36 has been merged for route-level lazy loading and bundle splitting.
- PR #38 has been merged for the public/private workflow adapter boundary.
- PR #39 records the latest community traction update.

### Queue Changes

- Refreshed public open source application notes with the latest community signal.
- Kept TAI-011 active for weekly maintenance.
- Next useful action is validating PR #39 and preparing an updated support-program application summary.

## 2026-06-19

### Repository Health

- PR #36 has been merged after passing CI for route-level lazy loading and bundle splitting.
- The public framework now has an explicit private workflow adapter boundary so commercial workflow cores can connect back to Tax AI without exposing customer data or credentials.

### Framework Follow-up

- Added `PrivateWorkflowAdapterManifest`, `WorkflowSnapshotSafetyContract`, and `WorkflowAdapterSnapshot` contracts.
- Added documentation for public/private workflow adapter responsibilities.
- Added TAI-016 to the collaboration queue for the private-core adapter boundary.

## 2026-06-16

### Repository Health

- Open PR count was zero before this maintenance pass.
- Open issues remained focused on README screenshots, bundle size/code splitting, and weekly queue maintenance.
- `npm run check` passes, including 25 Vitest tests.

### Performance Follow-up

- Added route-level lazy loading for major feature modules in `App.tsx`.
- Production build changed from a single 1,242.11 kB entry chunk to a 220.24 kB entry chunk with feature-specific async chunks.
- The previous Vite warning for chunks larger than 500 kB no longer appears in the build output.

### Queue Changes

- Moved TAI-013 from `Backlog` to `Review`.
- Next useful maintenance action is to close the duplicate bundle-size tracking issue after the code-splitting PR is merged.

## 2026-06-11

### Repository Health

- Merged all open maintainer PRs from `loyputh`.
- Open PR count is now zero.
- Open issue count is now one: TAI-011 weekly collaboration queue and release readiness maintenance.
- `npm run check` passes, including 25 Vitest tests.

### Merged Pull Requests

| PR | Owner | Task | Result |
| --- | --- | --- | --- |
| #15 | loyputh | TAI-003 AI provider interface | Merged |
| #17 | loyputh | TAI-004 tax calculations and TAI-012 Vitest tests | Merged |
| #18 | loyputh | TAI-007 typed integration registry | Merged |
| #19 | loyputh | TAI-002 workspace persistence extraction | Merged after resolving `App.tsx` conflict |
| #20 | loyputh | TAI-006 schema alignment | Merged |
| #22 | loyputh | TAI-005 invoice workbench component split | Merged |

### Queue Changes

- Marked TAI-002, TAI-003, TAI-004, TAI-005, TAI-006, TAI-007, and TAI-012 as `Done`.
- Kept TAI-011 active for ongoing maintenance.

### Next Actions

- Prepare a `v0.2.0` release plan for the merged framework extraction batch.
- Review the larger bundle warning and decide whether to open a code-splitting issue.
- Continue weekly maintenance while the Codex for OSS application is pending.

### Release Follow-up

- Prepared and merged PR #27 for the `v0.2.0` release plan.
- Published `v0.2.0` from `main`.
- Opened issue #26 as TAI-013 to track bundle size and code splitting.
- Next release-facing action is validating the hosted demo and adding README screenshots.

### Demo Follow-up

- Added GitHub Pages deployment plan for `https://panghim.github.io/Tax-Ai/`.
- Configured Vite base path for repository Pages deployment.
- Demo deployment completed successfully.
- Verified `https://panghim.github.io/Tax-Ai/` returns HTTP 200 and references `/Tax-Ai/assets/...`.
- Updated repository homepage to the public demo URL.
- Opened issue #31 as TAI-015 for README screenshots and architecture diagram.
- Added README badges and a Mermaid architecture diagram as the first TAI-015 documentation improvement.
- Added the first live demo screenshot from GitHub Pages to the README.
- Recorded community traction: 35+ GitHub stars and 2 forks after the public demo and `v0.2.0` release.
- Refreshed on 2026-06-23 to 60+ GitHub stars and 2 forks.

## 2026-06-08

### Repository Health

- `main` is up to date and remains protected from force pushes and deletion.
- `loyputh` still has `write` access.
- No Codex for OSS application outcome has been recorded in the repository yet.

### Open Pull Requests

| PR | Owner | Task | Status |
| --- | --- | --- | --- |
| #15 | loyputh | TAI-003 AI provider interface | CI passing |
| #17 | loyputh | TAI-004 tax calculations and TAI-012 Vitest tests | CI passing |
| #18 | loyputh | TAI-007 typed integration registry | CI passing |
| #19 | loyputh | TAI-002 workspace persistence extraction | CI passing |
| #20 | loyputh | TAI-006 schema alignment | CI passing |
| #22 | loyputh | TAI-005 invoice workbench component split | CI passing |

### Queue Changes

- Marked TAI-005 as `Review` because PR #22 is open and checks are passing.
- Refreshed TAI-011 handoff to reflect the 2026-06-08 maintenance sync.

### Next Actions

- Review and merge the passing framework extraction PRs in a controlled order.
- After merging PRs, close linked issues and update the queue from `Review` to `Done`.
- Consider preparing a `v0.2.0` release once the current extraction PR set lands.

### Manual Refresh

- Rechecked open PRs #15, #17, #18, #19, #20, and #22 after the weekly sync.
- All six PRs still have passing CI.
- No queue state change was needed beyond the earlier 2026-06-08 sync.
- Next useful maintenance action remains PR review and controlled merge sequencing.

## 2026-06-03

### Repository Health

- `main` is protected from force pushes and deletion.
- `v0.1.0` remains the current public baseline release.
- `loyputh` has accepted the maintainer invitation and has `write` access.
- Codex for OSS application has been submitted; no outcome has been recorded yet.

### Open Pull Requests

| PR | Owner | Task | Status |
| --- | --- | --- | --- |
| #15 | loyputh | TAI-003 AI provider interface | CI passing |
| #17 | loyputh | TAI-004 tax calculations and TAI-012 Vitest tests | CI passing |
| #18 | loyputh | TAI-007 typed integration registry | CI passing |
| #19 | loyputh | TAI-002 workspace persistence extraction | CI passing |
| #20 | loyputh | TAI-006 schema alignment | CI passing |

### Queue Changes

- Marked TAI-002, TAI-003, TAI-004, TAI-006, TAI-007, and TAI-012 as `Review` because matching PRs are open and checks are passing.
- Marked TAI-010 as `Done` because maintainer onboarding is complete.
- Marked TAI-011 as `Active` to continue weekly queue and release readiness maintenance.

### Next Actions

- Review PRs #15, #17, #18, #19, and #20 before merging.
- Close or update related issues after PRs are merged.
- Prepare a follow-up release note once enough framework extraction PRs land.
