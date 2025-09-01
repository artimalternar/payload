import type { CollectionConfig } from '@altenar/payload'

import { collectionSlugs } from '../../shared.js'

export const ValidateDraftsOn: CollectionConfig = {
  slug: collectionSlugs.validateDraftsOn,
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
  ],
  versions: {
    drafts: {
      validate: true,
    },
  },
}
