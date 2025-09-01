'use client'
import type { AcceptedLanguages } from '@altenar-payloadcms/translations'
import type { ReactSelectOption } from '@altenar-payloadcms/ui'
import type { LanguageOptions } from '@altenar/payload'

import { ReactSelect, useTranslation } from '@altenar-payloadcms/ui'
import React from 'react'

export const LanguageSelector: React.FC<{
  languageOptions: LanguageOptions
}> = (props) => {
  const { languageOptions } = props

  const { i18n, switchLanguage } = useTranslation()

  return (
    <ReactSelect
      inputId="language-select"
      isClearable={false}
      onChange={async (option: ReactSelectOption<AcceptedLanguages>) => {
        await switchLanguage(option.value)
      }}
      options={languageOptions}
      value={languageOptions.find((language) => language.value === i18n.language)}
    />
  )
}
