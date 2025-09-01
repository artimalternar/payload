import type { CollectionConfig } from '@altenar/payload'

export const noLocalizedFieldsCollectionSlug = 'no-localized-fields'

export const NoLocalizedFieldsCollection: CollectionConfig = {
  slug: noLocalizedFieldsCollectionSlug,
  fields: [
    {
      name: 'text',
      type: 'text',
      localized: false,
    },
  ],
}
