import type { TextFieldServerComponent } from '@altenar/payload'

import { TextField } from '@altenar-payloadcms/ui'

export const CustomTextField: TextFieldServerComponent = ({ clientField, path }) => {
  return (
    <div id="custom-text-field">
      <TextField field={clientField} path={path as string} />
    </div>
  )
}
