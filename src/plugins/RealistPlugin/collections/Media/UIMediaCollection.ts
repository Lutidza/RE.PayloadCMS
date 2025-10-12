/**
 * @file src/plugins/RealistPlugin/collections/Companies/CompaniesCollection.ts
 * @version 0.1.6 (2025-10-11)
 */

import type { CollectionConfig } from 'payload'

import path from 'path'
import { fileURLToPath } from 'url'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export const UIMediaCollection: CollectionConfig = {
    admin: {
        group: 'Content',
    },
    slug: 'ui-media',
    access: {
        read: () => true,
    },
    fields: [
        {
            name: 'alt',
            type: 'text',
            defaultValue: 'alt text',
            admin: {
                hidden: true,
            }
        },
    ],
    upload: {
        staticDir: path.resolve(dirname, '@/public/media/UIMedia'),
    },
}

export default UIMediaCollection
