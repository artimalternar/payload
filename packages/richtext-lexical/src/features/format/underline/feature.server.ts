import { createServerFeature } from '../../../utilities/createServerFeature.js'

export const UnderlineFeature = createServerFeature({
  feature: {
    ClientFeature: '@altenar-payloadcms/richtext-lexical/client#UnderlineFeatureClient',
  },
  key: 'underline',
})
