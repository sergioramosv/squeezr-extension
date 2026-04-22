# Building and Publishing the Squeezr Extension

## Prerequisites

Install `vsce` (Visual Studio Code Extension CLI):

```bash
npm install -g @vscode/vsce
```

## Steps to Build and Package

### 1. Install dependencies

```bash
npm install
```

### 2. Build the TypeScript

```bash
npm run build
```

This compiles `src/extension.ts` and `src/dashboard.ts` into `dist/extension.js`.

### 3. Package as VSIX

```bash
vsce package
```

This creates a `.vsix` file (e.g., `squeezr-dashboard-1.0.0.vsix`) that you can:

- **Share directly** with others to install locally
- **Publish to the VS Code Marketplace** (requires a Microsoft account and publisher account)

### 4. Install Locally

In VS Code/Cursor:
- Go to **Extensions** (`Ctrl+Shift+X`)
- Click **...** → **Install from VSIX**
- Select the `.vsix` file

Or from the command line:

```bash
code --install-extension squeezr-dashboard-1.0.0.vsix
```

## Publishing to Marketplace (Optional)

1. Create a publisher account on https://marketplace.visualstudio.com
2. Generate a Personal Access Token (PAT)
3. Authenticate:
   ```bash
   vsce login squeezr
   ```
4. Publish:
   ```bash
   vsce publish
   ```

## Development Workflow

During development, use:

```bash
npm run watch
```

Then in VS Code:
- Press **F5** to launch the **Extension Development Host**
- The extension loads in a new VS Code window
- Make changes, save, and reload the window (Ctrl+R)

## Troubleshooting

### "Cannot find module 'vscode'"

Make sure `@types/vscode` is installed:

```bash
npm install --save-dev @types/vscode
```

### VSIX size is too large

The bundled `dist/extension.js` might be large. You can:
- Use esbuild with `--minify` flag
- Exclude unnecessary files in `.vscodeignore`

### Extension doesn't activate

Make sure `activationEvents` in `package.json` matches your trigger. Currently set to `onStartupFinished`, which loads on editor startup.

## File Structure for Distribution

When publishing, only these files are included:

```
squeezr-dashboard/
├── dist/
│   └── extension.js          (bundled code)
├── media/
│   └── squeezr-icon.svg      (activity bar icon)
├── package.json
├── README.md
└── LICENSE (optional)
```

You can define what to include/exclude in `.vscodeignore`:

```
src/
tsconfig.json
package-lock.json
*.vsix
```

This keeps the extension package small and focused.
