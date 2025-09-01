import type { RadioFieldServerComponent } from '@altenar/payload'
import type React from 'react'

import { RadioGroupField } from '@altenar-payloadcms/ui'

export const CustomRadioFieldServer: RadioFieldServerComponent = ({
  clientField,
  path,
  schemaPath,
  permissions,
}) => {
  return (
    <RadioGroupField
      field={clientField}
      path={path}
      schemaPath={schemaPath}
      permissions={permissions}
    />
  )
}
