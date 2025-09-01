import type { Payload } from '@altenar/payload'

export function isMongoose(_payload?: Payload) {
  return (
    _payload?.db?.name === 'mongoose' ||
    ['firestore', 'mongodb'].includes(process.env.PAYLOAD_DATABASE)
  )
}
