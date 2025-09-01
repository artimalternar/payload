import { createServerFeature } from '../../../../utilities/createServerFeature.js'

export const TestRecorderFeature = createServerFeature({
  feature: {
    ClientFeature: '@altenar-payloadcms/richtext-lexical/client#TestRecorderFeatureClient',
  },
  key: 'testRecorder',
})
