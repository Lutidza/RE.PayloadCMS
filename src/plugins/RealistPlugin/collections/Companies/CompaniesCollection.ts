/**
 * @file src/plugins/RealistPlugin/collections/Companies/CompaniesCollection.ts
 * @version 0.1.6 (2025-10-11)
 * @description Коллекция компаний для домена недвижимости (модель без ACL/хуков).
 */

import type { CollectionConfig } from 'payload'
import  { LogoMediaCollection } from '@/plugins/RealistPlugin/collections/Media/LogoMediaCollection'
import { UIMediaCollection } from '@/plugins/RealistPlugin/collections/Media/UIMediaCollection'

export const CompaniesCollection: CollectionConfig = {
    slug: 'companies',
    labels: { singular: 'Company', plural: 'Companies' },

    admin: {
        useAsTitle: 'companyName',
        group: 'Real Estate',
        defaultColumns: [
            'companyName',
            'companyType',
            'legalForm',
            'verificationStatus',
            'status',
            'updatedAt',
        ],
    },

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
            admin: { width: '33%' },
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
                { label: 'Property Management', value: 'management' },
                { label: 'Broker', value: 'broker' },
                { label: 'Owner', value: 'owner' },
                { label: 'Other', value: 'other' },
            ],
            admin: { width: '33%' },
        },
        {
            name: 'legalName',
            type: 'text',
            label: 'Legal Name',
            localized: true,
            admin: { width: '50%' },
        },
        {
            name: 'companyName',
            type: 'text',
            label: 'Company Name',
            required: true,
            unique: true,
            localized: true,
            admin: { width: '50%' },
        },
        {
            name: 'identificationCode',
            type: 'number',
            label: 'Identification Code',
            unique: true,
            required: true,
            admin: {
                description: 'Tax ID / Registration code (if available)'
            },
        },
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
        {
            name: 'description',
            type: 'textarea',
            label: 'Description',
            localized: true,
        },

        {
            name: 'phoneNumber',
            type: 'text',
            label: 'Phone Number',
            required: true,
            unique: true,
            admin: { width: '33%' },
        },
        {
            name: 'city',
            type: 'text',
            label: 'City',
            localized: true,
            admin: { width: '33%' },
        },
        {
            name: 'street',
            type: 'text',
            label: 'Street',
            localized: true,
            admin: { width: '33%' },
        },

        {
            name: 'address',
            type: 'text',
            label: 'Address',
            localized: true,
            admin: { description: 'Full address in a single line (optional)' },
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
