<p align="center">
  <img src="demo/terminal.svg" width="760" alt="pin: install with /plugin install pin --marketplace bhansson/claude-code-pin, then use /pin and /unpin">
</p>

A Claude Code mod that pins Claude's latest answer in a side pane, so a long list of points stays in view while the conversation moves on.

<p align="center">
  <img src="demo/pin.gif" width="760" alt="Claude answers with a numbered checklist, /pin is typed, and the checklist stays in a side pane while a long answer scrolls past">
</p>

## ❯ Install

At the prompt of a Claude Code terminal session:

```
/plugin install pin --marketplace bhansson/claude-code-pin
```

Answer `y` to add the marketplace, then pick a scope.

## ❯ Use

| Command | What it does |
| --- | --- |
| `/pin` | Puts Claude's latest answer in a pane titled "Pinned". Run it again to replace it with the newest answer. |
| `/unpin` | Clears the pane and closes it. |

In the fullscreen renderer (`/tui fullscreen`) the pane docks beside the chat. In the classic renderer it opens above the prompt.

## ❯ License

MIT
