'use client'
import type { RelationshipFieldClientComponent } from '@altenar/payload'

import { RelationshipField } from '@altenar-payloadcms/ui'
import React from 'react'

export const CustomRelationshipFieldClient: RelationshipFieldClientComponent = (props) => {
  return <RelationshipField {...props} />
}
