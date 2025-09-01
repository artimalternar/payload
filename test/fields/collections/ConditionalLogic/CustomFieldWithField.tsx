'use client'
import type { TextFieldClientComponent } from '@altenar/payload'

import { TextField } from '@altenar-payloadcms/ui'
import React from 'react'

const CustomFieldWithField: TextFieldClientComponent = (props) => {
  return <TextField {...props} />
}

export default CustomFieldWithField
