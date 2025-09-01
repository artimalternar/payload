'use client'
import type { CheckboxFieldLabelClientComponent } from '@altenar/payload'

import { FieldLabel } from '@altenar-payloadcms/ui'
import React from 'react'

export const CustomCheckboxFieldLabelClient: CheckboxFieldLabelClientComponent = ({
  field,
  path,
}) => {
  return <FieldLabel label={field?.label || field?.name} path={path} required={field?.required} />
}
