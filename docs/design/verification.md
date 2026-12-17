# Verification and pending checks

This record applies to OpenDriveLab. Validation claims imported from the other project do not apply. A source review, a successful command, a production screenshot, and user acceptance are different evidence levels.

## Validation record

Review date: **2026-10-20**. Starting revision: `9e2d0590`; working tree was clean before documentation edits.

| Check | Result and limits |
|---|---|
| Source review | Reviewed main styles/layouts, navigation, homepage, catalogue, research/team/event/recruit/dataset pages, shared forms/citations, representative React/static project files, metadata, and build configuration. Not a line-by-line review of every standalone project. |
| Published homepage content | Read `https://opendrivelab.com/`; confirmed the research directory, featured work, news, resource links, and footer content. |
| Published visual sample | Viewed homepage, `/publications`, `/team`, and `/P2P-T/` at the browser's existing desktop viewport. Evidence of broad composition only; some media was still loading. Not a layout acceptance run or proof deployed content equals this checkout. |
| Lint | `CI=1 npm run lint </dev/null` exited 1 at the initial ESLint configuration prompt. No lint analysis completed; no config/dependency installed. |
| Build | Not run for this documentation-only change. No current passing build is asserted. Local dev/build output is shared in `.next`. |
| Documentation checks | Local Markdown link targets and documented source paths checked; `git diff --check` passed after the rewrite. |
| Servers, deployment, form submission | None started or performed. |
| Responsive/runtime acceptance | Pending user checks. No tablet/mobile, full keyboard, reduced-motion, network-failure, or end-to-end form acceptance is claimed. |

## SoftSkill route check (2026-12-16)

The Next.js production build generated all 25 pages, including `/SoftSkill`. A temporary DNS resolution for the Google Fonts host was needed on the test machine. The repository and system DNS settings were unchanged. The existing metadata warnings on other routes remain.

Offline Edge renders at widths from 320 to 1440 px covered the white page, main experiment buttons, pressure chart, video poster and tables. All three experiment buttons stayed on one row. Three sets of server-rendered tab selections resolved all 35 image paths. The checked layouts showed no horizontal overflow.

An isolated React test in Edge at 320, 390, 768 and 1410 px verified clicks, rapid switching, arrow-key focus and selection in all three tab groups. Tests checked the selected experiment's images and success counts, six force readings, hover preview and restoration, gallery navigation, simulated dialog cancellation and focus return. Tests used local substitutes for Next.js images and links.

A local preview using production CSS verified the 30/30 shortcut, panel height transitions, image loading and video metadata. With reduced motion enabled, the tab transition duration was zero and the panel height changed immediately. Before publishing, check the live navigation, focus, overflow, touch swipes and hosted playback on desktop, tablet and phone.

The initial surface carousel added 12 camera views and nine transfer images. All 56 project images at that stage matched the local preview. At 320, 390, 768 and 1440 px, tests checked centering, both camera views, six sets of trial counts, 104 total corrections, arrow keys, enlargements, side previews, direct selection and 14 consecutive moves in each direction. The isolated tests advanced animation frames on a timer.

The cover and carousel now use a teaser and six surface videos. All seven ImageKit URLs responded successfully. Some original files used HEVC and played audio without video in the test browser. The six H.264 renditions returned by ImageKit matched the corresponding surfaces and durations. Using local copies, headless Edge at 320, 390, 768 and 1440 px verified muted teaser playback, pause and resume, all six surface videos, switching cameras and slide navigation. The offline checks do not cover live streaming on physical devices.

## SoftSkill cover check (2026-12-17)

The production build, TypeScript and route formatting checks passed. The standalone lint command stopped at the existing ESLint setup prompt. Offline Edge tests used production styles and the local teaser. At 320, 390, 768 and 1440 px, they verified playback controls, the four 16:9 crops, arrow navigation, exit and focus restoration. Tests at 320 and 1024 px also checked reduced motion with autoplay disabled. These checks used simulated viewport sizes. Real-device touch and playback on the hosted site remain unverified.

## SoftSkill hardware and bookmarks (2026-12-17)

