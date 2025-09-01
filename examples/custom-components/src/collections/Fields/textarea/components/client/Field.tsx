'use client'
import type { TextareaFieldClientComponent } from '@altenar/payload'

import { TextareaField } from '@altenar-payloadcms/ui'
import React from 'react'

export const CustomTextareaFieldClient: TextareaFieldClientComponent = (props) => {
  return <TextareaField {...props} />
}
