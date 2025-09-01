'use client'
import type { JSONFieldLabelClientComponent } from '@altenar/payload'

import { FieldLabel } from '@altenar-payloadcms/ui'
import React from 'react'

export const CustomJSONFieldLabelClient: JSONFieldLabelClientComponent = ({ field, path }) => {
  return <FieldLabel label={field?.label || field?.name} path={path} required={field?.required} />
}