The production build, TypeScript and formatting checks passed. Standalone lint still requires ESLint setup. Offline Edge tests at 320, 390, 768 and 1440 px checked both bend controls, straightening, cutaway and exterior views, airflow direction, camera selection and diagram zoom. Simulated pointer events checked the drag calculations with pointer capture stubbed. Bookmark tests covered the 6 × 5 grid, keyboard movement, previous and next, collection enlargement and focus return. Screenshots were reviewed for legibility and cropping. Physical touch gestures and hosted playback remain unverified.

## SoftSkill video and workflow update (2026-12-17)

The production build, TypeScript and formatting checks passed. Standalone lint stopped at the ESLint configuration prompt. The static route includes the three task videos, both human interactions and six H.264 surface clips. The local preview matched all 69 project images. The hand anatomy and pneumatic channel tabs now use the original diagrams in place of the previous simulations.

Offline Edge checks used local media, production styles, simulated viewport sizes and a test clock. At 390, 768 and 1440 px the checks covered all four teaser crops, keyboard navigation and focus return, six surface selections, play and pause, switching camera views and offscreen pausing. Seeking back and looping the last surface skipped the title at 1.55 seconds. Separate checks covered playback of the five demonstrations and pausing the previous video.

The overview from `overview.pptx` was checked at rest, partway through the sequence, after focus left, in the zoom dialog and during replay. A simulated hover applied the production rule to verify the animation and its removal. Reduced motion kept the workflow static and suppressed automatic teaser and surface playback. Actual touch and pointer interactions, live streaming and physical device layouts still need review on the hosted page.

## SoftSkill autoplay (2026-12-17)

The production build, TypeScript and formatting checks passed. Standalone lint still opens the ESLint setup prompt. Offline Edge tests at 390, 768 and 1440 px used production styles and local copies of all 13 videos. Each clip started muted when in view. The tests covered switching tasks, a loop of the grasping clip, all six carousel positions, simultaneous playback of the two interactions, offscreen pausing, resuming and preserving manual pause. A separate reduced-motion check kept autoplay off. Physical device playback and live CDN delivery remain unverified.

## SoftSkill grasping figure and media (2026-12-17)

The production build, TypeScript and formatting checks passed. Standalone lint still requires initial ESLint configuration. The rinsing URL returned HTTP 206 for a range request and HTTP 200 for the full clip. The complete H.264 download matched the 9,599,006-byte file served from the project. This check did not reproduce the reported remote playback failure.

Offline Edge tests used production styles and local media. At 390 and 1440 px the tests covered rinsing playback, seeking, switching tasks, a forced media error, automatic source fallback and retry after both sources failed. The birthday hat video played first and occupied the larger frame. Both interaction clips played together. The five chart selections, pointer preview and arrow navigation passed at 390, 768 and 1440 px. The chart uses the three color regions and both images from the overview. Hosted delivery and physical touch gestures remain unverified.

## SoftSkill training-stage interaction (2026-12-17)

Production build, TypeScript and formatting passed. Standalone lint still opens the ESLint setup prompt. Offline Edge checks at 320, 390, 768 and 1440 px mapped pointer positions over the headings, artwork, adjoining regions and five points using the rendered SVG. The checks covered selection, pointer exit, simulated taps, keyboard navigation and Escape. The five marker coordinates stayed fixed while the artwork moved. At 390 px, reduced motion retained the active colors without translating the header. Physical touch and hosted behavior remain unverified.

## SoftSkill finger detail views (2026-12-17)

Production build, TypeScript and formatting passed. Standalone lint stopped at the ESLint configuration prompt. In the offline preview, Edge checks at 1440, 768, 390 and 320 px covered all four regions, pointer exit, keyboard navigation, Escape, full-image zoom and focus return. Simulated taps at 390 and 320 px selected and dismissed details. The reduced-motion check retained the enlarged view. Before release, check the transition between the two angled sections on desktop, caption fit and overflow on tablet and phone, and the full-image control on a physical touchscreen. Hosted behavior remains unverified.

## SoftSkill manuscript, pneumatics and video exposure (2026-12-17)

Checked the task descriptions, demonstration comparison, learning stages and human interactions against the manuscript, including Tables S2–S5 and Movies S9–S10. The original-environment grasping result and the page-turning result each show 30/30. The six new environments account for a separate 180/180. The single-channel diagram uses the earlier blue supply path and orange exhaust path.

