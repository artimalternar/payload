'use client'
import type { TextFieldClientComponent } from '@altenar/payload'

import { TextField } from '@altenar-payloadcms/ui'
import React from 'react'

export const CustomTextFieldClient: TextFieldClientComponent = (props) => {
  return <TextField {...props} />
}
