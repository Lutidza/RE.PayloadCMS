/**
 * @file src/plugins/RealistPlugin/collections/Attributes/AttributeGroupsCollection.ts
 * @version 1.0.4
 * @description Attribute Groups with localized fields.
 * Notes:
 * - "title" and "description" are localized to support KA/EN/RU (or your locales).
 * - "slug" stays global (NOT localized) to ensure stable references and SEO-friendly links.
 * - Status is a select in the sidebar.
 */

import { slugField } from 'payload'
import type { CollectionConfig } from 'payload'

export const AttributeGroupsCollection: CollectionConfig = {
    slug: 'attribute-groups',
    labels: {
        singular: 'Attribute Group',
        plural: 'Attribute Groups',
    },
    admin: {
        group: 'Dictionaries',
        useAsTitle: 'title', // will display the value in the currently selected admin locale
        defaultColumns: ['slug', 'title', 'sortOrder', 'status'],
    },
    access: {
        read: () => true,
        create: ({ req }) => Boolean(req.user && req.user.roles?.includes('admin')),
        update: ({ req }) => Boolean(req.user && req.user.roles?.includes('admin')),
        delete: ({ req }) => Boolean(req.user && req.user.roles?.includes('admin')),
    },
    versions: false,
    timestamps: true,
    fields: [
        {
            name: 'title',
            type: 'text',
            label: 'Title',
            localized: true,
            required: true,
            admin: {
                description:
                    'Localized group title (e.g., KA/EN/RU). This value changes per locale.',
            },
        },

        // Keep slug GLOBAL (not localized) — stable technical identifier across locales
        slugField({
            position: undefined, // keep default placement as per Payload example
            // Do NOT set `localized: true` here — slug should be shared across locales
        }),

        {
            name: 'description',
            type: 'textarea',
            label: 'Description',
            localized: true,
            admin: {
                description:
                    'Localized description for editors. Shown per selected locale in the admin UI.',
            },
        },
        {
            name: 'sortOrder',
            type: 'number',
            label: 'Sort Order',
            defaultValue: 0,
            admin: {
                description: 'Controls ordering in admin lists. Lower values come first.',
            },
        },
        {
            name: 'status',
            type: 'select',
            label: 'Status',
            required: true,
            defaultValue: 'enabled',
            options: [
                { label: 'Enabled', value: 'enabled' },
                { label: 'Disabled', value: 'disabled' },
            ],
            admin: {
                description:
                    'Enabled groups are visible to editors and can be used in UI across locales.',
                position: 'sidebar',
            },
        },
    ],

    indexes: [
        { fields: ['slug'], unique: true }, // stable identifier across locales
        { fields: ['sortOrder'] },
        { fields: ['status'] },
    ],
}

export default AttributeGroupsCollection