Production build, TypeScript and formatting passed. Standalone lint still opens the ESLint setup prompt. In an offline Edge preview at 320, 390, 768 and 1440 px, both 30/30 links selected the correct task. The pneumatic paths changed direction and colour, the original drawing opened and zoomed, focus returned on close, and no horizontal page overflow appeared. Reduced motion kept the diagram static. Both local human interaction clips played simultaneously at 390 and 1440 px. Physical touchscreens and hosted media remain unverified.

## SoftSkill task copy and workspace (2026-12-17)

Compared the grasping examples and handshake caption with Figure 5. Offline Edge checks at 320, 390, 768 and 1440 px covered all three task tabs, the two success bars per task and horizontal overflow. The hardware section retains the main workspace plot and force chart. The intermediate plots and the per-task demonstration and timing lines no longer render. The six-surface comparison remains available.

With a development session active, a separate source copy passed the production build using the project's cached Inter and Exo 2 font files after the font host failed to resolve. Checked the resulting SoftSkill HTML and the offline preview. TypeScript and formatting passed. Standalone lint still needs ESLint configuration. Hosted playback and physical touchscreens were not tested.

## SoftSkill control comparison and transfer videos (2026-12-17)

Checked the three Figure 3f pairs at 320, 390, 768 and 1440 px in the standalone Edge preview. Verified bar heights, label spacing, replay, hover, selection, arrow keys, Escape and reduced motion. Checked tab switching, hidden video pauses and both image viewers.

The production build passed. The generated SoftSkill HTML contains the two new ImageKit URLs and no references to the removed playback files. Edge decoded both streams and started playback at desktop and mobile widths in a separate test page. TypeScript and Prettier passed. Standalone lint stopped at the existing ESLint setup prompt. The deployed site and physical touchscreens were not tested.

## SoftSkill cover and shared grasping chart (2026-12-17)

An isolated production build with cached fonts confirmed two disabled resource buttons, a single grasping chart outside the task panels and no Replay button on the bar chart. Standalone Edge checks from 320 to 1440 px confirmed the new buttons have no action and the existing links retain their destinations. Switching tasks preserved the selected grasping data point. The grouped bars still rise on entry and support pointer and keyboard selection.

## Confirmed source gaps

