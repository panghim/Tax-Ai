# Framework Architecture

Tax AI is an open source tax collaboration framework. The current React app is the reference workbench, while shared contracts and module boundaries are introduced in `framework/`.

## Design Goals

- Keep tax domain objects portable across UI, services, agents and future backend workers.
- Let human operators and AI assistants collaborate through explicit events instead of hidden component state.
- Make each module independently replaceable: invoice intake, declaration, AI assistant, evidence ledger and integrations should not require each other to be rewritten.
- Preserve a runnable demo while the framework layers are extracted.

## Layers

| Layer | Purpose | Current files |
| --- | --- | --- |
| Workspace | App shell, navigation, local persistence and summary projection | `App.tsx`, `components/Dashboard.tsx` |
| Domain | Invoice, declaration, payroll, R&D and cross-border workflows | `components/InvoiceManager.tsx`, `components/TaxDeclaration.tsx`, `components/CrossBorderHub.tsx` |
| Assistant | Model-backed tax advice and knowledge memory | `components/AIChatAssistant.tsx`, `services/geminiService.ts` |
| Integration | Third-party app sync and connector marketplace | `components/OpenPlatform.tsx` |
| Evidence | Hash-linked audit and amendment records | `components/BlockchainLedger.tsx`, `services/blockchainService.ts` |
| Governance | Settings, backup/restore, roadmap and collaboration process | `components/Settings.tsx`, `docs/` |

## Core Contracts

The legacy domain types are still in `types.ts`. New framework-level contracts live in `framework/contracts.ts`:

- `FrameworkModuleDefinition`: a module manifest with ownership, consumed data and emitted events.
- `ModuleCapability`: a capability-level unit that can become a plugin, service, workflow node or agent tool.
- `CollaborationEvent`: an event envelope for human, Cursor, Codex and system actions.
- `TaxAiWorkspaceState`: the current app state boundary used for future persistence and backend APIs.
- `PrivateWorkflowAdapterManifest` and `WorkflowAdapterSnapshot`: the public contract for private-core workflows that should integrate with Tax AI without exposing customer data, credentials or proprietary parser internals.
- `PolicySourceMetadata` and `TaxSensitiveOutput`: provider-neutral metadata for policy-sensitive results, including issuer, jurisdiction, effective dates, verification state, disclaimer and mandatory human review.

`framework/moduleRegistry.ts` maps the existing screens into framework modules. This registry is the preferred place to add new horizontal capabilities before editing navigation or large components.

`framework/policySources.ts` also provides deterministic production-readiness validation. The validator rejects missing or unverified sources, insecure URLs, stale retrieval dates, jurisdiction mismatches and policies outside their effective window. Passing this validator is a framework gate only; it does not certify the underlying tax advice.

`services/ai/policyGovernance.ts` connects these contracts to model providers. Search or grounding results are wrapped as unverified policy sources by default, while callers may pass explicitly verified `PolicySourceMetadata` records when a human maintainer or trusted integration has checked the issuing authority. Provider responses expose the resulting governance object so downstream UI or workflow adapters can block production use until validation passes.

## Integration Direction

Future finance/tax human-AI collaboration frameworks should integrate through these seams:

1. Data boundary: use `TaxAiWorkspaceState` for snapshots and `CollaborationEvent` for activity streams.
2. Capability boundary: register new modules or replace existing capabilities through `TAX_AI_MODULES`.
3. Evidence boundary: route important artifacts into the evidence ledger interface before connecting a real blockchain or notary service.
4. Assistant boundary: keep Gemini, DeepSeek, Doubao and future models behind the provider interface, and route tax-sensitive responses through policy-source governance before production use.
5. Backend boundary: migrate localStorage state to API-backed persistence using the SQL/Prisma schema drafts.
6. Private workflow boundary: connect commercial workflows through safe manifests and snapshots, documented in `docs/private-workflow-adapters.md`.

## Refactor Principles

- Do not add new business logic directly to `App.tsx` unless it is application shell behavior.
- Avoid adding more responsibilities to large screens. Extract services or module-specific subcomponents first.
- Domain calculations must be deterministic and testable before being used in declarations or risk scoring.
- Policy-sensitive advice must carry source, date and jurisdiction metadata before being labeled as production-ready.
- Policy metadata validation never replaces review by a qualified human or verification against the issuing authority.
