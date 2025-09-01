import type { NumberFieldServerComponent } from '@altenar/payload'
import type React from 'react'

import { NumberField } from '@altenar-payloadcms/ui'

export const CustomNumberFieldServer: NumberFieldServerComponent = ({
  clientField,
  path,
  schemaPath,
  permissions,
}) => {
  return (
    <NumberField
      field={clientField}
      path={path}
      schemaPath={schemaPath}
      permissions={permissions}
    />
  )
}
