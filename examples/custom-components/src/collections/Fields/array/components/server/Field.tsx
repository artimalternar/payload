import type { ArrayFieldServerComponent } from '@altenar/payload'
import type React from 'react'

import { ArrayField } from '@altenar-payloadcms/ui'

export const CustomArrayFieldServer: ArrayFieldServerComponent = ({
  clientField,
  path,
  schemaPath,
  permissions,
}) => {
  return (
    <ArrayField field={clientField} path={path} schemaPath={schemaPath} permissions={permissions} />
  )
}
