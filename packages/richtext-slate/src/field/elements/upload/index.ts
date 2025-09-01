import type { RichTextCustomElement } from '../../../types.js'

import { uploadName } from './shared.js'

export const upload: RichTextCustomElement = {
  name: uploadName,
  Button: '@altenar-payloadcms/richtext-slate/client#UploadElementButton',
  Element: '@altenar-payloadcms/richtext-slate/client#UploadElement',
  plugins: ['@altenar-payloadcms/richtext-slate/client#WithUpload'],
}
