'use client'
import type { NumberFieldClientComponent } from '@altenar/payload'

import { NumberField } from '@altenar-payloadcms/ui'
import React from 'react'

export const CustomNumberFieldClient: NumberFieldClientComponent = (props) => {
  return <NumberField {...props} />
}
