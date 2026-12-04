import { atom, read, update } from 'claude-code'
import type { Register } from 'claude-code'

const PANE = 'pin'
const last = atom({ plugin: 'pin', key: 'last' } as const, '', { shape: 'text-1' })
const pinned = atom({ plugin: 'pin', key: 'pinned' } as const, '', { shape: 'text-1' })

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({ name: 'pin', description: "Pin Claude's latest answer in a side pane" })
    await $.command.register({ name: 'unpin', description: 'Clear the pinned answer and close the pane' })
    return next(e)
  })

  on('turn.complete', async ($, e, next) => {
    // ponytail: main loop only, a subagent's report is not what you want to pin
    if (!e.agentId && e.answer.trim()) await update($, last, () => e.answer)
    return next(e)
  })

  on('command.run', { command: 'pin' }, async $ => {
    const text = await read($, last)
    if (!text) return { text: 'Nothing to pin yet.' }
    await update($, pinned, () => text)
    await $.ui.open({ id: PANE, title: 'Pinned' })
    return { text: 'Pinned.' }
  })

  on('command.run', { command: 'unpin' }, async $ => {
    await update($, pinned, () => '')
    await $.ui.close({ id: PANE })
    return { text: 'Unpinned.' }
  })

  on('ui.render', { component: 'Pane', requestId: PANE }, async ($, e) => {
    const { Box, Text, Markdown } = $.ui.resolve(e)
    const text = await read($, pinned)
    return (
      <Box flexDirection="column">
        {text ? <Markdown text={text} /> : <Text dimColor>Nothing pinned. Run /pin after an answer.</Text>}
      </Box>
    )
  })
}
