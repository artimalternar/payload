import type { CollectionConfig } from '@altenar/payload'

import { uploadsMulti, uploadsSlug } from '../../slugs.js'

const Uploads: CollectionConfig = {
  slug: uploadsMulti,
  fields: [
    {
      name: 'text',
      type: 'text',
    },
    {
      name: 'media',
      type: 'upload',
      hasMany: true,
      relationTo: uploadsSlug,
    },
  ],
}

export default Uploads
