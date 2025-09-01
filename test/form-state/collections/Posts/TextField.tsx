'use client'
import type { TextFieldClientComponent } from '@altenar/payload'

import { TextField } from '@altenar-payloadcms/ui'

export const CustomTextField: TextFieldClientComponent = (props) => {
  return <TextField {...props} />
}
