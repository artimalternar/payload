'use client'
import type { TextFieldClientComponent } from '@altenar/payload'

import { useField } from '@altenar-payloadcms/ui'

export const RenderTracker: TextFieldClientComponent = ({ path }) => {
  useField({ path })
  console.count('Renders') // eslint-disable-line no-console
  return null
}
