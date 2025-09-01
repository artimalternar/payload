'use client'
import type { JSONFieldClientComponent } from '@altenar/payload'

import { JSONField } from '@altenar-payloadcms/ui'
import React from 'react'

export const CustomJSONFieldClient: JSONFieldClientComponent = (props) => {
  return <JSONField {...props} />
}
