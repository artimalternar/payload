'use client'

import type { DocumentViewClientProps } from '@altenar/payload'

import { DefaultEditView } from '@altenar-payloadcms/ui'
import React from 'react'

export const EditView: React.FC<DocumentViewClientProps> = (props) => {
  return <DefaultEditView {...props} />
}
