import type { CodeFieldServerComponent } from '@altenar/payload'
import type React from 'react'

import { CodeField } from '@altenar-payloadcms/ui'

export const CustomCodeFieldServer: CodeFieldServerComponent = ({
  clientField,
  path,
  schemaPath,
  permissions,
}) => {
  return (
    <CodeField field={clientField} path={path} schemaPath={schemaPath} permissions={permissions} />
  )
}
