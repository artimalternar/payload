'use client'
import type { EmailFieldClientComponent } from '@altenar/payload'

import { EmailField } from '@altenar-payloadcms/ui'
import React from 'react'

export const CustomEmailFieldClient: EmailFieldClientComponent = (props) => {
  return <EmailField {...props} />
}
