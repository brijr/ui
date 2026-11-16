<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

<!-- BEGIN:ui-sdk-agent-rules -->
# Components are built on UI SDK

Everything in `components/ui` wraps `@ui-sdk/react` (behavior) with this kit's Tailwind styles. Before using or changing a component, follow the ui-sdk skill if it's installed and read `node_modules/@ui-sdk/react/docs/llms.txt`, then the page for the component in `node_modules/@ui-sdk/react/docs/components/`. To build a new component from behaviors, also search `node_modules/@ui-sdk/react/docs/core.md` by heading and read `rendering.md` next to it.

Kit files must stay framework-agnostic: no `next/*` imports under `components/ui`, `lib`, or `hooks`.
<!-- END:ui-sdk-agent-rules -->
