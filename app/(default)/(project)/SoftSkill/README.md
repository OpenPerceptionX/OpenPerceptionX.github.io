# SoftSkill project template

Route: `/SoftSkill/`

Title: **SoftSkill: Learning reliable manipulation from real-world interaction through a soft robotic hand**

Copied from the BiTacMan project, including its page, layout, charts, UI components, and iframe helpers. The landing title, metadata, navigation label, footer, and CSS scope belong to SoftSkill.

The body text, experimental results, chart data, paper/code/dataset links, videos, posters, and remote 3D viewer still belong to the original template. Replace these with SoftSkill materials before presenting this as a finished research page. The landing explicitly labels this as a template preview.

- `page.tsx`: sections, prose, resource links, media URLs, navigation anchors.
- `layout.tsx`: metadata and the `.softskill-root` wrapper.
- `globals.css`: project styles scoped to `.softskill-root`; shared Tailwind definitions come from the application stylesheet.
- `chart/` and `ui/`: independent copies of project components.
- `gripper-designer-frame.tsx`: uses the independent copy at `public/SoftSkill/gripper-designer.html`.
- Remote images, videos, and 3D embeds retain their existing URLs; they have not been downloaded or renamed.

No homepage, publication catalogue, or shared navigation data entry has been added. The shared header hides its directory sidebar only on the SoftSkill route, following BiTacMan's existing layout.

Preview checks pending: desktop/tablet/mobile layout and title wrapping, keyboard focus, section navigation, horizontal overflow, carousel controls, video playback, and iframe loading. Also check navigating back to existing pages for style isolation. No server or deployment is started by this copy operation.
