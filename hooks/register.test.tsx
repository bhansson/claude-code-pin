import { expect, test } from 'claude-code/testing'

const PANE = {
  plugin: 'pin',
  component: 'Pane',
  requestId: 'pin',
  surface: 'terminal',
  props: {
    title: 'Pinned',
    isFocused: true,
    bodyColumns: 60,
    placement: 'dock',
    scroll: { offset: 0, bodyRows: 20 },
    view: {},
  },
} as const

const answer = (n: number) => ({
  answer: `Answer ${n}`,
  durationMs: 1,
  isAborted: false,
  turnId: `t${n}`,
  reason: 'answer' as const,
})

const run = (command: string, args: string) => ({
  command,
  args,
  origin: { kind: 'composer' as const },
  presentation: { isFullscreen: true, columns: 160 },
})

test('/pin <n> pins an older answer, and /pin alone picks one by its number', async ($, on) => {
  on('command.register', (_, e) => ({ value: { command: e.name } }))
  on('ui.open', () => ({ value: { isPlaced: true } }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('turn.complete', (_, e) => ({ text: e.answer }))

  await $.session.start({ cwd: '/', surface: 'terminal', isInteractive: true })
  for (const n of [1, 2, 3]) await $.turn.complete(answer(n))

  expect((await $.command.run(run('pin', '2'))).text).toBe('Pinned.')
  let ui = await $.ui.mount(PANE)
  expect((await ui.find({ type: 'Markdown' }))?.text).toBe('Answer 2')
  await ui.unmount()

  expect((await $.command.run(run('pin', '9'))).text).toBe('Only 3 recent answers.')
  expect((await $.command.run(run('pin', 'x'))).text).toMatch(/^Usage/)

  expect((await $.command.run(run('pin', ''))).text).toMatch(/^Pick an answer/)
  ui = await $.ui.mount(PANE)
  await ui.press({ key: 'pick-2' })
  await ui.unmount()

  ui = await $.ui.mount(PANE)
  expect((await ui.find({ type: 'Markdown' }))?.text).toBe('Answer 1')
  await ui.unmount()
})
