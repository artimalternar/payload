import type { RichTextCustomElement } from '../../../types.js'

export const link: RichTextCustomElement = {
  name: 'link',
  Button: '@altenar-payloadcms/richtext-slate/client#LinkButton',
  Element: '@altenar-payloadcms/richtext-slate/client#LinkElement',
  plugins: ['@altenar-payloadcms/richtext-slate/client#WithLinks'],
}
