'use client'
import type { RadioFieldClientComponent } from '@altenar/payload'

import { RadioGroupField } from '@altenar-payloadcms/ui'
import React from 'react'

export const CustomRadioFieldClient: RadioFieldClientComponent = (props) => {
  return <RadioGroupField {...props} />
}
