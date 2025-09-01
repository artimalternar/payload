import type { CollectionConfig } from '@altenar/payload'

import { disableDuplicateSlug } from '../slugs.js'

export const DisableDuplicate: CollectionConfig = {
  slug: disableDuplicateSlug,
  disableDuplicate: true,
  fields: [
    {
      name: 'title',
      type: 'text',
    },
  ],
}
