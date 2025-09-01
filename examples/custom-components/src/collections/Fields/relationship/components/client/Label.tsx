'use client'
import type { RelationshipFieldLabelClientComponent } from '@altenar/payload'

import { FieldLabel } from '@altenar-payloadcms/ui'
import React from 'react'

export const CustomRelationshipFieldLabelClient: RelationshipFieldLabelClientComponent = ({
  field,
  path,
}) => {
  return <FieldLabel label={field?.label || field?.name} path={path} required={field?.required} />
}
