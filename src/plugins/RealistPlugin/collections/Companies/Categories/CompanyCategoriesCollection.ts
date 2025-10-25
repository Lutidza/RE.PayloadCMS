/**
 * @file src/plugins/RealistPlugin/collections/Companies/Categories/CompanyCategoriesCollection.ts
 * @version 0.1.2 (2025-10-22)
 * @description Коллекция категорий компаний с минимальным набором полей и SEO-вкладкой по стандарту Payload.
 */

import type { CollectionConfig } from 'payload'
import {
    MetaDescriptionField,
    MetaImageField,
    MetaTitleField,
    OverviewField,
    PreviewField,
} from '@payloadcms/plugin-seo/fields'

export const CompanyCategoriesCollection: CollectionConfig = {
    slug: 'company-categories',
    labels: {
        singular: 'Company Category',
        plural: 'Company Categories',
    },
    admin: {
        useAsTitle: 'title',
        defaultColumns: ['title', 'parentCategory', 'updatedAt'],
        group: 'Companies',
    },
    versions: false,
    timestamps: true,

    access: {
        read: () => true,
    },

    fields: [
        {
            type: 'tabs',
            tabs: [
                {
                    label: 'Details',
                    fields: [
                        {
                            name: 'title',
                            type: 'text',
                            label: 'Title',
                            required: true,
                        },
                        {
                            name: 'alias',
                            type: 'text',
                            label: 'Alias',
                            unique: true,
                            index: true,
                            admin: {
                                description: 'URL-friendly alias (kebab-case), entered manually.',
                            },
                        },
                        {
                            name: 'fullTitle',
                            type: 'text',
                            label: 'Full Title',
                        },
                        {
                            name: 'description',
                            type: 'textarea',
                            label: 'Description',
                        },
                        {
                            name: 'parentCategory',
                            type: 'relationship',
                            label: 'Parent Category',
                            relationTo: 'company-categories',
                            hasMany: false,
                            admin: {
                                allowCreate: false,
                                position: 'sidebar',
                                description: 'Select a parent category if applicable.',
                            },
                        },
                    ],
                },
                {
                    label: 'SEO',
                    fields: [
                        {
                            name: 'meta',
                            label: 'SEO',
                            type: 'group',
                            fields: [
                                OverviewField({
                                    titlePath: 'meta.title',
                                    descriptionPath: 'meta.description',
                                    imagePath: 'meta.image',
                                }),
                                MetaTitleField({ hasGenerateFn: true }),
                                MetaImageField({ relationTo: 'media' }),
                                MetaDescriptionField({}),
                                PreviewField({
                                    hasGenerateFn: true,
                                    titlePath: 'meta.title',
                                    descriptionPath: 'meta.description',
                                }),
                            ],
                        },
                    ],
                },
            ],
        },
    ],
}

export default CompanyCategoriesCollection
