import type { CollectionConfig } from '@altenar/payload'

import { mediaWithSignedDownloadsSlug } from '../shared.js'

export const MediaWithSignedDownloads: CollectionConfig = {
  slug: mediaWithSignedDownloadsSlug,
  upload: true,
  fields: [],
}
