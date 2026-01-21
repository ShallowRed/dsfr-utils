# DSFR IntelliSense

VS Code extension providing IntelliSense for [DSFR](https://www.systeme-de-design.gouv.fr/) CSS classes.

With hundreds of utility classes in the DSFR, finding the right one can be time-consuming. This extension streamlines development by providing autocompletion, documentation, and values directly in your editor, reducing context switching and memorization.

## Features

- **IntelliSense**: Autocompletion for DSFR classes.
- **Configurable**: Enable only specific class categories.
- **Multi-language**: Supports HTML, React, Vue, Django, Twig, etc.
- **Documentation**: Hover info with values.
- **Custom Utilities**: Support for gap and stack classes.

## Configuration

Set options in VS Code settings:

```json
{
  "dsfrIntellisense.classCategories": {
    "spacingMargin": true,
    "spacingPadding": true,
    "spacingGap": false,
    "allClasses": false
  }
}
```

### Class Categories

| Category | Description | Default |
|----------|-------------|---------|
| `spacingMargin` | Margin classes (`fr-m-*`) | `true` |
| `spacingPadding` | Padding classes (`fr-p-*`) | `true` |
| `spacingGap` | Gap classes (`fr-gap-*`) | `false` |
| `spacingStack` | Stack classes (`fr-stack-*`) | `false` |
| `grid` | Grid layout | `false` |
| `typography` | Text and headings | `false` |
| `colors` | Color utilities | `false` |
| `utilities` | Display, visibility, etc. | `false` |
| `allClasses` | Enable all classes | `false` |

### Language Support

Customize trigger languages:

```json
{
  "dsfrIntellisense.htmlLanguages": ["html", "django-html"],
  "dsfrIntellisense.jsxLanguages": ["javascriptreact", "typescriptreact"],
  "dsfrIntellisense.vueLanguages": ["vue"]
}
```

## Development

```bash
pnpm install
pnpm build
pnpm package
```

## License

MIT
