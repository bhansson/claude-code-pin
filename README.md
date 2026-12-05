<p align="center">
  <img src="demo/terminal.svg" width="760" alt="pin: install with /plugin install pin --marketplace bhansson/claude-code-pin, then use /pin and /unpin">
</p>

A Claude Code mod that pins one of Claude's answers in a side pane, so a long list of points stays in view while the conversation moves on. Missed the moment? `/pin` lets you pick from the last 9 answers.

<p align="center">
  <img src="demo/pin.gif" width="760" alt="Claude answers with a numbered checklist and then a short follow-up. /pin lists both answers, 2 picks the checklist, and it stays in a side pane while a long answer scrolls past">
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
| `/pin` | Lists the last 9 answers, newest first. Enter pins the latest; press a number, or use the arrows, to pin another. `0` cancels. |
| `/pin 2` | Pins the answer before the latest one directly (up to `/pin 9`). |
| `/unpin` | Clears the pane and closes it. |

In the fullscreen renderer (`/tui fullscreen`) the pane docks beside the chat. In the classic renderer it opens above the prompt.

## ❯ License

MIT
