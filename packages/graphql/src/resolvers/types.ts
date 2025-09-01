import type { PayloadRequest } from '@altenar/payload'

export type Context = {
  headers: {
    [key: string]: string
  }
  req: PayloadRequest
}
