import type { Field } from '@altenar/payload'

import { fieldAffectsData, fieldIsID } from '@altenar/payload/shared'

export const formatFields = (fields: Field[], isEditing?: boolean): Field[] =>
  isEditing ? fields.filter((field) => !fieldAffectsData(field) || !fieldIsID(field)) : fields
