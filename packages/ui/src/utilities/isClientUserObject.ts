import type { ClientUser } from '@altenar/payload'

export const isClientUserObject = (user): user is ClientUser => {
  return user && typeof user === 'object'
}
