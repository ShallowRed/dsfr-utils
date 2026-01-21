# @dsfr-utils/spacing

Utility CSS classes for DSFR spacing with automatic margin/padding reset on child elements.

Native DSFR styles apply default margins to typography elements which can be a bit rigid to work with, and not correspond to common design mockup practices (eg. auto-layout in Figma). This package provides gap and stack utilities that enforce DSFR spacing tokens while resetting these default margins, ensuring implementation matches mockups precisely.

## Installation

```bash
npm install @dsfr-utils/spacing
# or
pnpm add @dsfr-utils/spacing
```

## Usage

Import the CSS:

```css
@import '@dsfr-utils/spacing/dsfr-spacing-utils.css';
```

Or in JavaScript/TypeScript:

```js
import '@dsfr-utils/spacing/dsfr-spacing-utils.css';
```

## Classes

### Gap utilities

For flex/grid containers. Sets gap and resets child margins.

```html
<div class="flex fr-gap-2w">
  <h1>Title</h1>
  <p>Content</p>
</div>
```

- `fr-gap-{size}`
- Responsive: `fr-gap-{breakpoint}-{size}` (sm, md, lg, xl)

### Stack utilities

Vertical spacing using lobotomized owl pattern (`* + *`).

```html
<div class="fr-stack-2w">
  <h1>Title</h1>
  <p>Content</p>
</div>
```

- `fr-stack-{size}`
- Responsive: `fr-stack-{breakpoint}-{size}`

### Available Sizes

Standard DSFR tokens: `0`, `0-5v` to `32v`, `1w` to `16w`.

## License

MIT
