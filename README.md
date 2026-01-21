# DSFR Utils

Utilities and tools for the [French State Design System (DSFR)](https://www.systeme-de-design.gouv.fr/).

## Packages

This monorepo contains the following packages:

| Package | Description |
|---------|-------------|
| [`@dsfr-utils/spacing`](./packages/spacing) | DSFR spacing utility classes |
| [`dsfr-intellisense`](./packages/vscode-extension) | VS Code extension for DSFR class autocompletion |

## Installation

```bash
git clone https://github.com/Shallowred/dsfr-utils.git
cd dsfr-utils
pnpm install
```

## Development

```bash
# Build all packages
pnpm -r build

# Add a changeset
pnpm changeset

# Publish new version
pnpm changeset version
pnpm changeset publish
```

## License

MIT
