/**
 * @file AttributesCollection.ts
 * @version 1.0.0
 * @description
 * Базовый справочник атрибутов для SRP/PDP:
 * - Управляет участием атрибутов в статичных ЧПУ (isInStaticUrl)
 * - Определяет порядок фасетов в URL (urlPriority)
 * - Хранит нормализованные сегменты для URL (urlSegment)
 * - Поддерживает перечислимые значения (options[]) и числовые диапазоны (buckets[])
 * - Имеет область применения (allowedDeals/allowedTypes) без жёстких связей
 * - Локализуемые метаданные (label/description), но URL — всегда латиницей
 */

import type { CollectionConfig } from 'payload'

export const AttributesCollection: CollectionConfig = {
    slug: 'attributes',
    labels: {
        singular: 'Атрибут',
        plural: 'Атрибуты',
    },
    admin: {
        useAsTitle: 'label',
        defaultColumns: [
            'key',
            'label',
            'urlSegment',
            'isInStaticUrl',
            'urlPriority',
            'dataType',
            'inputType',
        ],
        group: 'Справочники',
    },
    versions: false,
    access: {
        read: () => true,
        create: ({ req }) => Boolean(req.user && req.user.roles?.includes('admin')),
        update: ({ req }) => Boolean(req.user && req.user.roles?.includes('admin')),
        delete: ({ req }) => Boolean(req.user && req.user.roles?.includes('admin')),
    },
    timestamps: true,
    fields: [
        // Ключ-идентификатор атрибута в коде/индексации
        {
            name: 'key',
            type: 'text',
            label: 'Системный ключ',
            required: true,
            unique: true,
            admin: {
                description:
                    'Уникальный ключ атрибута для кода/индексов. Только латиница, цифры и дефисы.',
            },
            validate: (val: unknown) => {
                if (typeof val !== 'string' || !/^[a-z0-9-]{2,64}$/.test(val)) {
                    return 'Только латиница/цифры/дефис, 2–64 символа.'
                }
                return true
            },
        },

        // Локализуемые метки/описания (для админки и справки)
        {
            name: 'label',
            type: 'text',
            label: 'Название (локализуемое)',
            localized: true,
            required: true,
        },
        {
            name: 'description',
            type: 'textarea',
            label: 'Описание (локализуемое)',
            localized: true,
        },

        // Тип данных и тип ввода (управляют тем, какие поля ниже доступны)
        {
            name: 'dataType',
            type: 'select',
            label: 'Тип данных',
            options: [
                { label: 'enum (перечисление)', value: 'enum' },
                { label: 'number (число)', value: 'number' },
                { label: 'boolean (логический)', value: 'boolean' },
                { label: 'string (строка)', value: 'string' },
            ],
            required: true,
            defaultValue: 'enum',
        },
        {
            name: 'inputType',
            type: 'select',
            label: 'Тип ввода',
            options: [
                { label: 'select (одиночный выбор)', value: 'select' },
                { label: 'multiselect (мультивыбор)', value: 'multiselect' },
                { label: 'range (диапазон)', value: 'range' },
                { label: 'checkbox (галка)', value: 'checkbox' },
                { label: 'switch (переключатель)', value: 'switch' },
                { label: 'text (произвольная строка)', value: 'text' },
            ],
            required: true,
            defaultValue: 'select',
        },

        // Единицы измерения для number/range
        {
            name: 'unit',
            type: 'text',
            label: 'Единица измерения',
            admin: { condition: (_, siblingData) => ['number'].includes(siblingData?.dataType) },
        },

        // Перечислимые значения (для dataType=enum)
        {
            type: 'array',
            name: 'options',
            label: 'Варианты (для enum)',
            admin: { condition: (_, siblingData) => siblingData?.dataType === 'enum' },
            labels: { singular: 'Вариант', plural: 'Варианты' },
            fields: [
                {
                    name: 'value',
                    type: 'text',
                    label: 'Значение',
                    required: true,
                },
                {
                    name: 'segment',
                    type: 'text',
                    label: 'URL-сегмент (латиница, kebab-case)',
                    required: true,
                    admin: {
                        description: 'Например: with-balcony, new-building, sea-view',
                    },
                    validate: (val: unknown) => {
                        if (typeof val !== 'string' || !/^[a-z0-9-]{1,80}$/.test(val)) {
                            return 'Только латиница/цифры/дефис, 1–80 символов.'
                        }
                        return true
                    },
                },
                {
                    name: 'sort',
                    type: 'number',
                    label: 'Сортировка',
                    defaultValue: 0,
                },
            ],
        },

        // Бакеты для числовых диапазонов (для dataType=number и/или inputType=range)
        {
            type: 'array',
            name: 'buckets',
            label: 'Диапазоны (бакеты) для URL',
            admin: {
                condition: (_, siblingData) =>
                    siblingData?.dataType === 'number' || siblingData?.inputType === 'range',
                description:
                    'Задаёт дискретные интервалы для SEO-URL. Пример сегмента: price-100k-150k',
            },
            labels: { singular: 'Бакет', plural: 'Бакеты' },
            fields: [
                { name: 'from', type: 'number', label: 'От (включительно)' },
                { name: 'to', type: 'number', label: 'До (включительно)' },
                {
                    name: 'segment',
                    type: 'text',
                    label: 'URL-сегмент бакета (латиница, kebab-case)',
                    required: true,
                    validate: (val: unknown) => {
                        if (typeof val !== 'string' || !/^[a-z0-9-]{1,80}$/.test(val)) {
                            return 'Только латиница/цифры/дефис, 1–80 символов.'
                        }
                        return true
                    },
                },
            ],
        },

        // --- SEO и участие в статичных ЧПУ ---
        {
            name: 'isInStaticUrl',
            type: 'checkbox',
            label: 'Участвует в статичных ЧПУ (SRP)',
            defaultValue: false,
            admin: {
                description:
                    'Если включено, атрибут может входить в путь /[facets...] при генерации статичных кластеров.',
            },
        },
        {
            name: 'urlPriority',
            type: 'number',
            label: 'Приоритет в URL (меньше — раньше)',
            defaultValue: 100,
            admin: {
                description:
                    'Определяет порядок фасетов в пути. Рекомендуется шаг 10: 10, 20, 30…',
            },
        },
        {
            name: 'urlSegment',
            type: 'text',
            label: 'Базовый сегмент атрибута (латиница, kebab-case)',
            required: true,
            admin: {
                description:
                    'Например: price, rooms, with-balcony, year-built. Используется в сборке сегментов.',
            },
            validate: (val: unknown) => {
                if (typeof val !== 'string' || !/^[a-z0-9-]{2,64}$/.test(val)) {
                    return 'Только латиница/цифры/дефис, 2–64 символа.'
                }
                return true
            },
        },

        // Область применения (без жёстких связей на этом шаге)
        {
            name: 'allowedDeals',
            type: 'array',
            label: 'Допустимые сделки (slug-значения, латиница)',
            labels: { singular: 'Deal', plural: 'Deals' },
            fields: [
                {
                    name: 'deal',
                    type: 'text',
                    required: true,
                    admin: { description: 'Пример: buy, rent, daily, commercial-rent' },
                    validate: (val: unknown) => {
                        if (typeof val !== 'string' || !/^[a-z0-9-]{2,64}$/.test(val)) {
                            return 'Только латиница/цифры/дефис, 2–64 символа.'
                        }
                        return true
                    },
                },
            ],
        },
        {
            name: 'allowedTypes',
            type: 'array',
            label: 'Допустимые типы объектов (slug-значения, латиница)',
            labels: { singular: 'Type', plural: 'Types' },
            fields: [
                {
                    name: 'type',
                    type: 'text',
                    required: true,
                    admin: { description: 'Пример: apartment, house, land, office' },
                    validate: (val: unknown) => {
                        if (typeof val !== 'string' || !/^[a-z0-9-]{2,64}$/.test(val)) {
                            return 'Только латиница/цифры/дефис, 2–64 символа.'
                        }
                        return true
                    },
                },
            ],
        },

        // Техническое
        {
            name: 'isDeprecated',
            type: 'checkbox',
            label: 'Помечен как устаревший',
            defaultValue: false,
        },
    ],

    // Индексы: ускоряют выборки в билдере ЧПУ/фасетах
    indexes: [
        { fields: ['key'], unique: true },
        { fields: ['urlSegment'], unique: true },
        { fields: ['isInStaticUrl'] },
        { fields: ['urlPriority'] },
        { fields: ['dataType'] },
    ],
}

export default AttributesCollection
