'use client'
import type { ArrayFieldClientComponent } from '@altenar/payload'

import { ArrayField } from '@altenar-payloadcms/ui'

export const CustomArrayField: ArrayFieldClientComponent = (props) => {
  return (
    <div id="custom-array-field">
      <ArrayField {...props} />
    </div>
  )
}
