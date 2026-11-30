# SRE Runbooks & Operational Drills (50 Playbooks)

- **Last Updated:** 29/11/2026
- **Version:** 3.0.0 "Ascendant"
- **Domain:** SRE & Operations
- **Documented Entries:** 50
- **Canonical References:** `runbooks.md`, `incident response.md`, `playbooks.md`

## Complete Entry Registry

| ID | Entry | Specification / Summary |
| --- | --- | --- |
| `RBK-01` | **WebGL Context Lost Recovery** | SEV-2/SEV-3 triage checklist · verify with lint, test, and build. |
| `RBK-02` | **Software WebGL Frame Pacing** | SEV-2/SEV-3 triage checklist · verify with lint, test, and build. |
| `RBK-03` | **High Memory Growth Triage** | SEV-2/SEV-3 triage checklist · verify with lint, test, and build. |
| `RBK-04` | **AudioContext Autoplay Blocked** | SEV-2/SEV-3 triage checklist · verify with lint, test, and build. |
| `RBK-05` | **Gamepad Vibration Permission Denied** | SEV-2/SEV-3 triage checklist · verify with lint, test, and build. |
| `RBK-06` | **Touch Pointer Stuck Capture** | SEV-2/SEV-3 triage checklist · verify with lint, test, and build. |
| `RBK-07` | **Keyboard Stuck Key On Blur** | SEV-2/SEV-3 triage checklist · verify with lint, test, and build. |
| `RBK-08` | **Modal Focus Trap Regression** | SEV-2/SEV-3 triage checklist · verify with lint, test, and build. |
| `RBK-09` | **Vite Dev Server Port 3000 Conflict** | SEV-2/SEV-3 triage checklist · verify with lint, test, and build. |
| `RBK-10` | **TypeScript Strict Build Failure** | SEV-2/SEV-3 triage checklist · verify with lint, test, and build. |
| `RBK-11` | **Node Test Runner Timeout** | SEV-2/SEV-3 triage checklist · verify with lint, test, and build. |
| `RBK-12` | **Bundle Size Spike Investigation** | SEV-2/SEV-3 triage checklist · verify with lint, test, and build. |
| `RBK-13` | **ThreeJS Upgrade Breaking Shader** | SEV-2/SEV-3 triage checklist · verify with lint, test, and build. |
| `RBK-14` | **Tailwind v4 Utility Purge Drift** | SEV-2/SEV-3 triage checklist · verify with lint, test, and build. |
| `RBK-15` | **CI Workflow Checkout Failure** | SEV-2/SEV-3 triage checklist · verify with lint, test, and build. |
| `RBK-16` | **CMake Native Build Failure** | SEV-2/SEV-3 triage checklist · verify with lint, test, and build. |
| `RBK-17` | **Android NDK Vulkan Header Drift** | SEV-2/SEV-3 triage checklist · verify with lint, test, and build. |
| `RBK-18` | **Causality Rule Infinite Loop Guard** | SEV-2/SEV-3 triage checklist · verify with lint, test, and build. |
| `RBK-19` | **Enemy Spawn Count Overflow** | SEV-2/SEV-3 triage checklist · verify with lint, test, and build. |
| `RBK-20` | **Boss Wave Double Spawn Fix** | SEV-2/SEV-3 triage checklist · verify with lint, test, and build. |
| `RBK-21` | **Player Perimeter Escape Clamp** | SEV-2/SEV-3 triage checklist · verify with lint, test, and build. |
| `RBK-22` | **Negative HP NaN Guard** | SEV-2/SEV-3 triage checklist · verify with lint, test, and build. |
| `RBK-23` | **Zero MaxHP Division Guard** | SEV-2/SEV-3 triage checklist · verify with lint, test, and build. |
| `RBK-24` | **Cooldown Negative Drift Guard** | SEV-2/SEV-3 triage checklist · verify with lint, test, and build. |
| `RBK-25` | **Combo Timer Stall Recovery** | SEV-2/SEV-3 triage checklist · verify with lint, test, and build. |
| `RBK-26` | **NFT Duplicate Equip Conflict** | SEV-2/SEV-3 triage checklist · verify with lint, test, and build. |
| `RBK-27` | **Shop Insufficient Currency Race** | SEV-2/SEV-3 triage checklist · verify with lint, test, and build. |
| `RBK-28` | **Minimap Out Of Bounds Clamp** | SEV-2/SEV-3 triage checklist · verify with lint, test, and build. |
| `RBK-29` | **Mobile Viewport HUD Overlap** | SEV-2/SEV-3 triage checklist · verify with lint, test, and build. |
| `RBK-30` | **Narrow Screen Joystick Collision** | SEV-2/SEV-3 triage checklist · verify with lint, test, and build. |
| `RBK-31` | **Desktop Combat Log Truncation** | SEV-2/SEV-3 triage checklist · verify with lint, test, and build. |
| `RBK-32` | **Pause Resume State Desync** | SEV-2/SEV-3 triage checklist · verify with lint, test, and build. |
| `RBK-33` | **GameOver Restart State Leak** | SEV-2/SEV-3 triage checklist · verify with lint, test, and build. |
| `RBK-34` | **Title Preview Class Switch Bug** | SEV-2/SEV-3 triage checklist · verify with lint, test, and build. |
| `RBK-35` | **Mute Toggle Audio Leak** | SEV-2/SEV-3 triage checklist · verify with lint, test, and build. |
| `RBK-36` | **Particle Pool Exhaustion** | SEV-2/SEV-3 triage checklist · verify with lint, test, and build. |
| `RBK-37` | **Projectile Pool Exhaustion** | SEV-2/SEV-3 triage checklist · verify with lint, test, and build. |
| `RBK-38` | **ResizeObserver Loop Error** | SEV-2/SEV-3 triage checklist · verify with lint, test, and build. |
| `RBK-39` | **Asset Missing 404 Fallback** | SEV-2/SEV-3 triage checklist · verify with lint, test, and build. |
| `RBK-40` | **CSP Violation Triage** | SEV-2/SEV-3 triage checklist · verify with lint, test, and build. |
| `RBK-41` | **Dependency Vulnerability Patch** | SEV-2/SEV-3 triage checklist · verify with lint, test, and build. |
| `RBK-42` | **Lockfile Integrity Mismatch** | SEV-2/SEV-3 triage checklist · verify with lint, test, and build. |
| `RBK-43` | **Canary Rollback Execution** | SEV-2/SEV-3 triage checklist · verify with lint, test, and build. |
| `RBK-44` | **Zero Downtime Static Deploy** | SEV-2/SEV-3 triage checklist · verify with lint, test, and build. |
| `RBK-45` | **Cache Busting Hash Verification** | SEV-2/SEV-3 triage checklist · verify with lint, test, and build. |
| `RBK-46` | **Synthetic Smoke Check Failure** | SEV-2/SEV-3 triage checklist · verify with lint, test, and build. |
| `RBK-47` | **Soak Test Frame Drop Analysis** | SEV-2/SEV-3 triage checklist · verify with lint, test, and build. |
| `RBK-48` | **Fuzz Test NaN Input Crash** | SEV-2/SEV-3 triage checklist · verify with lint, test, and build. |
| `RBK-49` | **Documentation Link Audit Failure** | SEV-2/SEV-3 triage checklist · verify with lint, test, and build. |
| `RBK-50` | **Release Tagging Rollback Drill** | SEV-2/SEV-3 triage checklist · verify with lint, test, and build. |
