declare module 'claude-code' {
  interface PluginState {
    pin: { last: Shaped<string>; pinned: Shaped<string> }
  }
}
