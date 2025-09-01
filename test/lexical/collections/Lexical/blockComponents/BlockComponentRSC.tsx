import type { BlocksFieldServerComponent } from '@altenar/payload'

import { BlockCollapsible } from '@altenar-payloadcms/richtext-lexical/client'
import React from 'react'

export const BlockComponentRSC: BlocksFieldServerComponent = (props) => {
  const { siblingData } = props

  return <BlockCollapsible>Data: {siblingData?.key ?? ''}</BlockCollapsible>
}
