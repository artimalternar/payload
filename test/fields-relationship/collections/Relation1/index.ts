import type { CollectionConfig } from '@altenar/payload'

import { baseRelationshipFields } from '../../baseFields.js'
import { relationOneSlug } from '../../slugs.js'

export const Relation1: CollectionConfig = {
  fields: baseRelationshipFields,
  slug: relationOneSlug,
}
