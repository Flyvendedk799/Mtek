# 0226: Mtek v0.1 release contract

Status: proposed for review. This defines the exit criteria; it is not a release approval.

## Decision

Mtek v0.1 is an installable, offline-first toolchain for checked `.mtek` browser scenes. The public surface is the documented CLI, source language, JavaScript/WGSL output and versioned host/manifest ABI, with separately installable runtime/physics/inspector/editor packages only where their distribution is verified. Work from [the platform scorecard](../../evidence/platform-step/scorecard.md) and [the pinned clean-checkout baseline](../../evidence/platform-step/v0.1-release-baseline.md). Do not use the older Blueprint as the release checklist.

## Acceptance

1. **Reproduce and install.** Seal one release-candidate commit. Use pinned Rust, Node and lockfiles. Build from two independent checkouts on each declared distribution target, compare relevant outputs and install the checksummed artifacts outside the workspace. Exercise `mtek new`, build, run, an intentional diagnostic and a repair. Declare when initial dependency downloads are required; neither compilation nor shipped scene playback may require an AI service.
2. **Preserve behavior.** Existing character movement and composable animation remain closed at the contract level (0214 and 0219). Rerun generated CCD, operating-range, humanoid and limb measurements and the maintained browser examples, maintaining published limits. No reimplementation or threshold change just to get green.
3. **Own rendering and content.** Release-candidate material and asset workflows must pass independent image/pose references and resource lifetime checks. Fix the configurator resize regression or, if its count reflects intentional resources, prove ownership, a bounded live set and disposal. Every declared glTF feature has valid/invalid fixtures, explicit limits and clean import/pack/play evidence.
4. **Support the public surface.** Build portable consumers of actual packages, not monorepo aliases. Validate ABI mismatch handling, documentation, package footprint, upgrade/rollback and a full editing/inspection lifecycle. Major gaps are experimental or unsupported only if explicitly scoped as such, with acceptance decisions recorded.
5. **Qualify devices.** Run the local non-GPU gates and the software lane. For any browser/adapter combination published as supported, require evidence from that actual device. A fallback adapter, capability probe or skipped lane is not a hardware pass. Restate any changed support scope explicitly before release.
6. **Keep measurements honest.** Pin workload inputs and controls, publish raw passing and failing runs, use predeclared budgets and compare only matched render quality and task correctness. Benchmark wins, token savings and independent adoption require their own positive evidence; not having that evidence is neither a result nor a reason to block truthful documentation.
7. **Final sign-off.** Pull the command ledger, artifacts, required device runs and unresolved risks into the single RC checklist. Reconcile this decision, the scorecard, generated limitations, README and release notes. Do not mark the full ten-area platform complete with open acceptance items. An owner-approved, narrower v0.1 may ship with named exceptions, but its release notes must not count those exceptions as complete, and publishing requires a separate affirmative decision.

## Boundaries

Keep one reviewable branch/PR per work packet. Do not enable billing-disabled hosted CI, increase package/performance budgets, run paid studies or overwrite the frozen AI benchmark archive to close a gate. Use the existing checks in [CONTINUE.md](../../CONTINUE.md), retain failures with reproducible commands, and attach environment evidence to each claim.
