import type { EmailFieldServerComponent } from '@altenar/payload'
import type React from 'react'

import { EmailField } from '@altenar-payloadcms/ui'

export const CustomEmailFieldServer: EmailFieldServerComponent = ({
  clientField,
  path,
  schemaPath,
  permissions,
}) => {
  return (
    <EmailField field={clientField} path={path} schemaPath={schemaPath} permissions={permissions} />
  )
}
