import type { ServerSideEditViewProps } from '@altenar/payload'

import { Gutter } from '@altenar-payloadcms/ui'
import React from 'react'

export const CustomTabEditView: React.FC<ServerSideEditViewProps> = () => {
  return (
    <Gutter>
      <h1>Custom Tab Edit View</h1>
    </Gutter>
  )
}
