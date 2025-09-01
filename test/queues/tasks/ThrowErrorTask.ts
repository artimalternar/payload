import type { TaskConfig } from '@altenar/payload'

export const ThrowErrorTask: TaskConfig<'ThrowError'> = {
  retries: 0,
  slug: 'ThrowError',
  inputSchema: [],
  outputSchema: [],
  handler: () => {
    throw new Error('failed')
  },
}
