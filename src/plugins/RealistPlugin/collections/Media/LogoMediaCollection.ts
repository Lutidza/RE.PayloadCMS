/**
 * @file src/plugins/RealistPlugin/collections/Media/LogoMediaCollection.ts
 * @version 0.1.6 (2025-10-11)
 */

import type { CollectionConfig } from 'payload'

import path from 'path'

export const LogoMediaCollection: CollectionConfig = {
    admin: {
        group: 'Media',
    },
    slug: 'logo-media',
    access: {
        read: () => true,
    },
    upload: {
        imageSizes: [
            {
                name: 'thumbnail',
                width: 280,
                height: undefined,
                position: 'center',
                fit: 'contain',
            }
        ],
        bulkUpload: false,
        mimeTypes: ['image/webp', 'image/png', 'image/jpeg', 'image/avif'],
        formatOptions: { format: 'webp' },
        staticDir: path.resolve(process.cwd(), 'public', 'media', 'LogoMedia'),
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
}

export default LogoMediaCollection
