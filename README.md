# brijr/ui

A [shadcn](https://ui.shadcn.com/docs/registry) component registry built on [UI SDK](https://ui-sdk.dev). UI SDK (`@ui-sdk/react`) supplies the behavior: keyboard, focus, ARIA, popups. This kit supplies the styles. Components are copied into your app as source, not installed as a package.

It works in any React 19 app with Tailwind CSS v4. Nothing under `components/ui` imports a framework, and the kit is tested in both a Vite app and Next.js (Client and Server Components).

This app is the playground and the registry server.

## Use in an app

Requirements: React 19, `@types/react` 19.2.10 or newer, Tailwind CSS v4, and an `@/*` import alias.

### 1. Set up the base

The base item writes `components.json`, installs the dependencies (`@ui-sdk/react`, `@ui-sdk/core`, `cn`, and friends), and adds the design tokens to your CSS.

```bash
# GitHub, no deploy required
npx shadcn@latest init brijr/ui/base

# or from a deployed copy of this site
npx shadcn@latest init https://<your-domain>/r/base.json
```

### 2. Add components

```bash
npx shadcn@latest add brijr/ui/button brijr/ui/dialog
npx shadcn@latest add https://<your-domain>/r/button.json
```

Components that build on other components (alert dialog, pagination, toggle group) pull those in from the same source.

### 3. Declare the UI SDK layer (recommended)

UI SDK adds a few behavior rules at runtime in a cascade layer named `ui-sdk`. Put this on the first line of your global stylesheet, above `@import "tailwindcss"`, so your own styles always win over it:

```css
@layer ui-sdk;
```

### Namespace

To install by short name, add the registry to your app's `components.json`:

```bash
npx shadcn@latest registry add @brijr=https://<your-domain>/r/{name}.json
npx shadcn@latest add @brijr/button
```

Locally, point it at the dev server: `@brijr=http://localhost:3000/r/{name}.json`.

## Using the components

Parts follow UI SDK's API, so [its docs](https://ui-sdk.dev/docs) apply. The ones that come up most:

- **Compose with `render`.** A trigger renders a plain button. To make it one of the kit's buttons: `<DialogTrigger render={<Button variant="outline" />}>Open</DialogTrigger>`.
- **State is in data attributes.** Style with `data-open:`, `data-checked:`, `data-disabled:`, `data-[selected]:`, and animate with `data-starting-style:` and `data-ending-style:`.
- **Popups use the browser's top layer.** There is no Portal or Positioner. Placement props (`side`, `align`, `sideOffset`) go on the content part.
- **Server Components.** Every component renders from a Server Component. Your own file needs `"use client"` only when it passes callbacks or holds state.
- **Sheet** sets its edge on the root: `<Sheet side="left">`.
- **Pagination** tracks the current page: `<Pagination pageCount={10} getHref={(page) => `/posts?page=${page}`}>`.

## Style here

The home page is the style lab. Tokens are in `app/globals.css`. Primitives are in `components/ui`. Change a variable or a component, refresh, then ship it through the registry.

```bash
npm run dev
```

- Style lab: [http://localhost:3000](http://localhost:3000)
- Catalog: [http://localhost:3000/r/registry.json](http://localhost:3000/r/registry.json)
- Item: [http://localhost:3000/r/button.json](http://localhost:3000/r/button.json)

```bash
npx shadcn@latest list http://localhost:3000/r/registry.json
npx shadcn@latest view http://localhost:3000/r/button.json
```

```bash
npm run registry:build      # write static JSON to public/r
npm run registry:validate   # validate registry.json against the schema
```

## Add a component

1. Add the source file under `components/ui` (or `lib`, `hooks`). Build it on a `@ui-sdk/react` part where one exists; read `node_modules/@ui-sdk/react/docs/llms.txt` first.
2. Register it in the colocated `registry.json` (`components/ui/registry.json` for UI), listing `@ui-sdk/react` and `@ui-sdk/core` in `dependencies` if it imports them.
3. If it imports another item from this registry, list it as `"registryDependencies": ["brijr/ui/button"]`. A bare name like `"button"` would resolve to shadcn's own registry. The `/r/<name>.json` route rewrites these to its own origin, so URL and namespace installs stay on the server they came from.
4. Confirm it appears at `/r/<name>.json`.

Root `registry.json` composes those files with `include`. File paths in an included `registry.json` are relative to that file.
