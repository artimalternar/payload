import type { TextareaFieldServerComponent } from '@altenar/payload'
import type React from 'react'

import { TextareaField } from '@altenar-payloadcms/ui'

export const CustomTextareaFieldServer: TextareaFieldServerComponent = ({
  clientField,
  path,
  schemaPath,
  permissions,
}) => {
  return (
    <TextareaField
      field={clientField}
      path={path}
      schemaPath={schemaPath}
      permissions={permissions}
    />
  )
}
