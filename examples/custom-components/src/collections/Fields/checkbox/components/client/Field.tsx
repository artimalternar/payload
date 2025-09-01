'use client'
import type { CheckboxFieldClientComponent } from '@altenar/payload'

import { CheckboxField } from '@altenar-payloadcms/ui'
import React from 'react'

export const CustomCheckboxFieldClient: CheckboxFieldClientComponent = (props) => {
  return <CheckboxField {...props} />
}
