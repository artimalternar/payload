import type { FilterOptions } from '@altenar/payload'

import { getTenantFromCookie } from '@altenar-payloadcms/plugin-multi-tenant/utilities'

export const userFilterOptions: FilterOptions = ({ req }) => {
  const selectedTenant = getTenantFromCookie(req.headers, req.payload.db.defaultIDType)
  if (!selectedTenant) {
    return false
  }

  return {
    'tenants.tenant': {
      equals: selectedTenant,
    },
  }
}
