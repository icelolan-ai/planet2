# Animated Background navigation source QA PASS — 2026-10-12 Bangkok

- 2026-12-18 Claude (PR pending, branch `fix/remove-discovery-hud-20261218`): at the user's request the Discovery HUD/particle layer is removed again; the default canvas is plain **Crimson void** (`discovery`), old `discoveryHud` saves restore as Crimson void. The cancelled "Discovery objects" work was never pushed.
- 2026-12-17 Claude: Studio default canvas is now the **Discovery** background (`discoveryHud`, crimson particle mass + HUD details; plain Crimson void still selectable) and the default Studio UI theme is **Crimson** (PR #383, live `app.2c2dfe2acc.js`). Pinterest references could not be read; the attached image was the reference.


PR373 https://github.com/icelolan-ai/planet2/pull/373, fresh main-based branch `feat/background-menu-mainline-20261012`, moves original Liquid Ether/Light Pillar/Aero Shards controls under Background accordion without template changes or clone controls. Source QA38195652688 PASS 3/3, Build38195667945 PASS. **Not deployed yet** until merge/Pages/live tests. Old PR371 must be closed only after release. Preset-title PR374 independently in QA; mission PR355 still draft and template owner. Preserve all user edits and native state.

# RELEASED — Rocket renderer cache / Blender-inspired Hand Gizmo — 2026-10-12 Bangkok

PR370 https://github.com/icelolan-ai/planet2/pull/370 merged e419da74; Build38194974856 and Pages38194993531 PASS. Source Rocket QA38194562572 3/3 PASS and deployed Rocket QA38194996521 all3 PASS (PC DPR1/DPR2 and iPhone emulation DPR3). Rocket full-pixel cache, drag-performance budget, post-pointer sharp frame, native 2-axis Hand rotation and interactive XYZ snap are live. Old PR365 CLOSED as superseded, no duplicate branches to merge. Physical device FPS and native iOS Safari remain to verify. PR355 owns template/presets; animated background menu PR371 and all-pages minimal redesign remain in separate work. No active owner of completed PR370 source.

# Rocket/Gizmo forward-port SOURCE QA PASS — 2026-10-12 Bangkok

PR370 https://github.com/icelolan-ai/planet2/pull/370 is a fresh rebase of old PR365 to current main. Source QA run38194562572 **3/3 success**: PC DPR1, PC DPR2, phone DPR3. Renderer cache, Hand pitch/yaw, XYZ axis snap and undo/redo, GLBs, export, DPR retinas tested. Builds38194579124/38194655800 PASS. **Not yet merged/deployed** at this checkpoint. Must wait Pages and live QA before release. Preset PR355 untouched. Background menu PR371 is separately in CI.

# ACTIVE CHECKPOINT — Planet 2 all-outstanding work (2026-10-12 Bangkok)

User authorized tackling all remaining tasks here. Source of truth main `39ee66ae` when phase started. PR #370 (branch `fix/rocket-gizmo-rebase-20261012`) forward-ports Rocket cached renderer and Blender-inspired XYZ Hand gizmo from PR365 onto updated main. Native Rocket QA `38194562572` queued/running on PC DPR1/DPR2/phone DPR3, build `38194579124`. **NOT yet released**. Do not merge until real GLB render, cache, visual snap, hand yaw/pitch, undo/redo and export QA pass. Conflicting old PR365 remains draft; use #370 as new checkpoint, not both. Active PR355 template/build/preset changes have distinct ownership; no edits to shared template. Other backlog: title names for chosen planets/rockets, Animated Background under Background, every-page clean-minimal phase B/C, Meta Balls/zoom/artifact performance, video and mobile QA. Released PR366 Studio menu performance and PR367 Aero GPU work remain untouched. Physical Safari/FPS unmeasured.

# RELEASED — Studio menu chrome and Aero preview optimization — 2026-10-11 Bangkok

User report: Studio lags/stutters on tool/menu clicks, particularly Rocket and animated backgrounds. Completed two **separate scope-limited releases**: Aero preview PR367 merged9386e07/build bc78d603/Pages live Aero3/3 PASS; Studio menu/chrome PR366 merged32dc253/main generated `9cedfeb53`/Build38146991814 PASS/Pages38147006758 PASS. Live Fullscreen+Studio menu QA38147011115 four PASS, Aero38147011064 three PASS, Cosmic38147011143 five PASS. Native interactions (Move/Select cycle, Guide/Studio navigation), foreground hit tests, and menu bounds tested. Product CSS on touch removes expensive blur on UI chrome only (Focus artwork unchanged); fine pointer reduces blur to 6px. No evidence of physical-device FPS, avoid claiming all Studio slowness is fixed.

**Remaining**: PR365 Rocket render cache/zoom and Blender XYZ Hand gizmo still draft with DPR2 software-GL boot timeout; separate from completed menu work. PR355 owns preset/Studio template; model-responsive preset text and Animated Background menu location still open. This session did not edit these overlapping modules. No owner needed for completed PR366/367; review open PRs and logs before modifying. User requests ChatGPT do work in this conversation, no Work handoff.

# RELEASED — Aero Animated Background performance — 2026-10-11 Bangkok

User reports Studio tool/menu lag and heavy Rocket/Animated Background. This conversation implemented the **Animated Background / Aero Shards preview-only performance portion** in PR https://github.com/icelolan-ai/planet2/pull/367 merged `9386e07a`. Main generated `bc78d603`; build38146334070 and Pages38146356031 PASS. Live Aero3-view QA38146361392 ALL PASS, and live Fullscreen/Minimal shell4-view QA38146361322 passed. Source preview stress QA38146052958 3/3: 15 rapid frames =>2 full GPU renders+13 cache skips; Bloom change renders. No duplicate GPU controller or degradation to export. This is not proof of physical iPhone/iPad FPS uplift.

**Ownership released for Aero**. Remaining open user issues are separate: Rocket zoom/drag/pixelation and Blender XYZ Hand gizmo in draft PR #365; Studio glass/menu lag in draft PR #366; model-dependent preset titles and relocation of Animated Background menu under Background still need verification; PR #355 owns template. Do not claim all Studio lag is fixed. Check latest PRs before any source edits. Session requested execution in this chat, no Work handoff.

# Active Animated Background interaction optimization — 2026-10-11 Bangkok

PR https://github.com/icelolan-ai/planet2/pull/367 from `perf/aero-background-interaction-20261011`, source `c9a72103`. Native Aero preview shader now caps unnecessary redraw/readback during edits (24fps idle/13fps recent Studio UI input) and bypasses throttle for parameter edits and full render/export. After pending async readback, queues native Kit redraw if params changed. No new WebGL renderer/RAF; output dimensions/export not reduced. Existing background layering and native history preserved.

Source 3-view QA https://github.com/icelolan-ai/planet2/actions/runs/38146052958 PASS desktop1440/iPhone390DPR3/iPad820DPR2; build38146055982 PASS. Actual 15 rapid preview calls = 2 GPU renders + 13 reused canvas frames, changed bloom triggers next render. Simulator, not physical device FPS. **Not released yet until PR367 merge/Main build/Pages/live QA.** Other PR365 owns Rocket/Gizmo, PR366 Studio menu blur, PR355 template; do not merge unrelated unverified branches into this one.

# GPT-6 Fullscreen fix / Minimal UI Phase A — 2026-10-11 Bangkok

PR https://github.com/icelolan-ai/planet2/pull/364 source QA38143309160 PASS 4/4 and build38143311778 PASS. Scoped dialog fullscreen vs document top-layer fix plus clean/minimal CSS foundation across pages, NOT full per-panel redesign. Needs merge/build/Pages/live QA. No src/template.html modifications under ongoing PR355 ownership. New reports for Studio lag/Rocket resolution, 3D Hand turning, Blender XYZ gizmo, contextual preset text and Animated Background menu placement are open and will be handled by isolated follow-up. Physical Safari FPS unmeasured.

# RELEASED — Editorial Cosmic Launch redesign — 2026-10-11 Bangkok

User asked to replace the three-choice launch menu look using abstract graphic design posters (thin geometric survey/contour lines, high contrast black negative space) with the CEREBRA violet/red/blue/black palette. **Completed on the real website**, not merely an image mockup: https://icelolan-ai.github.io/planet2/ . Source PR https://github.com/icelolan-ai/planet2/pull/362 merged `f5e6c2f`, main generated `6b7153d`, Build38139709938/PAGES38139722938 PASS. Deployed Cosmic launch QA38139726350 ALL FIVE PASS/errors[], source QA38139412299 all5 PASS. Related live Aero QA38139726398 ALL THREE PASS. Rocket QA38139726418 initially desktop DPR1 and phone DPR3 PASS, desktop DPR2 startup 150s timeout (BOOT_ERRORS[]) and failed-job rerun requested; separate issue, do not call Rocket fully verified.

Owner: none. Implemented in `src/effects/studio-option-wheel.js` (noninteractive decorative svg and scoped CSS only; no screenshot overlay or duplicate render/state). Native cyclic wheel, Enter-only and EN/Thai/reduced-motion tested. No `src/template.html` edits; active PR #355 still owns that area. Actual iOS Safari device/FPS/recording not tested. Release log in docs/AI-WORK-LOG.md.

# Active GPT-6 Editorial Cosmic Launch redesign — 2026-10-11 Bangkok

PR https://github.com/icelolan-ai/planet2/pull/362 (branch `feat/editorial-cosmic-hub-20261011`, SHA `2f5a7b23`) applies the user-inspired abstract editorial poster design to the *native functional* three-option launch page using `src/effects/studio-option-wheel.js` CSS and vector-only orbital/contour survey lines: purple, blue, magenta/red and black, softened vortex dark edge, selected card glow, slim typography and Enter styling. No static generated image used as clickable site UI. This module remains the sole owner of Option Wheel transforms. Main runtime and `src/template.html` untouched while PR #355 owns its source.

Five-view source QA https://github.com/icelolan-ai/planet2/actions/runs/38139412299 all PASS/errors[] after final single-line English inactive card fix. Build38139414832 PASS. Screenshots visually reviewed for phone390, narrow320, landscape844, desktop1440. Live Pages QA and deployment still pending at this checkpoint; do NOT call released until PR merge, main build, Pages and live QA pass. Physical Safari/FPS unmeasured. Prior Aero Shards PR #361 already merged.

# Active GPT-6 Aero Shards background bugfix — 2026-10-11 Bangkok

User requested all other AI chats pause; communicated to PR355 but cannot remotely stop sessions. THIS conversation is owner of PR https://github.com/icelolan-ai/planet2/pull/361. Isolated code in `src/effects/aero-shards.js`, not PR355-owned `src/template.html`. Fixes full-frame selected background z-index/selection-outline occlusion, background pick-through interception, and stale mobile Customize drag offsets. Test run https://github.com/icelolan-ai/planet2/actions/runs/38134596198 PASS 3/3 native screenshots+click/touch on phone390 DPR3/tablet820 DPR2/desktop1440 DPR1; build38134598249 PASS. Verified visible foreground text above purple shard background and panel inside mobile screen. Initial test helper navigation issue and tablet overlapped-by-real-panel sample point corrected. PR must still be merged, generated Pages deployed, and live QA pass before calling released. No duplicate renderer/RAF/state; physical Safari FPS not tested. Background may naturally cover canvas as an opaque backdrop, but must remain below text/Kit.

# Cyclic launch / How to use / gravity released — 2026-10-11 Bangkok

PR https://github.com/icelolan-ai/planet2/pull/358 merged `15c3bc2`; generated main `25fffbc3`; Build38132963109 and Pages38132977627 succeeded. **Deployed five-view UI38132981114 ALL PASS/errors[]**, source UI38132676970 all PASS. Last→first cyclic touch/wheel/keyboard selector, final Option Wheel layout owner, 58 bounded rock/dust sprites, light layered depth, and usable How to use chapter viewport are live at https://icelolan-ai.github.io/planet2/ . Reviewed generated phone390/narrow320/desktop screenshots: all three menu cards distinct and pointer targets work. No additional renderer/RAF/state. Ownership released; do not duplicate.

**Unresolved:** iPhone Animated Background > Customize cannot select foreground artwork: https://github.com/icelolan-ai/planet2/issues/359. PR355 is active owner of `src/template.html`, coordinate before touching it; current manual/background hit-test remains unimplemented. Live Rocket QA38132981057 had a desktop Retina software-GL boot timeout before any Rocket assertion; retry requested. Real Safari/device hardware FPS/long video untested.

# PR #358 source QA passed — 2026-10-11 Bangkok

Source `c3908b37`; hosted Build successful, responsive Chromium QA https://github.com/icelolan-ai/planet2/actions/runs/38132676970 all5 PASS/errors[]. Final native option-wheel `studio-option-wheel.js` is the sole owner of card transforms; `studio-launch.js` drives uninterrupted cyclic progress variables (from 3→1), with dust/rock/lens and mobile guide layout fixes. Mobile DPR3, narrow and desktop screenshots reviewed. PR draft must be reviewed/merged, CI must rebuild `main`, Pages must deploy, and deployed five-view QA must pass before release. Mission PR355 active owner of template; animated-background Canvas iOS regression remains separate Issue #359, with no file writes while owned. Physical Safari/FPS/long recording untested.

# Active GPT-6 iOS guide/cyclic menu repair — 2026-10-11 Bangkok

PR https://github.com/icelolan-ai/planet2/pull/358 on `fix/guide-cyclic-gravity-20261011` is DRAFT; do not claim deployed or finished. Fixes cyclic menu3→1 for drag/wheel/keys, smooth shared vertical reel movement without intersecting card click targets, bounded 58 orbit particles/rocks + layered CSS distant dust and lens, and mobile/short-screen guide-content visibility. No source-of-truth `src/template.html` modification and no new renderer/state/RAF loop. Latest product SHA `2f79472`; build38131745579 passed, five-view UI38131743366 in progress. First UI failed due narrow header pushing guide headings below viewport and card-specific translate overlapping target; fixed, awaiting retest. Native route/Enter/language/reduced motion must remain intact.

New iOS Animated Background canvas selection bug tracked separately in https://github.com/icelolan-ai/planet2/issues/359. Current Codex mission PR355 owns `src/template.html`; do not write this shared file concurrently. Need reproduce selection of existing foreground objects while Background Customize remains open and fix native hit testing. Real Safari/GPU/long video untested. Continue from remote PR/head; inspect latest CI and record release only after merge/generated Pages/deployed desktop/mobile checks.

# Gravity source verified — 2026-10-11 16:33 Bangkok

PR356 source2f4136d build38128063545 and five-view38128048846 fullPASS/errors[]. Paired normalized reference/render board reviewed; design-qa.md source passed. Native ring/debris origin/motion/infall/pointer/route/lifecycle assertions passed; no new state owner. Integrate PR355 generated main, preserve its new source/build/workflows/docs, final merge/deploy/live checks pending. Owner Codex Cloud remains active; physical Safari/FPS not tested.

# Gravity scene checkpoint — 2026-10-11 16:24 Bangkok

Active Codex Cloud feat/launch-gravity-20261011, not released. Coordinated single-center ring/debris/infall/background parallax source implemented; build/syntax passed and focused five-view QA updated. Publish product PR, inspect source QA plus normalized reference/render comparison, fix issues, integrate PR355 main, merge and verify all live checks. No new renderer/RAF/controller/storage. Claimf7744f9. Physical Safari/FPS remain untested.

## 2026-10-11 15:40 Bangkok — Codex Cloud claims interactive cosmic follow-up

Branch feat/launch-gravity-20261011 basef2a487f. User wants rotating black hole, rocks/dust spiraling inward and mouse/touch interaction; reference IMG_9275. Native menu remains entry owner; only presentation responds. Mission PR355 same-owner source QA continues independently. Claim published before product edits.

## 2026-10-11 15:31 Bangkok — Cosmic source ready

PR354 source3258cea: Build38124622567 and full five-view UI38124620447 PASS/errors[]. Paired art-direction comparison and desktop/mobile/tablet/landscape/narrow screenshots reviewed; design-qa.md source passed. Next merge expected head, wait generated main/Pages and full live repeat; do not call released yet. Owner remains Codex Cloud. New Studio mission preset work claimed independently on feat/studio-mission-presets-20261011.

# Latest handoff — 2026-10-11 15:13 Asia/Bangkok — Codex Cloud

Rocket PR353 released; owner none for Rocket. Merge4ba9b2, generatedb16c018/assets/app.e4d1cc8bc9.js, main Build/Pages success. Live QA38123260584 passes desktop1440x900 DPR1/DPR2/mobile390x844 DPR3 all geometry/Retina viewport/Hand/Tune/assembly/parts/history/project/reset/export with errors[]. Screenshots reviewed. Source79fad2 sourceQA38122638149 passed with one desktop Retina startup retry. Physical iOS/Safari/GPU/FPS/long video and original Part Gallery/slot replacement limits remain.

Active owner Codex Cloud on feat/launch-cosmos-20261011 fromb16c018; published claim5efeabb8. User requested cosmic restyle of existing three-path selector and floating dust (IMG_9261). Source implementation complete: native layout/styles plus lazy original raster portal/dust161KB, CSS-only drift with hub/document/reduced-motion lifecycle, native path/swipe/Enter/language/guide/Stepper retained. Build/syntax/diff passed. PR354 sourcecfe46bf build passed. First QA found existing noninteractive h1 fixture click and real320px header overflow; corrected click target and wrapped native header actions, retained rotating text/lavender accent. Second QA confirms320px header bounds fixed and empty-space/swipe works; fixture numeric grayscale tolerance/native minimum120px swipe step refined. Focused full rerun + visual comparison pending; not released. Do not duplicate work. Next inspect latest branch CI/screenshots, fix real defects, mark PR ready/merge, wait generated Pages and live UI + Rocket regression, record final release/owner none.

# Latest handoff — 2026-10-11 14:47 Asia/Bangkok — Codex Cloud

Owner Codex Cloud active on fix/rocket-complete-20261011, PR #353; source fd2fd5 build38122263589 passed. Retina physical target viewport fix and contextual native Tune Rocket assembly/parts implemented; original GLBs unchanged. Source QA38122261479 mobile DPR3 passed including synchronous actual renderer1.25/2 identical pixels/viewport, all parts, controls/history/project/reset/export and errors[]. Desktop DPR1 failed in unrelated animated guide/back navigation before Rocket assertions; fixture checkpoint uses real Enter to the default native Studio path directly. Desktop Retina DPR2 subsequently passed with actual renderer1.25/2 identical pixels and errors[]. No release yet: full rerun/merge/generated Pages/live QA pending. Do not duplicate PR353. Physical iOS/Safari/GPU performance and original Part Gallery/slot replacement outside coverage. See work log.

# Latest handoff — 2026-10-11 12:01 Asia/Bangkok — Codex Cloud

**Released; owner none.** PR #351 fixed native Rocket Hand rotation, direct Empty Canvas Add Rocket/เพิ่มจรวด and centered visible projection in Select. Merge `751aca57ea871b8e7718648789fe533002daf4f1`; generated `4bfcb8dea6f335bab86d18e92606c94b1946e286`; live `app.c74a63f35b.js`. Source build/CI/Pages and hosted/deployed desktop1440x900/mobile390x844 UI passed. Live QA38113153497 validates actual mouse/touch, one native history action, Undo/Redo, centered pixels all three models, EN/Thai direct menu, locked/hidden availability, existing controls/reset/project/instances and native PNG export; errors[] both. Screenshots reviewed.

No remaining work for these three requests; do not reimplement. Product branch `fix/rocket-hand-empty-20261011` merged. Release record on `docs/rocket-hand-release-20261011`. Physical iOS/Safari, hardware FPS/long video untested; original Rocket Part Gallery/slot-swap outside adapter. New work must read current remote history/open PRs and claim ownership under AGENTS.md. Older pending statuses below are superseded.

# Latest handoff — Rocket interaction follow-up (2026-10-11)

Codex Cloud owns `fix/rocket-hand-empty-20261011` from `4cdab15`. Native Hand support, direct Empty Canvas Rocket menu and centered visible projection implemented; source checks passed, PR #351 build passed; hosted QA reached successful real mouse/touch rotation and centering, then failed stale transient-ID fixture lookup after Undo. Fixture repaired; full rerun/merge/live QA pending. See newest work-log entry. Do not duplicate or treat this follow-up as released. Earlier PRs #348–350 are already released.

# AI Handoff Guide

## Latest handoff — 2026-10-11 04:44 Asia/Bangkok — Codex Cloud — Rocket RELEASED / ownership released

- PR #348 integration and #349 reset fix merged/deployed. #349 merge `16291136`; generated `ba8fa081`; verified live bundle `app.8c870a5f37.js`. Build38088396236/Pages38088409338 succeeded.
- Final deployed QA38088538639 PASS desktop1440x900/mobile390x844 with stage rendering running: real models152/230/59 meshes, controls/parts/variants/history/project/assembled transforms, exact reset pixels + vehicle identity, PNG exports at both sizes, errors[] under strict HTTP/request/page/console checks. Deployed screenshots reviewed. Artifacts in run; no arbitrary network suppression.
- PR #350 contains QA-trigger repair and this release record only; merge this documentation/QA checkpoint per repo rules, then no queued Rocket work. Owner released; do not duplicate integration or reset fix. Automatic listener now targets main generated builds and waits for exact Pages bundle; live branch-push path verified, future listener awaits next source build.
- Limits: physical Safari/iOS/device GPU/FPS and long MP4 untested; original Rocket slot-swap/Part Gallery outside adapter. Existing unrelated Planet2 caveats in older logs remain separate. No PC files/server/screenshots required.

## Latest handoff — 2026-10-11 04:41 Asia/Bangkok — Codex Cloud — Deployed follow-up QA

- PR #349 merged `16291136`; generated `ba8fa081`, public `app.8c870a5f37.js`. Build38088396236/Pages38088409338 succeeded. Branch desktop/mobile QA38088035962 passed; final live QA pending.
- Continuing on test/rocket-live-20261011 for QA workflow trigger repair: dynamic Pages workflow did not trigger workflow_run. Use successful main Build generated site plus exact bundle readiness wait. Dedicated branch push runs live desktop/mobile export/reset/errors checks. No product changes. Owner Codex Cloud active until live pass/history release.

## Latest handoff — 2026-10-11 04:37 Asia/Bangkok — Codex Cloud — Branch QA PASS

- PR #349 head `f8f8900a`; buildCI38088038420 and GitHub-hosted QA38088035962 passed. Full desktop1440x900/mobile390x844 controls/reset/project/history/instance matrices/PNG exports; errors[] including strict resource checks. Mobile screenshots reviewed.
- Ready for merge after current docs-only head CI. Then await generated main/Pages and automatic live QA. Not released yet. Owner Codex Cloud active. Physical Safari/GPU/FPS/long video and original slot-swap/Part Gallery remain untested/outside adapter.

## Latest handoff — 2026-10-11 04:32 Asia/Bangkok — Codex Cloud

- Owner Codex Cloud resumed PR #349; claim `72967629`. Build/syntax/hash checks passed; cloud-local browser launch blocked by socket permissions. GitHub-hosted desktop/mobile QA workflow added, followed by live QA after Pages deployment. Resource diagnostics now assert non-favicon HTTP/request failures.
- Still pending: remote QA, merge #349, generated main/Pages and live controls/reset/export/errors. Do not duplicate this task or claim release yet. Original physical-device/long-video and slot-swap/Part Gallery limitations apply.

## Latest handoff — 2026-10-11 04:19 Asia/Bangkok — Codex — Reset identity follow-up

- PR #348 merged (`0e4efc5d`), generated `98863874`, bundle `app.ad3961f684.js`; CI38086978383/Pages38086993049 succeeded. Live baseline desktop/mobile tests are running.
- Additional lifecycle review found that the shared Rocket Kit default `model:f9` would change vehicle identity on Design Reset. Follow-up on the same published task branch adds optional native `resetDefaults(item)` and preserves the selected Rocket model while resetting appearance. Fixture now resets each of the three vehicles and verifies exact default pixels and identity after project restore.
- This follow-up is pending build/local/live QA and its own PR. Do not report the overall task complete until it is merged/deployed/verified. Owner remains Codex. Other limits below remain unchanged.
- Update04:23: PR #349 source `b2c836e`, CI38087309118 passed. Latest extended local mobile reset fixture passed completely. Earlier network-console failures and URL-specific optional favicon handling are documented in the newest work-log entry. Desktop repeat/merge/final deployed checks still pending.

## Latest handoff — 2026-10-11 04:13 Asia/Bangkok — Codex — Rocket QA passed; deployment pending

- PR: https://github.com/icelolan-ai/planet2/pull/348, branch `feat/studio-rockets-20261011`. Source checkpoint `b8bf0d4` plus final QA fixes in the next commit. This section supersedes the validation-pending note below; NOT yet a production release.
- Extended local full-stage Chrome/Playwright tests passed desktop1440x900 and mobile390x844: all three real models, actual exploded/yaw/zoom/global+part colour/finish pixels, hide/unhide parts, material variants, snapshot restore, delete/Undo/Redo, exact assembled instance arrays, no iframe/overflow/application errors. Native desktop composition PNG passed. Mobile was retested after moving Rocket Design into the native scrollable bottom sheet; screenshot reviewed and artwork stays visible above it.
- QA pixel helper now explicitly waits for native model/variant readiness rather than reading before the queued redraw. Capture readiness also flushes pending parameter edits before waiting for variants. Instance buffers of removed clones are disposed; original asset buffers remain shared/cached. Source provenance and architecture updated. PR CI for `b8bf0d4` passed; final commit CI and live desktop/mobile checks remain.
- Next: push final changes, wait for CI, merge PR per repository release instructions, wait for generated/Pages build, run the same fixture on deployed desktop/mobile, append release evidence and release ownership. Physical devices/Safari/FPS/long MP4 and separate Rocket slot-swap/Part Gallery remain outside tested scope.

## Latest handoff — 2026-10-11 04:04 Asia/Bangkok — Codex — Rocket integration under validation

- Branch `feat/studio-rockets-20261011`, base `5199dabc79ec676ed3ee2e4276a9af0f26209cd5`. Rocket source `f0fe3e6321c5713f745d26d4497f2d386376f9a5`. No overlapping Rocket branch/open PR or current owner found before claim; claim published as `8aad43c`.
- Add Planet > Rocket offers Falcon 9, Falcon Heavy and Saturn V using original unchanged GLBs/manifest (SHA-256 compared). Native `kit:rocket` layers share stage renderer, selection/resize/rotation, Layers, Undo/Redo, project and image/video compositor. No iframe, extra WebGL renderer, independent clock or storage.
- `src/effects/rocket-model.js` retains original cumulative and instanced-part explosion logic. `studio-rockets.js` restores the CAD frame before explosion, then centers/rotates for rendering. Custom global and per-part paint, finish, original textures, hide parts and available material variants; native Design Reset disposes model clones/targets. Native export awaits async model/variant readiness. Parsed originals cached with a maximum of three catalogue GLBs.
- Source changes: template, explicit build order/hashed asset manifest, two effect modules, `src/assets-src/rockets/**`; fixture `docs/qa/studio-rockets-ui.cjs`. Generated output remains local and must not be committed; CI builds it.
- Tests already passed: source build/syntax/diff; all three real models and rendered pixels, explode/yaw/zoom/custom paint, snapshot restore, remove/Undo/Redo, assembled instanced transforms, responsive bounds/no iframe/no app errors at desktop 1440x900/mobile 390x844 (Chrome software GL, emulation). Desktop native composition PNG 1440x900 passed. Early tests paused only the unrelated stage render; subsequent full desktop/mobile passes left it running. Latest added per-part/variant/finish controls are being retested; do not treat this checkpoint as released.
- Deployed reference pages inspected in Chromium and HTTP 200; source assets traced to Rocket. Current Planet 2 production has no Rocket category until this PR is merged and CI/Pages completes.
- Remaining: final extended desktop/mobile tests, CI/merge, deployed desktop/mobile verification and release log. Not tested: physical iOS/Safari, device GPU/FPS, long MP4 recordings. Rocket's separate slot-swap/Part Gallery workflow is outside this Studio layer adapter; no placeholder controls for it.

## Latest handoff — 2026-10-08 21:16 Asia/Bangkok — Claude

Read this first; it supersedes the Codex section below where they differ. Rules: `../AGENTS.md`, `AI-WORK-LOG.md`.

- **Animated Background (Claude, branch `feat/animated-background-20261008`)**: Liquid Ether / Light Pillar are a real `bg:true` background layer (full frame, bottom of stack, not selectable/draggable/zoomable from the canvas, exported full frame, Background list with Customize/On-Off/Remove, grouped Customize, legacy projects migrated). Details, source comparison and tests: see the work-log entry of the same time. Status: RELEASED — PR #327 merged, live bundle `app.a11a652b97.js`, desktop/mobile live fixture passed (emulation).
- **Line Sidebar (PR #325)**: RELEASED — merged, live bundle `app.01858defcf.js`, local + live fixtures passed (emulation). Fixtures: `docs/qa/line-sidebar-ui.cjs`, `docs/qa/line-sidebar-live-ui.cjs`.
- Background visibility/fidelity fix (Customize sheet no longer covers the artwork; source AutoDriver port; Pillar blend/quality): see work log 23:50 entry; RELEASED (PR #330, live `app.eb570ecfc6.js`).
- UI overlap guard, background smoothness and merged "Mood & poster presets" menu: see work log newest entry RELEASED (PR #332, live `app.8697e2ab5d.js`).
- Threads Kit: RELEASED (PR #334, live `app.e44c6cd750.js`). Aero Shards: implemented on `feat/kit-aero-shards-20261008` (GLSL port, no pixel comparison with the WebGPU original; see work log), RELEASED (PR #336, live `app.2d3857df33.js`).
- Studio now opens on an EMPTY canvas (planet hidden, nothing selected, "Crimson void" background, empty-state card to add Cerebra/worlds); PR pending until recorded as released. Hub page restyled to match.
- Planet lifecycle (RELEASED, PR #340, live `app.19074dce3e.js`): planets can be deleted from Layers and added from menus with factory defaults; `CerebraStudioPlanets.register(...)` is the hook for future 3D-file sources.
- Generated `index.html`/`assets/` are produced by CI (`build-generated.yml`); do not commit local builds.

---

## Previous handoff — 2026-10-08 — Codex to Claude

Read this section first. It supersedes older pending/release statements below. User requested a persistent record after every completed task/fix and safe AI switching. Follow `../AGENTS.md` and `AI-WORK-LOG.md`.

### Released

PR #323 is merged and deployed: https://github.com/icelolan-ai/planet2/pull/323. Liquid Ether/Light Pillar are Image > Animated background presets, Kit has four categories, Design controls are grouped and Motion is responsive. Final verified generated main: `4d553369aadda382d5e934896b7505df39c69311` / `app.fc1b59c068.js`. Local and deployed desktop/mobile checks passed; physical Safari/FPS untested.

### Unfinished checkpoint — resume instead of reimplementing

Published checkpoint https://github.com/icelolan-ai/planet2/pull/325, commit `650012ac6660bac396cb06de025d43f61f7f86f4`. Codex ownership released at 2026-10-08 20:14 Asia/Bangkok; awaiting Claude claim. Shared rules/history merged in PR #324.

Branch `feat/native-line-sidebar-20261008` contains Line Sidebar for guide, Studio headings and web rail, wrapper-safe localization/catalogue, toolbar caption wrapping and a native Glide scroll command fix. Base is the generated release above. This is NOT merged/deployed/completed. See `AI-WORK-LOG.md` for files, upstream blob references and actual QA status.

The desktop UI fixture previously failed at rail mouse/keyboard section navigation: browser smooth scrolling raced native Glide idle snap. The final `Glide.to` change has passed build/syntax/diff only; UI retest remains. Guide/Studio checks reached before this failure must not be presented as a full four-viewport pass.

### Claude takeover

1. Fetch remote branches, inspect the checkpoint PR/diff and current work log. Claim this task in the log before editing; Codex will stop product edits after publishing this handoff.
2. Resume `feat/native-line-sidebar-20261008`, preserving its four source files. Do not start a duplicate implementation or merge the checkpoint before QA. Rebase/merge current main carefully if necessary; do not force-push another AI's work.
3. Build `python3 src/build_web.py`. Run `docs/qa/line-sidebar-ui.cjs` against a local HTTP server (requires externally installed Playwright/Chromium; see script configuration). It covers 1440x900, 390x844, 820x1180 and 844x390.
4. Verify section rail mouse and focused Enter reach sections 1/2; check normal wheel, touch, reduced-motion fallback, resize, hidden/reopen, guide/Studio EN/TH/folding and no overflow. Review screenshots. The fixture freezes 3D after initial entry; also test normal rendering without that fixture override.
5. Complete CI, merge and final generated Pages desktop/mobile checks before claiming release. Record commit, PR, deployed hash and tests in BOTH history and handoff when done.
6. Additional new Kit objects, including Threads/Aero Shards, remain pending and unimplemented here. Implement separate source-faithful parts through existing controllers/rendering, never new renderers/RAF or unreviewed approximate prototypes.


## 2026-10-08 — menu effects move to Studio

- Supersedes page ownership below: launch/guide have no Crystal/Backdrop canvas, Customize or effect clock. Rotating Text remains. `studio-scene-effects.js` registers original Crystal Ball and Liquid Ether in native KIT; explicit build order precedes the registry. Existing Light Pillar gains Design > Fit as background, as do both new tools. Ether defaults to the back; restored layer order is preserved.
- Source renderer/shaders/solver remain unchanged apart from transport/ownership. Weak offscreen per-item buffers prevent source canvas clears from erasing other exported layers; native p/Motion/opacity/history/layers/project/capture remain owners. Delete/Undo restore/Design reset dispose resources. Crystal's eight presets apply before native commit, then rebuild control values. Native EN/Thai labels; page interaction/intro/takeover timing omitted to protect selection/drawing.
- Ether's seeded native-clock driver warms six steps initially; physics edits reseed, palette edits preserve flow. Freeze static/capture, at most one moving async read. Capture reuses/resamples the current field instead of resetting on export size. Project preserves params/seed, not exact fluid phase. Ether960px desktop/672px coarse; Crystal preview selected1536/other768/still4096/8MP. No new renderer/RAF/dependency. Physical Safari/hardware FPS/long video untested.
- Complete local and final generated Pages desktop/touch controls, native history/reset/project, layer ordering/hide/lock/delete and mixed export checks before release. Line Sidebar remains a separate pending Part.

## 2026-10-08 — pre-Studio Stepper

- `studio-stepper.js` adapts the current upstream Stepper interaction/CSS inside the existing `.cl-page` dialog. Four real guidance steps: starting subject, Text/Shapes/Kit Design, Layers/Motion/Undo, and editable project versus image/video export. Source 32px inactive/active-dot/complete-check indicators, connectors and directional content plus dynamic height transitions; pink brand palette, 44px click targets, 0.4s existing GSAP easing rather than Motion spring and native typography are deliberate adaptations.
- `studio-launch.js` defers a fresh Studio launch through `CerebraStudioStepper.open(launch)` only when available. Never gate on world models or page art. Completion/Skip marks the tutorial seen for this session; subsequent entry is immediate. Back/Escape restores hub or guide, focus and scroll. How to use > Start here has replay; replay from active Studio returns to that native session. No persisted preference, project/history/Kit/Lab writes, new renderer/RAF or dependency. The independent Library Spotlight is unchanged.
- Keep `language.current` and the runtime's lexical `gsap`, not nonexistent `language.lang`/`window.gsap`. Observe only the current slide for size changes; cancel obsolete slide/height tweens on rapid navigation and language change. Existing native modal owns keyboard isolation and route locking. Short screens scroll instead of clipping actions. Complete local and deployed desktop/touch checks before calling this part released; physical Safari/FPS remain untested.
- Interaction QA also found the existing Studio isolation CSS hid the native Help dialog and Studio entry marked that dialog explicitly inert. `template.html` now excludes `.cl-page` from that isolation rule; `showGuide` clears the dialog's inert state before opening it. Closed dialogs retain native hiding, and Help/replay remains usable without leaving Studio.
- Local 1440x900 desktop and 390x844 touch interaction checks cover step navigation, EN/Thai, cancellation, skipped/completed entry with GLBs held, subsequent immediate entry, guide replay, intermediate directional frames and rapid navigation. 320x640 and 844x390 remain scrollable with reachable Enter and no horizontal overflow. Preserve the narrow header wrap and ignore stale queued close events after the dialog reopens. No application errors; software Chromium reports existing ReadPixels/KHR parallel-compile driver warnings, not tutorial failures. Generated Pages and live repeat are still required before release.

## 2026-10-08 — source Crystalized Ball page correction

- `crystalized-ball.js` retains upstream blob `2f6c0db8ff1bb16a46e37ec0b7e59234e0fad6a1`: palette, seeded dust, electric field, points, MRT stirring and composite shaders. A small Three bridge replaces React/OGL; reuse the stage renderer/page clock with no new dependency, renderer, RAF or authored Studio state. Source cursor wake/rim heat/click and touch kick are retained.
- Paths and How to use: Crystal Ball Customize has eight presets, colour/size, strands/crackle/flares/glow/sparks, particles 0–40000, fill/motion/shape/depth/twinkle/sway, rim/dust speed, interaction/strength, intro and pause. Shared session-only settings, bilingual numeric labels, two desktop columns/one narrow column and independent Reset. Studio Full Reset restores page settings through its existing hidden backdrop reset dispatch.
- Crystals use the existing page clock at up to 30fps; preserve 15fps legacy/Pillar backdrop and 30fps Ether. Output max 1024px longest side/DPR2. One async moving read per state; the native clock presents completed frames. Reduced motion is static/manual and Studio/hidden pages stop the clock. Restore renderer target/viewport/scissor/test/autoClear/clear colour-alpha. Use target.viewport rather than renderer.setViewport with physical target dimensions (which reapplies stage DPR). Dispose superseded particle data/targets immediately; Reset/pagehide dispose resources and reject stale reads.
- Reference ledger: earlier Canvas2D imitation replaced by original shaders and seeded particles. Intentional page deviations: Intro defaults off for immediate artwork, native opacity/placement, bounded cadence/resolution and dark theme only. This is page art, not yet a Studio Kit/planet halo. Independent original WebGL2 field+dust+composite at 128x128/default static gives max premultiplied byte difference 0. Desktop 1440x900/touch 390x844: all static appearance fields change pixels, real pointer/touch stir, preset/reset/localization/menu bounds, reduced-motion stop, actual Studio entry/clock pause and Full Reset hook pass; moving reads sampled 0 sync/3 async/max 1 pending. No page/console errors. Final generated Pages/live repeat required. Physical Safari/hardware FPS untested.

## 2026-10-08 — actual Liquid Ether menu backdrop

- `liquid-ether.js` adapts the upstream LiquidEther.jsx solver shaders and pass sequence: BFECC advection, pointer force, optional viscosity, divergence, Poisson and pressure, then velocity-to-palette output. Use the existing stage renderer and page clock, with no new renderer/RAF. Source default Demo viscosity is enabled. This is not Water Lab and never writes Studio state/project history.
- Backdrop > Liquid Ether now selects the actual fluid. Keep the previous sine texture separately named Colour flow. Source Customize controls: three colours, mouse force, cursor size, resolution, viscosity coefficient/iterations, pressure iterations, bounce, BFECC, timestep, auto animation/speed/intensity and takeover/resume/ramp timings. Light mode/background colour and native opacity are available. Show numeric slider values, contextual viscosity/background controls, EN/Thai and a bounded two-column desktop/one-column narrow flyout.
- Page output is capped to 960px desktop / 672px coarse-pointer on its longest side, with simulation resolution 0.2–0.5 of that output. Scale the force radius with the output scale to preserve its CSS footprint. Source Float targets on desktop and HalfFloat on iOS; palette, equations and source boundary lines retained. Native page cadence is 30fps for Ether, 15fps for older art; viewport-bounded resolution/cadence and subdued opacity are intentional differences from the demo.
- Moving transport is asynchronous, one pending read per page state. Present only through the existing page clock; unpremultiply the transparent GPU output for Canvas2D. Reduced motion stops autonomous evolution and permits manual/configuration updates synchronously, invalidating any stale pending frame. Off/style switch/Reset dispose Ether resources; hidden menu/guide/Studio pauses the page owner. Restore target, viewport, scissor/test, autoClear and clear colour/alpha after every pass batch. Lifecycle disposal is idempotent and a disposed state recreates safely on return.
- Independent upstream solver + colour pass at equal 160x100 and identical eight pointer steps: max byte difference 0 for viscosity+BFECC and inviscid/non-BFECC/bounce cases. Local 1440x900 and 390x844 pointer/touch, literal fluid pixels, viewport panel bounds, real Customize, Off/disposal/reset, reduced-motion stop and actual Studio entry pass. Moving mobile reads: zero synchronous and nine asynchronous samples. World assets held / telemetry stubbed in focused Chromium QA; physical device FPS and iOS Safari untested. Complete final rendered repeat and generated Pages deployment checks before reporting release. Crystalized Ball remains the next Part.

## 2026-10-08 — round Laser pen tips and pen-specific Customize

- Supersedes the tapered per-triangle ribbon tip in the earlier Laser pen entry. Extend the source ribbon beyond both native path endpoints, then mask it with the original smooth path using round caps/joins and an adjustable shadow halo. Remove segment alpha steps and avoid the source T flare. A single-point stroke is a radial dot, not a shader rectangle. Keep native eraser, alpha lock, masks, history and export ownership; preview and export use the same draw function.
- Draw > Pen effect settings opens the Laser section directly. Pen colour, thickness, opacity, glow spread, flow strength, wisp density/intensity, fog intensity/scale, decay, beam fade, animation/wisp/fog speed and animation toggle are available. Omit Kit positioning and T-geometry controls. Use the native shared source shader; master speed scales its clock without saturating the independent source speeds. Two desktop columns and one narrow-screen column fit the native bounded scrollable flyout.
- Opening settings on a Laser Drawing loads that Drawing's saved parameters. Edit current drawing applies slider gestures to native Pen records with coalesced Undo; turn it off to configure new strokes. Apply effect remains explicit for converting a Drawing. Preserve Line records. Missing fields in older projects fall back to defaults. Drawing and object resets include every new field. Glow-aware native padding prevents a wide halo from being clipped.
- Focused desktop 1440x900 and touch 390x844 Chromium checks: real pointer drawing, settings bounds, editing/Undo/Redo, eraser, project download/import, same-size export, both round tips and circular taps, glow extent, plain Pen and symmetry, frozen first frame and independent source control changes. Build, syntax and source diff checked. Recheck the deployed generated build before reporting done. Physical iOS Safari and hardware FPS remain untested.

## 2026-10-08 — native Laser Flow pen and enlarged Kit raster quality

- `laser-pen.js` adapts the existing upstream Laser Flow shader into a tapered ribbon following native smoothed Pen paths. Sample the continuous beam above its T-shaped flare; this is a freehand adaptation, not the full T-shaped Kit geometry. Share the existing renderer, native line clock, stroke records, layers, symmetry, eraser, Undo, project and canvas export. No extra RAF, renderer or dependency. Existing Plain Pen/Line/Branch behavior remains available.
- Draw > Pen effect > Laser Flow selects the effect; Pen effect settings opens the bounded native Pencil flyout. Existing colour/thickness/opacity plus flow speed, wisp density/intensity, fog and animation toggle are editable. Apply effect to selected drawing converts native Pen records without replacing Line records. Drawing defaults and object Design reset include Laser settings. EN/TH labels use the existing language owner.
- Reuse a maximum twelve source textures (256x1024), cached path geometry and a per-destination scratch raster bounded to 2 MP preview / 8 MP export and 4096px sides. Warp on the native moving-stroke canvas; native save and export retain effect metadata. Reduced-motion uses a deterministic frozen source frame, including export. The moving source shares asynchronous GPU transport; masks/alpha-lock apply to the native overlay.
- Enlarged generic Kit canvas uses up to DPR2 for the selected object with a 4 MP moving budget, 1.5 MP for other moving objects, lite 0.5 MP, and 8 MP still/export. Remove the minimum density floor that exceeded budgets for huge objects. Laser Flow and Meta Balls shader targets support selected moving 2048px / other moving 1024px / still 4096px, with 4/8 MP caps. Light Pillar preserves quality steps and raises selected Studio targets to 768/1536/2048px, still 4096px. Selection changes rerasterize selected and previous Kit. Extreme zoom is explicitly bounded.
- Focused local Chromium checks: actual mouse/touch Pen drawing, visible shader pixels, eraser split/Undo, Undo/Redo, exact same-size layer export, real project download/FileReader import, appearance changes and stopped frame, drawing/object resets, mirrored native records and Plain Pen regression. Large static shader targets reach 2700x2160 on desktop, bounded to 4096px and 8 MP; moving GPU preview uses async reads. Repeat complete settings-panel, desktop/touch and deployed checks before reporting release. Physical GPU performance and iOS Safari remain untested.

## 2026-10-08 — distance-driven menus after user still reproduced snapping

- Supersedes the release/wheel settlement behavior in PR314 below. Gateway drag and wheel now retain the exact bounded progress reached, including after idle; successive gestures continue from that point. Remove the 60px swipe / 35px wheel shortcuts and idle endpoint tween for the balanced gateway. Explicit card selection and keyboard arrows still animate to an endpoint through the existing GSAP owner. Native selection/aria and Enter follow the larger card; dragging blocks launch, click suppression remains, cancel restores the pre-gesture position. Resize preserves progress and usable Enter.
- Studio / How to use / Explore rows follow the same retained-position rule. Remove the 45px one-row jump and wheel-idle rounding tween. Commit the nearest native path without changing its interpolated visual dimensions. Cancel restores its starting position. Hub touch-action permits pinch zoom but prevents browser vertical panning from cancelling the custom pointer gesture; guide retains normal vertical scrolling.
- Source: `src/template.html` and `src/effects/studio-launch.js`. No new renderer, animation loop, dependencies, project schema or persisted state. The focused Chromium fixture now asserts release positions remain identical after 850ms, a 90px swipe does not advance an entire section, a second swipe continues, separate wheel bursts accumulate, bounds/reversal/cancel/resize and actual Enter/Guide/Studio/Back work. Build/syntax/diff pass; complete desktop/touch local and deployed checks before reporting release. Physical iOS Safari remains a user-device check.

## 2026-10-08 — continuous gateway and paths gestures

- The gateway previously swapped `minmax(0,1fr)` and pixel rows and changed selected content only on pointer release: grid interpolation was discrete and copy/buttons appeared abruptly. `WorldAtelier.paintGateway` now drives explicit pixel rows, font size, optical scale, grayscale, detail height and opacity from one bounded progress value. Touch/mouse drag follows position immediately; the existing GSAP runtime settles selection over 0.7s. Cancel restores the prior route. Wheel movement updates progress, then settles after the burst; a normal notch still advances to the next route. Keyboard/tap selection uses the same interpolation. No extra renderer, RAF or project state.
- Enter stays disabled for partially expanded cards and the native gateway retains keyboard focus if the focused Enter becomes disabled. Launch is blocked while dragging/settling, preventing accidental route activation. Returning from paths maps the legacy none state to Create in the balanced selector. Resize recomputes pixel rows; reduced-motion settles without autoplay. Existing world asset routing and actual Enter-only launch remain intact.
- `studio-launch.js` also interpolates Studio / How to use / Explore path row height, padding, title size and description while dragging, then settles over 0.65s. Bound selection at list ends rather than wrapping abruptly. Reuse native selection/guide/Studio handlers; commit aria selection only at settlement. Ignore Back/language/background controls for gestures.
- Local Playwright Chromium (Browser plugin unavailable): desktop 1440x900 and touch 390x844, real CDP touch moves while the finger is held. Five intermediate gateway samples grow the lower card monotonically and enlarge its title while the prior route remains selected. Cancel, wheel/eased snap, intermediate keyboard frames, empty-area no-launch, growing How to use row, Guide/Studio/Exit/Back, reduced motion and Enter bounds at tablet 820x1180, landscape 844x390 and narrow 320x640 pass. No relevant page/console errors. World GLBs held during focused menu/Studio tests; this is not a physical-device FPS benchmark. Repeat live desktop/touch after Pages deployment; physical iOS Safari remains untested.

## 2026-10-08 — actual Light Pillar Studio Kit

- Kit → Light Pillar now uses the same full upstream ray-march shader as the page backdrop. Source Customize controls: top/bottom colours, intensity, rotation speed, glow, pillar width/height, noise, pillar angle, low/medium/high quality and light mode. Layer blend uses native Layers → Blend mode; default screen reproduces the upstream light contribution. Studio pointer interaction is intentionally disabled so moving/selecting artwork does not alter saved renders.
- Shared stage renderer and native Kit loop/clock/history/project/capture paths. No new context or animation owner. Moving reads are asynchronous with at most one pending frame per destination context; completed frames are painted by the native loop. Source quality changes ray count/precision; raster bounds are 512/768/1024px for moving low/medium/high, 2048px for still/export. Page raster bounds and timing remain unchanged.
- Native opacity, spin, Motion flow/pulse, timing, Reset Design & Motion, wider responsive Design panel and edge toolbar all apply to the new tool. Persist only Kit parameters and native item state. Independent upstream comparison at equal size returned max byte difference 0 for all three qualities, dark/light. Desktop 1440x900 and touch 390x844: all exposed appearance sliders/colours, Reset/Undo/Redo, zero speed, asynchronous movement, layer hide/show and real project export/import passed locally; same-size export comparison allows one byte of Canvas2D rounding. Full poster and MP4 capture passed. Page controls, fullscreen, guide/Studio/Exit/planet routes and Enter with world assets held passed regression checks. No page/console errors in focused fixtures. Repeat live desktop/touch after Pages deployment before reporting release; physical hardware performance and iOS Safari remain untested.

## 2026-10-08 — edge toolbar, wider Kit Design, reset and Lab layers

- Selection quick tools are pinned at the lower-left edge above the dock, rather than following an object's bounds. Hide behind open editing panels. Kit/text/shape flyouts fall back to the Edit menu anchor if their context-bar button is hidden or outside the viewport. VisualViewport, rails and dock still constrain the panel.
- Every Kit Design uses a 600px maximum panel and two responsive columns for parameter cards and Motion. Titles, headings, nested sections and multiline text span the panel; below 468px available width, cards become one readable column. Object scale does not move the panel out of the viewport.
- Kit Reset Design & Motion restores the complete definition defaults, opacity/fill/blend/seed and shared rotation/motion/timing. Preserve object placement and layer membership. Native snapshot Undo/Redo works. Shape/text Design have reset buttons; main Reset offers a reversible all-object Design/Kit reset. Reset everything retains its existing confirmation/destructive scope, now also closes stale panels and resets drawing preferences and page backdrop controls.
- Water Lab and Particle Flow own native FX layer rows. Enable creates one row, disable/delete removes it, and eye/group visibility and layer opacity reach the shared-renderer meshes. Restoring Lab state before native composition restore preserves row opacity/group/hide values. Lab back/front control updates the native planet-relative stack; layer restacking across the planet changes the render side. Existing fluid checkpoints and project state remain unchanged.
- Meta Balls/Laser cached intermediate images are isolated per destination Canvas2D context, so export/thumbnail dimensions cannot overwrite the on-screen cache. Async completed frames are painted by the existing Kit loop. Static-frame QA allows a maximum one-byte Canvas2D premultiplication rounding difference; independent upstream shader and same-size export comparisons remain exact.
- Local Chromium QA: desktop 1440x900 / 1920x1080, touch 390x844, tablet 820x1180, landscape 844x390 and narrow 320x640. Large-object panel bounds and responsive columns, edge toolbar, per-Kit and all-object Reset/Undo/Redo, Lab layer enable/hide/opacity/delete/Undo/planet-relative stack, full Reset including drawing/Lab/stale menus passed. Both shader source references and same-size exports differ by zero bytes; all exposed source appearance controls, motion, project roundtrip, full poster and MP4 passed. Desktop/mobile Kit transport makes no synchronous preview reads, bounds pending reads to one, and retains explicit raster/memory limits. No page/console errors in focused fixtures (external ISS telemetry stubbed). Repeat live desktop/touch after Pages deployment; physical hardware performance and iOS Safari remain untested.

## 2026-10-08 — Kit preview stalls / zoom resolution / collapsed group headers

- Meta Balls and Laser Flow moving previews use Three r186's `readRenderTargetPixelsAsync` (PBO/fence) through the existing renderer, at most one pending read per item. No second renderer or animation loop. Existing Kit loop presents completed cached frames under native extra-motion transforms; do not paint from promise callbacks. Reduced-motion, stopped layers and exports render synchronously. A ticket rejects stale async results after a synchronous export/stop/resize. Restore renderer target, viewport, scissor/test and autoClear before awaiting. Unsupported/failed async reads fall back to synchronous reads.
- Reuse the intermediate canvas/ImageData at unchanged dimensions for Meta Balls, Laser Flow and page Light Pillar; buffers resize only when needed. Source shader equations/parameters stay intact. Shader raster limit rises from 512px to 1024px for moving previews and 2048px for still/export. Native Kit canvases still have explicit memory budgets; extreme zoom is bounded, not unlimited resolution.
- When all Laser Flow source speeds are zero, set native shader time to zero as well: upstream lateral fog drift still reads time independently of fall speed. A cache rebuild or export must not animate an intentionally stopped frame. Default moving source/reference behavior is unchanged.
- Shared Kit loop yields after 6ms Lite / 10ms normal work and resumes round-robin; remove whole-loop `cost * 2.2` sleep which stalled light tools behind one expensive tool. Hidden layers no longer consume visible-layer pixel budget. Normal moving canvas budget is 1.5MP instead of .9MP; Lite retains .5MP. Preserve full drawing detail for selected tools; simplify unselected work only when busy / Lite. Avoid font promises for tools with no font.
- Layer rows use `grid-auto-rows:max-content` plus a 34px minimum group header (existing coarse-pointer overrides remain 48px). A constrained scroll container must scroll, never compress an overflow-hidden group header to a few pixels. Keep existing layer/tree/actions/Undo state.
- Repro/QA: old software-rendered Meta preview at 540px incurred a 914ms synchronous draw and slowed the lightweight Rings layer to two draws in the 2.5s measurement. New isolated Kit measurement made zero synchronous GPU reads, reused ImageData, bounded pending reads to one, and Rings continued 34–42 native draws. This is a software Chromium transport/scheduling check with the planet renderer paused, not a physical-GPU FPS claim. At 300% still zoom, desktop shader raster is 1620x1620 instead of 512x512; mobile is 585x585. Verify pending-read export/stop, native source pixel/export parity, project roundtrip, group collapse/hide/lock/delete/Undo, crowded narrow scroll panels, desktop and touch views before reporting release. Physical PC GPU / iOS Safari remain untested.

## 2026-10-08 — PC native pointer / viewport and page Light Pillar correction

- User screenshot shows the paths page constrained to a centred 1200px shell and a clipped backdrop. Remove the shell width cap for the hub; move the backdrop to the dialog viewport with no central mask. Guide copy retains its readable width. Restore native cursors globally by removing legacy `cursor:none` and hiding the legacy replacement; Target Cursor corners remain additive. Eraser retains a native crosshair.
- `viewport-controls.js` adds a user-gesture Full screen / Exit full screen button on paths/guide and a command in the native Studio View menu where Fullscreen API is supported. Preserve the native menuEntries object; wrap only its View function, not the catalogue object. Fullscreen changes invoke the existing resize path. EN/Thai labels and aria state track actual fullscreen state. Unsupported windows do not expose the action.
- `light-pillar.js` embeds the full upstream LightPillar ray-march shader, source quality profiles (24/40/80 samples, 1/2/4 waves), linear colour parsing and uniforms. Reuse stage WebGL renderer; restore target/viewport/scissor/test/autoClear. No extra renderer/animation owner/WebGPU. Page controls: colours, intensity, opacity, speed, glow, width/height, grain, rotation, pointer interaction, blend and quality, plus Reset. Settings are session-only, not Studio project state. Explicit build order before page-backdrops.
- Default page backdrop is now Light Pillar. Legacy sinusoidal colour flow remains separately named Colour flow, not falsely presented as a Liquid Ether fluid simulation. Actual Liquid Ether and Crystalized Ball corrections remain pending. Page scheduler pauses hidden pages/guide and reduced motion; effect raster bounded to 256/384/512px with 15fps page cadence. Initial backdrop is delayed 150ms to let navigation paint before shader compilation; does not gate entry on world assets.
- Reference ledger: the old 14 stroked gradients are replaced by the source distance-field/ray-march shader. Independent original shaders at 96x64/t=0 in all three quality profiles match native pixels with maximum byte difference 0, and custom renderer viewport/scissor state is restored. Intentional adaptations: shared renderer/raster bound, elapsed native page time instead of a new RAF, page opacity for readable menus, native pointer/touch state, default medium on fine pointer and low on coarse pointer. Theme-aware light mode is not exposed for this dark page.
- Validation: source build/syntax/diff, independent shader/state comparison, real parameter image changes, reset/styles/pointer/speed/reduced motion and language checks. Native cursor computed styles, full-width shell/backdrop, Fullscreen API entry/exit, native Studio View action, window resize, guide/Studio/Exit/planet routes tested with world GLBs held before entry. Complete desktop/mobile and live checks before reporting release; physical PC browser/GPU and iOS Safari remain untested.

## 2026-10-07 — Laser Flow source-shader fidelity correction

- Replaced `laser-flow.js`'s Canvas2D stroke approximation with the complete upstream fragment shader, source blob `977e160f9b2669beb96e179856dd1f5bb5a78c47` from `DavidHDev/react-bits/src/content/Animations/LaserFlow/LaserFlow.jsx`; studied `LaserFlowDemo.jsx` Customize and defaults. MIT + Commons Clause notice already embedded in template remains applicable.
- Native Kit Design: source colour, beam offsets/sizing, wisps, flow strength/speed, fog intensity/scale/fall speed, decay and falloff. Density restricted to useful 0.1–2 (shader clamps to 2, maps 0 to 1); intensity 0 disables wisps. Source speed controls also allow zero. English/Thai labels added. No fake glow/width sliders remain in the Design definition.
- Uses the existing stage renderer, bounded 512px offscreen target, cached native Kit composition and native Motion clock. No new renderer, RAF, storage or WebGPU. Target/viewport/scissor/test/autoClear restored in `finally`; GPU resources disposed on pagehide. Optical-alpha conversion + native Screen blend preserve the source opaque-black/screen light contribution, including fog, without an opaque black rectangle.
- `template.html` adds optional Kit `normalizeP` at native add/restore (all other definitions unchanged); legacy Laser origin/size/wisp/flow/fog/falloff keys migrate into source prop names before defaults are merged. Saved parameters, native undo/redo and project imports remain owned by CoreStudio. Legacy auxiliary keys retained, although the old approximate appearance is deliberately replaced.
- Reference ledger: old bezier, fake gradient haze and looped stroke wisps replaced by the source beam sampling, FBM fog and seeded wisp shader. Independent source shader at 320x256/t=0 versus native RGBA bridge: maximum byte difference 0; native Screen result on black versus source RGB: maximum difference 0. Meta Balls' independent shader check remains difference 0. Intentional differences: native transparent layer/Screen blend, native clock/amount and optional Pulse; no pointer-dependent tilt or one-time demo fade-in. Theme-aware light-background inversion and web-page placement remain pending, not claimed complete.
- QA route: gateway -> paths -> native Studio -> Kit -> Laser Flow / Meta Balls -> Edit/Design -> native file/capture paths. Browser plugin unavailable; installed Playwright Chromium used. Desktop 1440x900: all geometry/palette sliders, Motion stop/resume/styles, zero speeds, keyboard Undo/Redo, groups/hide/show/lock, actual .cerebra download/FileReader import, export layer parity (0), full poster and MP4 capture passed; tablet 820x1180 and short landscape 844x390 panel bounds passed. Touch/mobile 390x844 passed the same control/history/project/reference/parity checks with no page/console errors. Deployed desktop/mobile checks follow before completion. Software 3D held still only during independent parameter tests, restored for full poster/video and screenshots; not a device performance benchmark. Physical iOS Safari remains untested.

## 2026-10-07 — urgent Enter wait and Meta Balls fidelity correction

- Source branch `fix/entry-reference-fidelity-20261007`; the unshipped Part 2B worktree is preserved separately and is not admitted into this release.
- Root cause: Studio was constructed only after seven GLBs downloaded/decoded; launch paths additionally gated on `worldsReady`. Construct native Studio and AmbientDots before the gateway appears. Paths, guide and Cerebra editing no longer wait for world assets. AmbientDots must precede extensions that remove the old Tune reset pane. Native Close tolerates an absent Fab focus target before worlds finish.
- Planet routes retain their asset requirement, show progress without closing the hub and open after `cerebra:worlds-ready` if still requested. Background insertion pauses during Studio/capture; warm-up does not render over active Studio/capture. Subject options unlock when ready. Background errors emit `cerebra:worlds-error` and expose a reload message rather than an unexplained permanent wait.
- Replaced Meta Balls' 160px gradient raster with upstream shader/hash/orbit equations through the existing Three renderer and an offscreen render target. Native Kit clocks/state/history/project/composition remain in use; no extra renderer, RAF or WebGPU. Existing parameter keys retained; added animation area and idle cursor-ball radius. 50 balls, bounded 512px target, deterministic idle orbit and native Motion amount. Full MIT + Commons Clause notice embedded in template and generated page.
- Reference ledger: old gradient, evenly spaced motion and fuzzy raster edges differed from upstream; shader field/derivative edges and deterministic hashed orbits now match the source. The default transparent 256px frame was compared pixel-by-pixel with an independently loaded upstream fragment shader, maximum byte difference 0. Intentional differences: native layer controls, bounded target, deterministic idle cursor instead of live pointer following, optional breathe style. Other page/laser approximations remain pending and must not be called visually faithful.
- Validation: local build/syntax/diff; actual desktop 1440x900 and touch/mobile 390x844 gateway -> guide -> Studio -> File/Exit -> planets, with all world downloads held until after Studio closes. No renderer/update freezing in this entry test; no page errors after release and planet load. Independent Kit checks cover all exposed controls, Motion stop/resume, styles, Undo/Redo, group/hide/lock, real project export/import and native export-layer parity (difference 0). Software 3D is held still only for independent Kit checks, not entry/performance or full captures. Live Pages and full capture checks follow deployment. Physical iOS Safari remains untested.

Use this file before changing Cerebra.

## First read

1. `docs/ARCHITECTURE.md`
2. `CLAUDE.md`
3. The feature file(s) you are changing
4. `docs/QA-CHECKLIST.md`

## Safe workflow

1. Start from latest `main` on a new branch.
2. Change source files only; do not hand-edit generated `index.html` or `assets/`.
3. Keep one feature per change where practical.
4. Reuse existing state and controllers instead of creating parallel systems.
5. Run `python3 src/build_web.py`.
6. Inspect the diff, especially generated bundle changes.
7. Open PR, merge only after validation.
8. Verify the live GitHub Pages build on desktop and mobile/tablet emulation.

## Before editing a feature

- Surface: inspect `surface.js`, `surface-shapes.js`, `surface-tune-core.js`.
- Studio menus: inspect `studio-menu-fix.js` and relevant markup in `template.html`.
- Drawing: inspect `s7-brush.js` and Studio stroke/undo methods in `template.html`.
- S9: inspect both `s9-core.js` and `s9-ui.js`.

## Non-negotiable behavior

- Undo/redo must remain coherent.
- Reset must restore the active feature correctly.
- Save/project export must preserve user-visible state.
- Surface controls that have no effect must be hidden for that style.
- Opening a menu must close conflicting menus.
- Starting to draw must remove obstructing controls from the canvas.
- Do not begin WebGPU work without explicit approval.

## Debugging order

When a feature appears in source but not on the live site:

1. Verify source is on `main`.
2. Verify the generated app bundle contains it.
3. Verify GitHub Pages is serving the new build hash.
4. Check cache/versioned compatibility loaders.
5. Test the feature in the live UI.

Do not report a feature as complete only because its source file exists.

## Handoff note format

For each completed change leave a short note covering:

- feature changed
- files changed
- state/API touched
- UI location
- tests run
- known limitations
- follow-up work

## 2026-10-07 — launch paths, field guide, per-planet labels and Spotlight

- Added `src/effects/studio-launch.js`: Create → Enter now opens Studio / How to use / Explore planets. Explore uses the existing World Atelier; Explore solar system remains available from the original gateway. Direct Studio exit returns to paths. Touch release cannot activate a newly revealed path button. Native modal handles focus, Escape and scrolling.
- Guide uses actual toolbar SVGs, Kit thumbnails/UI definitions, Effects controls, Tune/Water/Design controls, keyboard shortcuts and the read-only `studio.menuEntries` catalogue. Nine chapters, cross-chapter search, Thai explanations, exact ranges/options and Help → How to use. Current catalogue: 817 topics, including nested Kit/Effects/menu parameters. `entry.launchPaths` and `app.openGuide()` are the entry points. Capture shortcuts pause while the guide is open.
- `reference-design.js`: Celestial system accepts `p.bodyLabels` and `p.bodyFonts` arrays; older comma-separated `p.labels` falls back without changing old saves. Separate name/font controls follow the body count and retain hidden entries when reducing it. Nine Kit fonts, including embedded Noto Sans Thai; global size, weight, colour, label distance and visibility. Font loading also waits for per-planet overrides. SIL OFL notice retained beside embedded font in `template.html`.
- Spotlight renders the saved composition into a temporary frame-aspect viewport, restores native stage/camera/state in `finally`, and caches by work state/aspect. Preview is a symmetric trapezoid; straight dialog and square close button stay outside the clipping.
- Validation: build, JS syntax and diff checks; Playwright Chromium at 390×844, 820×1180 and 1440×900; actual single-touch Enter, all three paths, returning from planets/Studio, all guide chapters/search, guide Escape preserving Studio, legacy/per-body names with Thai and comma, per-body font Undo/Redo, snapshot round-trip, 2/12 bodies, Spotlight aspect and native viewport restoration. No page errors. Repeat live desktop/mobile checks after Pages deploy.
- Visual review compared generated hub/guide concept with actual browser screenshots: corrected heading wrapping/font, Thai glyph fallback, responsive gutters/rows, icon identity, dark/pink palette and guide rail. Intentional adaptations: existing Inferno GLB supplies real planet artwork, Thai instructional text replaces concept placeholder copy, Back stays at top-right. Guide uses app-native icons and a captioned toolbar instead of raster UI mockups. No new WebGL context or paid/runtime service.
- Limits: browser QA emulates device sizes; physical iOS Safari remains a user check. Existing Library export is a JSON backup; the guide recommends `.cerebra` project files for cross-device editing and does not claim a Library import UI exists.

## 2026-10-07 — bilingual guide/menu labels and swipe choices

- `studio-guide-language.js` supplies English/Thai copy and a session-only language controller. Fresh loads default to English. EN / ไทย selectors appear in paths, guide and Studio menu bar; switching retains the current guide chapter/query and does not modify project data, artwork text, layer names or input values. Technical Kit/effect identifiers remain recognisable. No external translation API.
- `studio-launch.js` translates all nine guide chapters, generated parameter explanations, toolbar captions, primary Studio menu labels and common control headings. Search indexes English and Thai explanations. Menu command handlers and state continue to use original identifiers; `template.html` renders translated command labels only. Build order explicitly places the dictionary before launch.
- Gateway is now a fixed-height vertical selector, with Create initially selected. Swipe up selects Explore; swipe down selects Create. Paths use three selectable rows: selected large/colour, others compact/grayscale. Swipe, mouse wheel and Up/Down move selection; only Enter button/key opens the chosen path. Tapping a row selects it without opening. Gesture cancellation/click suppression prevent accidental activation; reduced-motion and short landscape layouts are supported.
- Local Playwright Chromium QA (Browser plugin/skill not listed): 390×844, 820×1180, 1440×900 and 844×390; native CDP touch gestures on both screens; every English chapter/parameter description checked for untranslated Thai; bilingual search and switches; ten Studio menus, artwork preservation, keyboard Enter, responsive Enter visibility and reload English default. No page errors. Live QA follows after deployment. Physical iOS Safari remains untested.

## 2026-10-07 — React Bits Part 2A: native Laser Flow / Meta Balls

- `laser-flow.js` and `meta-balls.js` register two Canvas2D Kit definitions; explicit build order precedes the Kit registry in `template.html`. Duplicate initialisation guards retained. New objects start with Motion on via the optional definition flag `motionOnAdd`; imported items retain their saved flag. No new renderer, scheduler or storage schema.
- Kit → Laser Flow / Meta Balls; Edit → Design selected exposes shape/palette controls, native Motion styles and common opacity/spin/timing. Speed rows use the existing Motion section and idle fold behaviour. English/Thai parameter labels added in `studio-guide-language.js`. Guide catalogue picks up the same definitions.
- See `REACTBITS-ROADMAP.md` for upstream Customize mapping and pending work. Part 2B+ tools and Part 3/4 navigation/onboarding remain pending; web-page Laser Flow integration is deferred. Canvas2D visual adaptations intentionally omit shader-only and pointer interaction controls. Meta Balls raster is bounded to 160×160, at most 12 blobs; native item pixel/frame budgets remain in effect.
- Local validation: unminified build, generated JS syntax and diff checks; every exposed geometry/palette control changes pixels; native keyboard Undo/Redo; Motion on/off, zero speed/resume and styles; English/Thai labels; group/lock; real `.cerebra` download/FileReader import preserving parameters. Native export-layer comparison returned maximum byte difference 0 for both tools. Full poster composition and native MP4 recording passed; both tools were observed in the video compositor and a nonempty MP4 blob was generated.
- Chromium QA: desktop 1440×900, touch/mobile 390×844, panel bounds at tablet 820×1180 and landscape 844×390. No page or console errors. Software-rendered 3D was held still during independent Kit/control checks, then restored for full capture and visual QA; this is not a device performance benchmark. Repeat deployed desktop/mobile checks after Pages builds. Physical iOS Safari recording remains untested.

## 2026-10-11 Asia/Bangkok — Rocket cloud takeover

User requested cloud continuation before shutting down the PC. Local ownership is released for cloud takeover. All implementation and QA source is published on feat/studio-rockets-20261011; checkpoint before this note: 8cd48d8ce3e974f9b350eb34426e2d926ec3125c. PR #348 is merged and deployed. Follow-up PR #349 remains draft; do not duplicate it. Latest local reset-preservation QA passed at desktop 1440x900 (including native PNG export) and mobile 390x844, with errors []. Remaining: inspect latest CI, review/merge #349, wait for generated main build and Pages, rerun deployed desktop/mobile QA and resolve any actual resource errors, then record release/handoff. Earlier deployed baseline QA reported resource 404s; favicon was identified separately, but all other failures must still be investigated. Physical Safari/device performance and long video export remain untested. Local generated index/assets changes are build output only and are not committed. Continue from the remote branch, read current repo instructions, and publish the cloud ownership claim before editing.

## 2026-11-30 Bangkok — Claude — Library: Send to Desk Buddy

- Feature: Library card button **Send to Desk Buddy** renders the work as a 72-frame 480×480 turn-table of the core (no poster text) and delivers it to a Desk Buddy ESP32 on the same Wi-Fi.
- Files: `src/effects/deskbuddy-send.js` (new), `src/build_web.py` (effect order). No template change.
- State/API touched: wraps `studio.libOpen`; temporarily uses `welcomeViewport`, stage style, `core.planet.userRotY/rotYT/userRotX/rotXT/zoomT`, `studio.x/y/vx/vy/gravity`, all restored in `finally`. localStorage key `cerebra-deskbuddy-host`.
- Device protocol: pop-up `http://<host>/receive` posts `{source:'deskbuddy',type:'deskbuddy-ready'}`; page posts `{type:'deskbuddy-cerebra',id,name,frames:[ArrayBuffer…]}`; device page replies `deskbuddy-progress/done/error`. Device REST: `POST /api/begin?id&n&name`, `POST /api/frame?id&i` (multipart `f`), `POST /api/end?id`.
- Follow-up: Thai label for the button via `studio-guide-language.js` if wanted; optional per-work frame count/quality.

## 2026-11-30 Bangkok — Claude — Desk Buddy send: current state

- Send to Desk Buddy captures 180 angles (2°) as 400×400 crops at (40,40) + one 480×480 background, JPEG q .8, for Desk Buddy firmware ≥ 0.4 (2 works per board). The device page opens as a small pop-up so Chrome keeps drawing the Studio while capturing (full-size pop-ups throttle the Studio to ~1 fps).
- No open Desk Buddy work on this repo after this change; firmware lives on the user's PC (Documents/Arduino/DeskBuddy).
