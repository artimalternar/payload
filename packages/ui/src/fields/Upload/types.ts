import type { PaginatedDocs } from '@altenar/payload'

export type PopulateDocs = (
  ids: (number | string)[],
  relatedCollectionSlug: string,
) => Promise<null | PaginatedDocs>

export type ReloadDoc = (docID: number | string, collectionSlug: string) => Promise<void>
