import type { RichTextCustomElement } from '../../../types.js'

const name = 'ol'

export const ol: RichTextCustomElement = {
  name,
  Button: {
    clientProps: {
      format: name,
    },
    path: '@altenar-payloadcms/richtext-slate/client#OLElementButton',
  },
  Element: '@altenar-payloadcms/richtext-slate/client#OrderedListElement',
}
