'use client'
import type { DateFieldClientComponent } from '@altenar/payload'

import { DateTimeField } from '@altenar-payloadcms/ui'
import React from 'react'

export const CustomDateFieldClient: DateFieldClientComponent = (props) => {
  return <DateTimeField {...props} />
}
