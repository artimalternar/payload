import { createServerFeature } from '../../../utilities/createServerFeature.js'

export const SuperscriptFeature = createServerFeature({
  feature: {
    ClientFeature: '@altenar-payloadcms/richtext-lexical/client#SuperscriptFeatureClient',
  },
  key: 'superscript',
})
