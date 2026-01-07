# Foxmat VSCode Extension

A VSCode extension that provides code formatting using **Foxmat** - an enhanced version of Prettier with additional template literal spacing options.

## Features

Foxmat is built on Prettier and includes all standard Prettier functionality, plus:

### Enhanced Template Literal Spacing

Control spacing inside template literal expressions with the new `spacesInBracketsTemplateLiteral` option:

- **`false` (default)**: `${expression}`
- **`true`**: `${ expression }`

## Installation

1. Build the foxmat formatter:

```bash
cd formatter
yarn install
yarn build
```

2. Install the extension dependencies:

```bash
cd extension
npm install
npm run test-compile
```

## Configuration

All standard Prettier options are supported, plus the new template literal spacing option:

### Settings

- `prettier.spacesInBracketsTemplateLiteral`: Print spaces in brackets of template literals

### Example Configuration

In your VSCode settings.json:

```json
{
  "prettier.spacesInBracketsTemplateLiteral": true,
  "prettier.singleQuote": true,
  "prettier.trailingComma": "es5"
}
```

Or in a `.prettierrc` file:

```json
{
  "spacesInBracketsTemplateLiteral": true,
  "singleQuote": true,
  "trailingComma": "es5"
}
```

## Usage

1. Open a JavaScript/TypeScript file
2. Use the command palette: "Format Document" or `Ctrl+Shift+I` / `Cmd+Shift+I`
3. Or enable format on save in VSCode settings

## Template Literal Examples

With `spacesInBracketsTemplateLiteral: false` (default):

```javascript
const message = `Hello ${ name }!`;
const query = `SELECT * FROM users WHERE id = ${ userId }`;
```

With `spacesInBracketsTemplateLiteral: true`:

```javascript
const message = `Hello ${ name }!`;
const query = `SELECT * FROM users WHERE id = ${ userId }`;
```

## Supported Languages

Same as Prettier:

- JavaScript, TypeScript, JSX, TSX
- JSON, CSS, SCSS, Less
- HTML, Vue, Angular templates
- Markdown, YAML, GraphQL
- And more through plugins

## Development

This extension automatically detects and uses the local foxmat installation. It will:

1. First try to find `foxmat` in your project's node_modules
2. Fall back to `prettier` if foxmat is not available
3. Use the bundled prettier as a last resort

## Requirements

- VSCode 1.80.0 or higher
- Node.js 18 or higher (for running foxmat)

## License

MIT
