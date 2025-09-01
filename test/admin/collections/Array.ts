import type { CollectionConfig } from '@altenar/payload'

import { arrayCollectionSlug } from '../slugs.js'

export const Array: CollectionConfig = {
  slug: arrayCollectionSlug,
  fields: [
    {
      name: 'array',
      type: 'array',
      fields: [
        {
          name: 'text',
          type: 'text',
        },
      ],
    },
  ],
}
