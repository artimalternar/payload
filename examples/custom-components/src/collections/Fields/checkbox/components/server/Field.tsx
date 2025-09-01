import type { CheckboxFieldServerComponent } from '@altenar/payload'
import type React from 'react'

import { CheckboxField } from '@altenar-payloadcms/ui'

export const CustomCheckboxFieldServer: CheckboxFieldServerComponent = ({
  clientField,
  path,
  schemaPath,
  permissions,
}) => {
  return (
    <CheckboxField
      field={clientField}
      path={path}
      schemaPath={schemaPath}
      permissions={permissions}
    />
  )
}
