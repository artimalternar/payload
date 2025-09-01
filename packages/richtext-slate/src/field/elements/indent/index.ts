import type { RichTextCustomElement } from '../../../types.js'

import { indentType } from './shared.js'

export const indent: RichTextCustomElement = {
  name: indentType,
  Button: '@altenar-payloadcms/richtext-slate/client#IndentButton',
  Element: '@altenar-payloadcms/richtext-slate/client#IndentElement',
}
