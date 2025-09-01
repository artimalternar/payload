import type { InitializedEmailAdapter } from './types.js'

export const emailDefaults: Pick<
  InitializedEmailAdapter,
  'defaultFromAddress' | 'defaultFromName'
> = {
  defaultFromAddress: 'payloadcms@altenar.com',
  defaultFromName: 'Payload',
}
