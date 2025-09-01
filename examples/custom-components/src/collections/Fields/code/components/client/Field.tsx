'use client'
import type { CodeFieldClientComponent } from '@altenar/payload'

import { CodeField } from '@altenar-payloadcms/ui'
import React from 'react'

export const CustomCodeFieldClient: CodeFieldClientComponent = (props) => {
  return <CodeField {...props} />
}
