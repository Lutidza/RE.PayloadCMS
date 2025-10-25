/**
 * @file src/plugins/RealistPlugin/collections/Landings/LandingsCollection.ts
 * @version 1.0.2 – 2025-10-14
 *
 * Коллекция "Landings" (лендинги) для шаблонов страниц-списков.
 * Упрощённая модель: без локализации и без хуков.
 * Поле targetCollections — это список slug целевых коллекций (не relationship).
 */

import type { CollectionConfig } from 'payload'

export const LandingsCollection: CollectionConfig = {
    slug: 'landings',
    labels: {
        singular: 'Лендинг',
        plural: 'Лендинги',
    },
    admin: {
        useAsTitle: 'title',
        defaultColumns: ['title', 'slug', 'isPublished', 'updatedAt'],
        description:
            'Шаблоны страниц-списков с SEO, заголовками и перечнем целевых коллекций.',
        group: 'Контент',
    },
    versions: {
        drafts: true,
    },
    timestamps: true,

    access: {
        read: () => true,
        create: ({ req }) =>
            Boolean(req.user?.roles?.includes?.('admin') || req.user?.collection === 'users'),
        update: ({ req }) =>
            Boolean(req.user?.roles?.includes?.('admin') || req.user?.collection === 'users'),
        delete: ({ req }) =>
            Boolean(req.user?.roles?.includes?.('admin') || req.user?.collection === 'users'),
    },

    fields: [
        /** Идентификация и адресация */
        {
            type: 'row',
            fields: [
                {
                    name: 'title',
                    type: 'text',
                    required: true,
                    label: 'Название лендинга',
                },
                {
                    name: 'slug',
                    type: 'text',
                    required: true,
                    unique: true,
                    label: 'Slug',
                    admin: {
                        description: 'URL-часть. Заполняется вручную.',
                    },
                },
            ],
        },

        /** Заголовок H1 для страниц-списков */
        {
            name: 'h1',
            type: 'text',
            label: 'Заголовок H1 для списка',
            required: true,
        },

        /** Описание страницы */
        {
            name: 'description',
            type: 'richText',
            label: 'Описание',

        },

        /** Перечень целевых коллекций по slug (не документы) */
        {
            name: 'targetCollections',
            type: 'select',
            label: 'Целевые коллекции (slug)',
            hasMany: true,
            required: true,
            admin: {
                description:
                    'Выберите, с какими коллекциями должен работать лендинг. Здесь выбираются именно коллекции, а не их элементы.',
            },
            // TODO: перечисли реальные слаги ваших коллекций; сейчас минимум для старта
            options: [
                { label: 'Agencies', value: 'agencies' },
                // { label: 'Companies', value: 'companies' },
                // { label: 'Properties', value: 'properties' },
                // { label: 'Agents', value: 'agents' },
                // { label: 'Developers', value: 'developers' },
            ],
        },

        /** Конфигурация листинга */
        {
            type: 'group',
            name: 'listConfig',
            label: 'Конфигурация списка',
            fields: [
                {
                    type: 'row',
                    fields: [
                        {
                            name: 'pageSize',
                            type: 'number',
                            label: 'Элементов на странице',
                            min: 1,
                            max: 100,
                            defaultValue: 12,
                            required: true,
                        },
                        {
                            name: 'allowClientSort',
                            type: 'checkbox',
                            label: 'Разрешить смену сортировки на фронте',
                            defaultValue: true,
                        },
                    ],
                },
                {
                    name: 'defaultSort',
                    type: 'select',
                    label: 'Сортировка по умолчанию',
                    defaultValue: '-createdAt',
                    options: [
                        { label: 'Новые сверху (createdAt desc)', value: '-createdAt' },
                        { label: 'Старые сверху (createdAt asc)', value: 'createdAt' },
                        { label: 'Заголовок A→Z (title asc)', value: 'title' },
                        { label: 'Заголовок Z→A (title desc)', value: '-title' },
                    ],
                },
                {
                    name: 'defaultFilters',
                    type: 'json',
                    label: 'Фильтры по умолчанию (JSON)',
                    admin: {
                        description:
                            'Структура в формате payload.where. Пример: {"and":[{"isPublished":{"equals":true}}]}',
                    },
                },
            ],
        },

        /** SEO / Meta */
        {
            type: 'group',
            name: 'meta',
            label: 'SEO метаданные',
            fields: [
                {
                    name: 'metaTitle',
                    type: 'text',
                    label: 'Meta Title',
                },
                {
                    name: 'metaDescription',
                    type: 'textarea',
                    label: 'Meta Description',
                    maxLength: 300,
                },
                {
                    name: 'metaImage',
                    type: 'upload',
                    relationTo: 'media', // заменим при необходимости на вашу медиа-коллекцию
                    label: 'Meta Image (OG/Twitter)',
                },
                {
                    type: 'row',
                    fields: [
                        {
                            name: 'noindex',
                            type: 'checkbox',
                            label: 'noindex',
                            defaultValue: false,
                        },
                        {
                            name: 'nofollow',
                            type: 'checkbox',
                            label: 'nofollow',
                            defaultValue: false,
                        },
                    ],
                },
            ],
        },

        /** Публикация */
        {
            name: 'isPublished',
            type: 'checkbox',
            label: 'Опубликовано',
            defaultValue: false,
            required: true,
        },
    ],
}

export default LandingsCollection
