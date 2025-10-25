/**
 * @file src/plugins/RealistPlugin/collections/Companies/CompaniesCollection.ts
 * @version 0.1.6 (2025-10-11)
 * @description Коллекция компаний для домена недвижимости.
 */

import type { CollectionConfig } from 'payload'
import {
    FixedToolbarFeature,
    HeadingFeature,
    HorizontalRuleFeature,
    InlineToolbarFeature,
    lexicalEditor
} from "@payloadcms/richtext-lexical";

import {
    MetaDescriptionField,
    MetaImageField,
    MetaTitleField,
    OverviewField,
    PreviewField,
} from '@payloadcms/plugin-seo/fields'

export const CompaniesCollection: CollectionConfig = {
    slug: 'companies',
    labels: { singular: 'Company', plural: 'Companies' },

    admin: {
        useAsTitle: 'title',
        group: 'Companies',
        defaultColumns: [
            'title',
            'legalForm',
            'verificationStatus',
            'status',
            'updatedAt',
        ],
    },

    fields: [
        {
            type: "tabs",
            tabs: [
                {
                    label: 'Information',
                    fields: [
                        {
                            type: "row",
                            fields: [
                                {
                                    name: 'legalForm',
                                    type: 'select',
                                    label: 'Legal Form',
                                    required: true,
                                    defaultValue: 'llc',
                                    options: [
                                        { label: 'LLC', value: 'llc' },
                                        { label: 'JSC', value: 'jsc' },
                                        { label: 'Sole Proprietor', value: 'sole' },
                                        { label: 'Nonprofit', value: 'npo' },
                                        { label: 'Cooperative', value: 'coop' },
                                        { label: 'Other', value: 'other' },
                                    ],
                                    admin: { width: '20%' },
                                },
                                {
                                    name: 'title',
                                    type: 'text',
                                    label: 'Company Name',
                                    required: true,
                                    admin: { width: '80%' },
                                },
                                {
                                    name: 'alias',
                                    type: 'text',
                                    label: 'URL Alias',
                                    required: true,
                                    admin: { width: '100%' },
                                },
                                {
                                    name: 'identificationCode',
                                    type: 'number',
                                    label: 'Identification Code',
                                    unique: true,
                                    required: true,
                                    admin: {
                                        width: '100%',
                                        description: 'Tax ID / Registration code (if available)'
                                    },
                                },

                            ],
                        },
                        {
                            name: 'companyType',
                            type: 'select',
                            label: 'Company Type',
                            required: true,
                            defaultValue: 'agency',
                            options: [
                                { label: 'Agency', value: 'agency' },
                                { label: 'Developer', value: 'developer' },
                            ],
                            hasMany: true,
                            admin: { width: '100%' },
                        },
                        {
                            name: 'market_segments_param',
                            label: 'Market Segments',
                            type: 'select',
                            options: [
                                { label: 'Residential Sales', value: 'residential-sales' },
                                { label: 'Residential Rentals', value: 'residential-rentals' },
                                { label: 'Commercial Sales', value: 'commercial-sales' },
                                { label: 'Commercial Rentals', value: 'commercial-rentals' },
                                { label: 'Property Management', value: 'property-management' },
                                { label: 'Vacation Rentals', value: 'vacation-rentals' },
                                { label: 'Industrial', value: 'industrial' },
                                { label: 'Land', value: 'land' },
                                { label: 'Other', value: 'other'
                                },
                            ],
                            hasMany: true,
                        },
                        {
                            name: 'property_types_param',
                            label: 'Property Types',
                            type: 'select',
                            options: [
                                { label: 'Apartment', value: 'apartment' },
                                { label: 'House', value: 'house' },
                                { label: 'Condo', value: 'condo' },
                                { label: 'Townhouse', value: 'townhouse' },
                                { label: 'Villa', value: 'villa' },
                                { label: 'Office', value: 'office' },
                                { label: 'Retail', value: 'retail' },
                                { label: 'Warehouse', value: 'warehouse' },
                                { label: 'Land', value: 'land' },
                                { label: 'Other', value: 'other' },
                            ],
                            hasMany: true,
                        },
                        {
                            name: 'service_types_param',
                            label: 'Service Types',
                            type: 'select',
                            options: [
                                { label: 'Buying', value: 'buying' },
                                { label: 'Selling', value: 'selling' },
                                { label: 'Renting', value: 'renting' },
                                { label: 'Leasing', value: 'leasing' },
                                { label: 'Property Management', value: 'property-management' },
                                { label: 'Consulting', value: 'consulting' },
                                { label: 'Valuation', value: 'valuation' },
                                { label: 'Other', value: 'other' },
                            ],
                            hasMany: true,
                        },
                        {
                            name: 'description',
                            label: 'Description',
                            type: 'richText',
                            editor: lexicalEditor({
                                features: ({ defaultFeatures }) => {
                                    return [
                                        ...defaultFeatures,
                                        HeadingFeature({ enabledHeadingSizes: ['h1', 'h2', 'h3', 'h4'] }),
                                        FixedToolbarFeature(),
                                        InlineToolbarFeature(),
                                        HorizontalRuleFeature(),
                                    ]
                                },
                            }),
                            required: false,
                            admin: {
                                description: 'Detailed description of the company, services, specialties, etc.'
                            }
                        },
                    ],
                },
                {
                    label: 'Contacts',
                    fields: [
                        {
                            name: 'phoneNumber',
                            type: 'text',
                            label: 'Phone Number',
                            required: true,
                            unique: true,
                            admin: { width: '33%' },
                        },
                        {
                            name: 'website_url',
                            type: 'text',
                            label: 'Website',
                            admin: {
                                description: 'Website (URL)',
                            },
                        },

                        {
                            name: 'facebook_url',
                            type: 'text',
                            label: 'Facebook URL',
                            admin: {
                                description: 'Facebook (URL)',
                            },
                        },
                        {
                            name: 'instagram_url',
                            type: 'text',
                            label: 'Instagram URL',
                            admin: {
                                description: 'Instagram (URL)',
                            },
                        },
                        {
                            name: 'city',
                            type: "select",
                            options: [
                                { label: 'Tbilisi', value: 'tbilisi' },
                                { label: 'Batumi', value: 'batumi' },
                                { label: 'Kutaisi', value: 'kutaisi' },
                                { label: 'Rustavi', value: 'rustavi' },
                            ],
                        },
                        {
                            name: 'address',
                            type: 'text',
                            label: 'Address',
                            localized: true,
                            admin: { description: 'Full address in a single line (optional)' },
                        },
                    ],
                },
                {
                    label: 'Media',
                    fields: [
                        {
                            name: 'logo',
                            type: 'upload',
                            label: 'Logo',
                            relationTo: 'logo-media',
                            admin: { width: '50%' },
                        },
                        {
                            name: 'companyCover',
                            type: 'upload',
                            label: 'Company Cover',
                            relationTo: 'media',
                            admin: { width: '50%' },
                        },
                    ],
                },
                {
                    name: 'meta',
                    label: 'SEO',
                    fields: [
                        OverviewField({
                            titlePath: 'meta.title',
                            descriptionPath: 'meta.description',
                            imagePath: 'meta.image',
                        }),
                        MetaTitleField({
                            hasGenerateFn: true,
                        }),
                        MetaImageField({
                            relationTo: 'media',
                        }),

                        MetaDescriptionField({}),
                        PreviewField({
                            // if the `generateUrl` function is configured
                            hasGenerateFn: true,

                            // field paths to match the target field for data
                            titlePath: 'meta.title',
                            descriptionPath: 'meta.description',
                        }),
                    ],
                },
            ],
        },
        {
            name: 'verificationStatus',
            type: 'select',
            label: 'Verification Status',
            required: true,
            defaultValue: 'pending',
            options: [
                { label: 'Pending', value: 'pending' },
                { label: 'Verified', value: 'verified' },
                { label: 'Rejected', value: 'rejected' },
            ],
            admin: {
                position: 'sidebar'
            },
        },
        {
            name: 'status',
            type: 'select',
            label: 'Status',
            required: true,
            defaultValue: 'active',
            options: [
                { label: 'Active', value: 'active' },
                { label: 'Inactive', value: 'inactive' },
                { label: 'Archived', value: 'archived' },
            ],
            admin: {
                position: 'sidebar'
            },
        },
    ],
}

export default CompaniesCollection
