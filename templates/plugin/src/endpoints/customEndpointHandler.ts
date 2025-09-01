import type { PayloadHandler } from '@altenar/payload'

export const customEndpointHandler: PayloadHandler = () => {
  return Response.json({ message: 'Hello from custom endpoint' })
}
