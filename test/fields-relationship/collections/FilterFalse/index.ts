import type { CollectionConfig } from '@altenar/payload'

import { baseRelationshipFields } from '../../baseFields.js'
import { relationFalseFilterOptionSlug } from '../../slugs.js'

export const RelationshipFilterFalse: CollectionConfig = {
  admin: {
    useAsTitle: 'name',
  },
  fields: baseRelationshipFields,
  slug: relationFalseFilterOptionSlug,
}
