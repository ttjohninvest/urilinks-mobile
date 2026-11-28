# URIlinks Tailwind CSS migration

This is a **partial, automated migration**, not a fully verified replacement for every SCSS rule. The original JavaScript behavior, Firebase, and routes have not been deliberately changed.

## What changed

- Converted **203** simple, directly defined CSS class names to `tw-`-prefixed Tailwind utilities in JSX: **1,822** occurrences across **125** source JavaScript files.
- Added `tailwind.config.js` with the `tw-` prefix and **preflight disabled**, so Tailwind's reset does not change your existing forms, fonts, and page defaults.
- Added `src/styles/tailwind.input.css` and configured the Tailwind CLI to generate `src/styles/tailwind.generated.css` **before Webpack runs**. This avoids putting a modern PostCSS loader into your old Webpack 3 build.
- Preserved all SCSS files and imports as a **compatibility layer** for complicated, stateful, nested, responsive and not-yet-converted rules. Do not remove them yet.
- See `TAILWIND_MIGRATION_MAP.json` for each converted class and its new utilities.

## Run URIlinks with your development database

From the project folder in Windows PowerShell:

```powershell
npm install
npm run build:dev
npm run dev-server
```

Your `.env.development` and `.env.production` files are **not** included in this ZIP. Reuse your own copies locally; do not upload secrets. The Webpack config remains as it was for your existing Firebase environment selection.

`npm install` updates your `package-lock.json` with the added Tailwind CSS v3 dependency. The ZIP was prepared without access to the npm registry, so the package installation and a complete Webpack/browser build **could not be tested** here.

### Development changes to Tailwind classes

When introducing new `tw-` classes while `webpack-dev-server` is running, run this in a **second** PowerShell terminal:

```powershell
npm run styles:watch
```

This updates the generated file as source code changes. The initial CSS is generated automatically when you start `npm run dev-server`.

## Remaining migration work

- Complex rules in the 14 SCSS files (such as nested selectors, hover rules, media queries, special borders and animation) are deliberately retained.
- Class names in dynamic template expressions and class names manipulated through JavaScript may still use the original SCSS.
- Inline `style` objects are untouched.
- Validate each page visually in the browser before removing any legacy rules. In particular check the orange header, Following/Followers columns, scrollbar buttons, responsive view, and chat.

## Restore / rollback

The entire original SCSS source is retained. The original ZIP is your full backup. For a full rollback, use that original archive rather than applying untested edits to your production repository.
