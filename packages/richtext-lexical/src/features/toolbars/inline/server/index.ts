import { createServerFeature } from '../../../../utilities/createServerFeature.js'

export const InlineToolbarFeature = createServerFeature({
  feature: {
    ClientFeature: '@altenar-payloadcms/richtext-lexical/client#InlineToolbarFeatureClient',
  },
  key: 'toolbarInline',
})
