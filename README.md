# pin

A Claude Code mod that pins Claude's latest answer in a side pane, so a long list of points stays in view while the conversation moves on.

## Install

At the prompt of a Claude Code terminal session:

```
/plugin install pin --marketplace bhansson/claude-code-pin
```

Answer `y` to add the marketplace, then pick a scope.

## Use

- `/pin` puts Claude's latest answer in a pane titled "Pinned".
- `/pin` again replaces it with the newest answer.
- `/unpin` clears the pane and closes it.

The pane opens beside the chat in terminals 110 columns or wider.

## License

MIT
