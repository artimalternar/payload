import type { CollectionConfig } from '@altenar/payload'

export const CustomID: CollectionConfig = {
  slug: 'custom-ids',
  fields: [
    {
      name: 'id',
      type: 'number',
    },
    {
      name: 'text',
      type: 'text',
    },
  ],
}
