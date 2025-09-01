import type { AdminViewProps } from '@altenar/payload'

import { MinimalTemplate } from '@altenar-payloadcms/next/templates'
import { Gutter } from '@altenar-payloadcms/ui'
import React from 'react'

export const CustomMinimalRootView: React.FC<AdminViewProps> = () => {
  return (
    <MinimalTemplate>
      <Gutter>
        <h1>Custom Minimal Root View</h1>
        <br />
        <p>This view uses the Minimal Template.</p>
      </Gutter>
    </MinimalTemplate>
  )
}
