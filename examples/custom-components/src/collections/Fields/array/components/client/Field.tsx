'use client'
import type { ArrayFieldClientComponent } from '@altenar/payload'

import { ArrayField } from '@altenar-payloadcms/ui'
import React from 'react'

export const CustomArrayFieldClient: ArrayFieldClientComponent = (props) => {
  return <ArrayField {...props} />
}
