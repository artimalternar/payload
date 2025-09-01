'use client'
import type { PointFieldClientComponent } from '@altenar/payload'

import { PointField } from '@altenar-payloadcms/ui'
import React from 'react'

export const CustomPointFieldClient: PointFieldClientComponent = (props) => {
  return <PointField {...props} />
}
