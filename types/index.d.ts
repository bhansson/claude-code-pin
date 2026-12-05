declare module 'claude-code' {
  interface PluginState {
    pin: { recent: Shaped<string[]>; pinned: Shaped<string>; isPicking: Shaped<boolean> }
  }
}
