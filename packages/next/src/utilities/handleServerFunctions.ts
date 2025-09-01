import type { ServerFunction, ServerFunctionHandler } from '@altenar/payload'

import { copyDataFromLocaleHandler } from '@altenar-payloadcms/ui/rsc'
import { buildFormStateHandler } from '@altenar-payloadcms/ui/utilities/buildFormState'
import { buildTableStateHandler } from '@altenar-payloadcms/ui/utilities/buildTableState'
import { getFolderResultsComponentAndDataHandler } from '@altenar-payloadcms/ui/utilities/getFolderResultsComponentAndData'
import { schedulePublishHandler } from '@altenar-payloadcms/ui/utilities/schedulePublishHandler'

import { renderDocumentHandler } from '../views/Document/handleServerFunction.js'
import { renderDocumentSlotsHandler } from '../views/Document/renderDocumentSlots.js'
import { renderListHandler } from '../views/List/handleServerFunction.js'
import { initReq } from './initReq.js'

const serverFunctions: Record<string, ServerFunction> = {
  'copy-data-from-locale': copyDataFromLocaleHandler,
  'form-state': buildFormStateHandler,
  'get-folder-results-component-and-data': getFolderResultsComponentAndDataHandler,
  'render-document': renderDocumentHandler,
  'render-document-slots': renderDocumentSlotsHandler,
  'render-list': renderListHandler,
  'schedule-publish': schedulePublishHandler,
  'table-state': buildTableStateHandler,
}

export const handleServerFunctions: ServerFunctionHandler = async (args) => {
  const { name: fnKey, args: fnArgs, config: configPromise, importMap } = args

  const { req } = await initReq({
    configPromise,
    importMap,
    key: 'RootLayout',
  })

  const augmentedArgs: Parameters<ServerFunction>[0] = {
    ...fnArgs,
    importMap,
    req,
  }

  const fn = serverFunctions[fnKey]

  if (!fn) {
    throw new Error(`Unknown Server Function: ${fnKey}`)
  }

  return fn(augmentedArgs)
}
