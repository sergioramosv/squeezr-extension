# Squeezr

Real-time dashboard for the [Squeezr](https://github.com/sergioramosv/Squeezr) AI proxy. See how many tokens you're saving on every request, directly inside Cursor or VS Code.

## What it does

Squeezr sits between your editor and the AI API, compressing prompts before they're sent. This extension shows you the live stats: tokens saved, efficiency percentage, and a breakdown by tool.

## Requirements

You need Squeezr running locally before using this extension. Start it with:

```
squeezr
```

By default it listens on port 8080. The extension connects to `http://localhost:8080`.

## Usage

Click the Squeezr icon in the top-right of the editor tab bar. The dashboard opens as a tab showing:

- Total tokens and characters saved this session
- Compression efficiency percentage
- Requests processed and compression blocks applied
- Breakdown by AI tool (Claude, Codex, Gemini, etc.)

From the dashboard you can also start or stop the proxy.

## Configuration

| Setting | Default | Description |
|---|---|---|
| `squeezr.port` | `8080` | Port where Squeezr is running |
| `squeezr.autoRefreshInterval` | `5` | Refresh interval in seconds. Set to `0` to disable. |

Open settings with `Ctrl+,` and search for `squeezr`.

## Links

- [Squeezr on GitHub](https://github.com/sergioramosv/Squeezr)
- [Report an issue](https://github.com/sergioramosv/Squeezr/issues)
