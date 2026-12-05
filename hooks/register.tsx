import { atom, read, update } from 'claude-code'
import type { Register } from 'claude-code'

const PANE = 'pin'
const KEEP = 9

const recent = atom({ plugin: 'pin', key: 'recent' } as const, [], { shape: 'recent-1' })
const pinned = atom({ plugin: 'pin', key: 'pinned' } as const, '', { shape: 'text-1' })
const isPicking = atom({ plugin: 'pin', key: 'isPicking' } as const, false, { shape: 'flag-1' })

function preview(answer: string, width: number): string {
  const firstLine = answer.split('\n').find(line => line.trim()) ?? ''
  const plain = firstLine.replace(/[#*`>_]/g, '').trim()
  return plain.length > width ? plain.slice(0, width - 1) + '…' : plain
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: 'pin',
      description: 'Pick one of the recent answers to pin in a side pane (/pin 2 pins the one before the latest)',
    })
    await $.command.register({ name: 'unpin', description: 'Clear the pinned answer and close the pane' })
    return next(e)
  })

  on('turn.complete', async ($, e, next) => {
    // ponytail: main loop only, a subagent's report is not what you want to pin
    if (!e.agentId && e.answer.trim()) await update($, recent, list => [...list, e.answer].slice(-KEEP))
    return next(e)
  })

  on('command.run', { command: 'pin' }, async ($, e) => {
    const list = await read($, recent)
    if (!list.length) return { text: 'Nothing to pin yet.' }

    const arg = e.args.trim()
    if (!arg && list.length > 1) {
      await update($, isPicking, () => true)
      await $.ui.open({ id: PANE, title: 'Pick an answer', focus: true })
      return { text: 'Pick an answer: Enter pins the latest, or press its number.' }
    }

    const back = arg ? Number(arg) : 1
    if (!Number.isInteger(back) || back < 1) return { text: 'Usage: /pin or /pin <n>, where 1 is the latest answer.' }
    const text = list[list.length - back]
    if (!text) return { text: `Only ${list.length} recent answers.` }
    await update($, pinned, () => text)
    await update($, isPicking, () => false)
    await $.ui.open({ id: PANE, title: 'Pinned' })
    return { text: 'Pinned.' }
  })

  on('command.run', { command: 'unpin' }, async $ => {
    await update($, pinned, () => '')
    await update($, isPicking, () => false)
    await $.ui.close({ id: PANE })
    return { text: 'Unpinned.' }
  })

  on('ui.render', { component: 'Pane', requestId: PANE }, async ($, e) => {
    const { Box, Text, Markdown, Button } = $.ui.resolve(e)

    if (await read($, isPicking)) {
      const newestFirst = [...(await read($, recent))].reverse()
      const choose = async (answer: string | undefined) => {
        if (answer !== undefined) await update($, pinned, () => answer)
        await update($, isPicking, () => false)
        await $.ui.open({ id: PANE, title: 'Pinned' })
      }
      return (
        <Box flexDirection="column">
          {newestFirst.map((answer, i) => (
            <Button key={`pick-${i}`} hotkey={String(i + 1)} plain autoFocus={i === 0 ? true : undefined} onPress={() => choose(answer)}>
              {preview(answer, e.props.bodyColumns - 4)}
            </Button>
          ))}
          <Button key="cancel" hotkey="0" plain dimColor onPress={() => choose(undefined)}>
            cancel
          </Button>
        </Box>
      )
    }

    const text = await read($, pinned)
    return (
      <Box flexDirection="column">
        {text ? <Markdown text={text} /> : <Text dimColor>Nothing pinned. Run /pin after an answer.</Text>}
      </Box>
    )
  })
}
