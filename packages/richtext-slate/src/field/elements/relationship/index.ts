import type { RichTextCustomElement } from '../../../types.js'

import { relationshipName } from './shared.js'

export const relationship: RichTextCustomElement = {
  name: relationshipName,
  Button: '@altenar-payloadcms/richtext-slate/client#RelationshipButton',
  Element: '@altenar-payloadcms/richtext-slate/client#RelationshipElement',
  plugins: ['@altenar-payloadcms/richtext-slate/client#WithRelationship'],
}
