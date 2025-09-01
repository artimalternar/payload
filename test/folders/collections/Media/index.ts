import type { CollectionConfig } from '@altenar/payload'

export const Media: CollectionConfig = {
  slug: 'media',
  upload: {
    adminThumbnail: ({ doc }) => {
      if (doc.testAdminThumbnail && typeof doc.testAdminThumbnail === 'string') {
        return doc.testAdminThumbnail
      }
      return null
    },
  },
  folders: true,
  fields: [
    {
      name: 'testAdminThumbnail',
      type: 'text',
    },
  ],
}
