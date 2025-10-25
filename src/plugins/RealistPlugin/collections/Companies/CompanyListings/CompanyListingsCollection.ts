import type { CollectionConfig } from 'payload'
import {
    MetaDescriptionField,
    MetaImageField,
    MetaTitleField,
    OverviewField,
    PreviewField,
} from '@payloadcms/plugin-seo/fields'

export const CompanyListingsCollection: CollectionConfig = {
    slug: 'company-listings',
    labels: { singular: 'Company Listing', plural: 'Company Listings' },

    admin: {
        useAsTitle: 'title',
        group: 'Companies',
        defaultColumns: ['title', 'slug', 'isPublished', 'updatedAt'],
    },

    access: {
        read: () => true,
    },

    fields: [
        {
            type: 'tabs',
            tabs: [
                {
                    label: 'Page',
                    fields: [
                        {
                            type: 'row',
                            fields: [
                                {
                                    name: 'title',
                                    type: 'text',
                                    label: 'Title',
                                    required: true,
                                    admin: { width: '60%' },
                                },
                                {
                                    name: 'slug',
                                    type: 'text',
                                    label: 'Slug',
                                    unique: true,
                                    required: true,
                                    admin: { width: '40%' },
                                },
                            ],
                        },

                        { name: 'h1', type: 'text', label: 'H1' },
                        { name: 'description', type: 'textarea', label: 'Description' },

                        {
                            type: 'row',
                            fields: [
                                {
                                    name: 'isPublished',
                                    type: 'checkbox',
                                    label: 'Published',
                                    defaultValue: false,
                                    admin: { width: '33%' },
                                },
                                {
                                    name: 'isHome',
                                    type: 'checkbox',
                                    label: 'Use as Home',
                                    defaultValue: false,
                                    admin: { width: '33%' },
                                },
                            ],
                        },

                        {
                            name: 'targetCollections',
                            type: 'select',
                            label: 'Target Collections',
                            hasMany: true,
                            defaultValue: ['companies'],
                            options: [
                                { label: 'Companies', value: 'companies' },
                            ],
                        },

                        {
                            name: 'listConfig',
                            type: 'group',
                            label: 'List Configuration',
                            fields: [
                                {
                                    type: 'row',
                                    fields: [
                                        {
                                            name: 'pageSize',
                                            type: 'number',
                                            label: 'Page Size',
                                            min: 1,
                                            max: 96,
                                            defaultValue: 12,
                                            admin: { width: '33%' },
                                        },
                                        {
                                            name: 'defaultSort',
                                            type: 'text',
                                            label: 'Default Sort',
                                            defaultValue: '-createdAt',
                                            admin: { width: '33%' },
                                        },
                                        {
                                            name: 'allowClientSort',
                                            type: 'checkbox',
                                            label: 'Allow Client Sort',
                                            defaultValue: true,
                                            admin: { width: '33%' },
                                        },
                                    ],
                                },
                                {
                                    name: 'defaultFilters',
                                    type: 'json',
                                    label: 'Default Filters (Where JSON)',
                                },
                            ],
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

export default CompanyListingsCollection
