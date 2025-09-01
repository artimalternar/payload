import LinkImport from 'next/link.js'
import React from 'react'

// As this is the demo project, we import our dependencies from the `src` directory.

const Link = 'default' in LinkImport ? LinkImport.default : LinkImport

// In your projects, you can import as follows:
// import { MinimalTemplate } from '@altenar/payload/components/templates';
// import { Button } from '@altenar/payload/components/elements';
// import { useConfig } from '@altenar/payload/components/utilities';

import type { AdminViewServerProps } from '@altenar/payload'

import { MinimalTemplate } from '@altenar-payloadcms/next/templates'
import { Button } from '@altenar-payloadcms/ui'

import { customViewPath } from '../../../shared.js'
import './index.scss'

const baseClass = 'custom-minimal-view'

export function CustomMinimalView({ initPageResult }: AdminViewServerProps) {
  const {
    req: {
      payload: {
        config: {
          routes: { admin: adminRoute },
        },
      },
    },
  } = initPageResult

  return (
    <MinimalTemplate className={baseClass}>
      <div className={`${baseClass}__content`}>
        <h1>Custom Admin View</h1>
        <p>Here is a custom admin view that was added in the Payload config.</p>
        <div className={`${baseClass}__controls`}>
          <div className="custom-view__controls">
            <Button buttonStyle="secondary" el="link" Link={Link} to={`${adminRoute}`}>
              Go to Dashboard
            </Button>
            &nbsp; &nbsp; &nbsp;
            <Button
              buttonStyle="secondary"
              el="link"
              Link={Link}
              to={`${adminRoute}/${customViewPath}`}
            >
              Go to Custom View
            </Button>
          </div>
        </div>
      </div>
    </MinimalTemplate>
  )
}
