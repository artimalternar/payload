import type { RichTextCustomElement } from '../../../types.js'

const name = 'blockquote'

export const blockquote: RichTextCustomElement = {
  name,
  Button: {
    clientProps: {
      format: name,
    },
    path: '@altenar-payloadcms/richtext-slate/client#BlockquoteElementButton',
  },
  Element: '@altenar-payloadcms/richtext-slate/client#BlockquoteElement',
}
