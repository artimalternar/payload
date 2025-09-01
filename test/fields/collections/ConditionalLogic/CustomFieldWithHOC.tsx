'use client'
import type { TextFieldClientComponent } from '@altenar/payload'

import { TextField, withCondition } from '@altenar-payloadcms/ui'
import React from 'react'

const MyField: TextFieldClientComponent = (props) => {
  return <TextField {...props} />
}

export default withCondition(MyField)