These findings are actionable, but are not authorization to implement the proposals. Priorities live in [references](references.md#prioritized-improvement-candidates).

| Finding | Evidence | What would close it |
|---|---|---|
| `/datasets` is incomplete | Page renders only an introduction heading; navigation map lists `embodied` and `driving` targets that are absent | Decide whether to complete or redirect the route; align navigation, metadata, and dataset content |
| Event contents miss 2026 | `data/events.tsx` includes 2026; `/events` contents map starts at 2025 | Align year navigation with rendered years; test all jump targets |
| Subscription has silent failures | Empty non-OK/catch branches in `components/mailing.tsx` | Implement agreed error/retry/status behavior and test with mocked or authorized requests |
| Shared navigation semantics need review | Logo links nested in a button, QR div triggers, icon-only back-to-top, unfiltered Ctrl/Cmd+B handler | Semantic/focus fixes followed by keyboard and screen-reader checks |
| Hero is fragile to content/order | Explicit URL matches and positional index ordering in `landing.tsx`; fixed viewport-height wrapper | Stable selection strategy and checks with long titles/short screens |
| Shared motion fallback is incomplete | FadeIn starts opacity 0; no reduced-motion branch/no-JS fallback in shared wrapper | Agreed fallback behavior; test disabled JS and reduced-motion preferences |
| Section link geometry can shift | Icon uses `hidden group-hover:inline-block` in normal flow | Stable placement and keyboard discoverability verified at wrapped headings |
| Contents route normalization is limited | Sidebar lowercases path but does not remove trailing slash | Confirm canonical route forms and test direct/client navigation |
| Sidebar persistence is incomplete | Cookie is written, root does not initialize from it | Either implement intended persistence or remove the misleading persistence assumption |
| BiTacMan metadata is stale | Its layout description/keywords still refer to FreeTacMan | Correct project metadata and check rendered head |
| Indexing and fallback behavior need a policy | Template/deprecated/stub route sources and client not-found redirects | Decide intended publication/indexing and verify actual HTTP behavior; see [SEO](../SEO.md) |
| Automated lint is not established | Initial configuration prompt instead of analysis | Approve/setup required tooling and obtain a real lint result |

## User browser checklist

The user runs the preview. After a relevant UI implementation change, check desktop, tablet, and mobile; useful samples are 1440px, 768px, and 390px, plus the actual changed breakpoints. Include narrow 320px and short landscape when content is dense. These are test targets, not new design breakpoints.

- **Shared shell:** expanded/collapsed sidebar, mobile sheet open/close, Escape, focus return, scroll lock, brand links, back-to-top, no occluded content, and direct/trailing-slash routes.
- **Homepage:** first and later slides, dot/keyboard controls, long paper titles, full scientific figures, short-height fit, autoplay/pause expectations, and section jumps.
- **Directories:** publication author/resource wrapping, portrait grids, timeline ordering, year anchors, readable recruitment Chinese, and dataset destination decisions.
- **Projects/events:** original page styling, client navigation in/out of local CSS, video playback/posters, charts, 3D/iframe loading, schedules, footnotes, citations, and copy behavior.
- **Interactions:** mouse and keyboard focus, touch target usability, text selection, 200% text zoom, reduced motion, slow/failed media, and no-JavaScript access to essential content.
- **Forms:** label, invalid input, pending, success, non-OK response, network failure, retry and announcements; use mocks or specifically authorized addresses.
- **Theme scope:** the main site remains light under both device preferences; inspect standalone project themes on their own terms. Do not mark a main dark mode as tested or implemented.
- **Distribution:** user-deployed HTML metadata, static routes, aliases, HTTP status, social previews, and real image URLs; see [SEO](../SEO.md).

Record page/route, viewport, relevant preference/state, result, and remaining issues after each check. An implementation fix closes a source issue only; keep browser acceptance pending until that check actually happens.

## 2026-10-21: EgoHumanoid-V2 CDN cutover

Scope: resource URLs and verified binary cleanup for the standalone project and
its LambdaHumanoid mirror; no layout, content, font family, or palette changes.

- Confirmed base: `https://assets.archonrobotics.tech/odl/project/EgoHumanoid-V2/`.
- All 171 uploaded objects passed HTTP status and byte-size checks. WOFF2 CORS
  allows both sites; overview MP4 returned Range/206 as required for seeking.
- Main `npm run build`, both project JS syntax checks, and `git diff --check` passed.
  No user development session was running; no local preview server was started.
- Browser request interception served the edited local source under each existing
  HTTPS origin and loaded real CDN resources. Both origins passed font/logo loads,
  original WeChat QR dialog open/close, overview video metadata and seek to 90 s,
  390px overflow checks, and zero JavaScript page errors.
- This interception check is pre-deployment verification, not a claim that deployed
  production has been inspected. Final appearance remains available for user review.
- Current project media removed only after matching the handoff hashes and CDN
  object sizes. Original upload ZIP remains outside Git. Unused old root favicons
  were separately archived; shared main-site OpenDriveLab logo was preserved.
- No force-push or Git history rewrite was performed.

## 2026-12-16: SoftSkill template copy

- Added `/SoftSkill/` from BiTacMan, with independent page, charts, UI helpers,
  layout, styles, and a copy of the local gripper designer HTML. Remote media
  and resource destinations remain template references, explicitly labelled on
  the landing and in the project README; research content still needs replacement.
- Updated the landing title and project metadata. The shared header additionally
  hides its directory sidebar on `/SoftSkill` and `/SoftSkill/` only; existing
  BiTacMan and TAMEn conditions are preserved. No main navigation or publication
  entries were added, and BiTacMan source/assets were not edited.
- New CSS uses `.softskill-root` selectors and its own animation name. Shared
  Tailwind definitions are referenced without re-emitting project-wide global
  rules. PostCSS/Tailwind compilation passed; the compiled stylesheet contained
  no top-level selectors outside the SoftSkill scope.
- `tsc --noEmit --incremental false` and `git diff --check` passed. `npm run lint`
  reached the repository's existing ESLint configuration prompt and did not run
  lint analysis. No dependencies or lint configuration were changed.
- No preview server or build was started; the user's `.next` output was left
  alone. Desktop/tablet/mobile title wrapping, keyboard/focus, overflow, section
  navigation, carousel/media/iframe states, and navigation back to existing pages
  remain pending user browser checks. No commit, push, or deployment was made.
