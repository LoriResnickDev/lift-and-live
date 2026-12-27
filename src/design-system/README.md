# Lift & Live Design System

**[Open the live Storybook](https://liftandlive-storybook.loriresnick.dev)** · [Lift & Live project README](../../README.md)

This library was developed alongside Lift & Live so the application could share a consistent visual language. Its tokens and components are domain-independent and designed for reuse across applications. The public Storybook documents the library in isolation. Public deployment of the Lift & Live application is planned.

## Stack and structure

React 19, TypeScript 5.9, Vite 7, CSS Modules, Storybook 11 with React/Vite and CSF 4, and Lucide React for icon examples. Deployment uses Cloudflare Workers and Wrangler.

```text
src/design-system/
  tokens/                      Primitive and semantic CSS tokens and Foundations stories
  components/                  Reusable React components, CSS Modules, and colocated stories
    buttonBase/                Shared button types and interaction styles
  Introduction.stories.tsx     Storybook landing page
.storybook/                    Story discovery, preview styling, and Docs configuration
```

Components use native HTML where appropriate, expose typed props, and keep styling in colocated CSS Modules. Button and IconButton are separate React components that share types and interaction styles through `buttonBase`.

## Tokens and components

1. [Primitive tokens](tokens/primitives.css) define raw values such as colors, spacing, typography, radii, and dimensions.
2. [Semantic tokens](tokens/semantic.css) reference primitives by purpose, such as a card background or a button size.
3. Component-level tokens are scoped to their CSS Modules. For example, Button styles reference shared size and color tokens and use component-level properties to apply them across states.

Import [`tokens/index.css`](tokens/index.css) once in the consumer’s global CSS or entry module. It loads primitives before semantic tokens. Both the application and the Storybook preview already load it. Use semantic tokens in consumer CSS where a suitable role exists. Import components from their files under [`components/`](components/) and compose them in the consuming layout.

Storybook documents **Colors, Typography, Spacing, Border Radii, and Dimensions** under Foundations. The reusable components are **Button, IconButton, Badge, Chip, and Card**. See the [live Storybook](https://liftandlive-storybook.loriresnick.dev) for prop tables, usage examples, and interaction states.

## Accessibility and verification

The components use native semantics, visible keyboard focus, and accessible names where appropriate. Button’s loading indicator respects reduced-motion preferences. The Storybook Accessibility panel provides automated axe checks, alongside manual checks for keyboard navigation, focus, contrast, and narrow layouts. These checks do not establish full WCAG compliance or comprehensive assistive-technology coverage. The repository uses lint and builds as quality gates and has no configured automated interaction test suite.

In Storybook, use Tab and Shift+Tab to check focus indicators. Press and hold Space to observe a button's pressed state. The **Button → Loading Activation** story provides an activation count for verifying both Enter and Space. In Safari on macOS, open **Safari → Settings → Advanced** and enable **Press Tab to highlight each item on a webpage**. [Apple’s Safari keyboard shortcuts guide](https://support.apple.com/guide/safari/keyboard-shortcuts-and-gestures-cpsh003/mac)

## Local Storybook development and preview

From the repository root, use Node.js 22.19 or later and npm 10 or later.

```sh
npm ci
npm run storybook
```

Open the local development address printed by Storybook, which defaults to port 6006. To generate the static build, run `npm run build-storybook`. The output is written to `storybook-static/`.

**Preferred production preview for Cloudflare routing**

```sh
npm run build-storybook
npx --no-install wrangler dev --config wrangler.storybook.jsonc
```

Open the local address printed by Wrangler. This previews the built files using the project’s Cloudflare asset and routing settings.

**Simple static preview with Python 3**

```sh
python3 -m http.server 3000 --bind 127.0.0.1 --directory storybook-static
```

Open `http://127.0.0.1:3000` after building. Python serves the files directly. Avoid the default clean-URL behavior of `serve` for this check because its redirect can strip the story selector from `iframe.html`. [Storybook production preview FAQ](https://storybook.js.org/docs/10/faq#i-see-a-no-preview-error-with-a-storybook-production-build)

## Cloudflare deployment

You need access to deploy Workers in the Cloudflare account that manages the configured custom domain. Use the repository’s installed Wrangler version and authenticate from the repository root. [Wrangler authentication](https://developers.cloudflare.com/workers/wrangler/commands/general/)

```sh
npx --no-install wrangler login
npx --no-install wrangler whoami
npm run build-storybook
```

[`wrangler.storybook.jsonc`](../../wrangler.storybook.jsonc) publishes `storybook-static/` as Workers Static Assets and maps it to the [Storybook custom domain](https://liftandlive-storybook.loriresnick.dev). The configuration explicitly enables workers_dev and preview_urls to retain the Cloudflare-provided production and preview URLs alongside the custom domain. The configuration uses `html_handling: "none"` to serve `iframe.html` at its original path, avoiding an extensionless redirect that could interfere with the story-selection query. The SPA fallback serves the Storybook manager at the bare URL. [Workers HTML handling](https://developers.cloudflare.com/workers/static-assets/routing/advanced/html-handling/) · [Workers SPA routing](https://developers.cloudflare.com/workers/static-assets/routing/single-page-application/)

To validate the deployment configuration locally without publishing, run the optional dry run. [Wrangler deploy options](https://developers.cloudflare.com/workers/wrangler/commands/workers/#deploy)

```sh
npx --no-install wrangler deploy --config wrangler.storybook.jsonc --dry-run
```

To publish Storybook, run the deployment command.

```sh
npx --no-install wrangler deploy --config wrangler.storybook.jsonc
```

After deploying, open the bare custom-domain URL in a fresh browser session and confirm that **Introduction → Overview** appears. Open and refresh a [direct story link](https://liftandlive-storybook.loriresnick.dev/?path=/story/design-system-components-button--playground), then check that the preview, Docs, and Accessibility panel load.

## Known build warning

Vite reports chunks above 500 kB before compression. The large chunks in the current Storybook build are the shared preview runtime and the separately loaded axe accessibility engine. Overview’s automatic scan can request axe shortly after rendering. The existing chunking configuration was retained because splitting the shared runtime would still leave its required code on the load path. The current setup preserves automatic accessibility checks and avoids additional build configuration. [Vite 7 chunk size warning](https://v7.vite.dev/config/build-options#build-chunksizewarninglimit)
