'use client'
import type { BlocksFieldClientComponent } from '@altenar/payload'

import { BlocksField } from '@altenar-payloadcms/ui'
import React from 'react'

export const CustomBlocksFieldClient: BlocksFieldClientComponent = (props) => {
  return <BlocksField {...props} />
}
