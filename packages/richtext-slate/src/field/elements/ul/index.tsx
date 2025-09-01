import type { RichTextCustomElement } from '../../../types.js'

const name = 'ul'

export const ul: RichTextCustomElement = {
  name,
  Button: {
    clientProps: {
      format: name,
    },
    path: '@altenar-payloadcms/richtext-slate/client#ULElementButton',
  },
  Element: '@altenar-payloadcms/richtext-slate/client#UnorderedListElement',
}
