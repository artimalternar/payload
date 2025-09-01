import type { RichTextCustomLeaf } from '../../../types.js'

export const strikethrough: RichTextCustomLeaf = {
  name: 'strikethrough',
  Button: '@altenar-payloadcms/richtext-slate/client#StrikethroughLeafButton',
  Leaf: '@altenar-payloadcms/richtext-slate/client#StrikethroughLeaf',
}
