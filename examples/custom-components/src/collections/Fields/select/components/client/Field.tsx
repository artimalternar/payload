'use client'
import type { SelectFieldClientComponent } from '@altenar/payload'

import { SelectField } from '@altenar-payloadcms/ui'
import React from 'react'

export const CustomSelectFieldClient: SelectFieldClientComponent = (props) => {
  return <SelectField {...props} />
}
