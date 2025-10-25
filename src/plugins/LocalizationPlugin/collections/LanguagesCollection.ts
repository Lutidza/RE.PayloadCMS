/**
 * @file src/plugins/LocalizationPlugin/collections/LanguagesCollection.ts
 * @version 0.1.2 – 2025-10-25 13:25
 *
 * Коллекция Languages для управления доступными локалями.
 *
 * ОПИСАНИЕ:
 * - Храним перечень языков, доступных в системе.
 * - Эта коллекция является единственным источником правды о локалях,
 *   которые доступны редакторам контента и фронтенду.
 *
 * СТРУКТУРА:
 * - title: человекочитаемое имя языка ("English", "Русский", "ქართული")
 * - code: код локали ("en", "ru", "ka", "en-US" и т.д.)
 * - isDefault: глобальный язык по умолчанию
 * - status: текущее состояние языка (enabled / disabled)
 * - sortOrder: ручной порядок сортировки
 *
 * ВАЖНО:
 * - В этом файле ТОЛЬКО декларация коллекции.
 * - Никакой бизнес-логики, никаких валидаций, никаких access-прав.
 *   Валидации и бизнес-правила будут подключаться через хуки,
 *   вынесенные в отдельные файлы (hooks/, utils/).
 *
 * - Хук ensureSingleDefaultLocaleBeforeChange будет подключён на следующем шаге,
 *   но сам хук живёт в отдельном файле.
 */

import type { CollectionConfig } from 'payload';
//import { ensureSingleDefaultLocaleBeforeChange } from '@/plugins/LocalizationPlugin/hooks/ensureSingleDefaultLocaleBeforeChange';

export const LanguagesCollection: CollectionConfig = {
    slug: 'languages',
    labels: {
        singular: 'Language',
        plural: 'Languages',
    },

    admin: {
        useAsTitle: 'title',
        defaultColumns: ['title', 'code', 'status', 'isDefault', 'sortOrder', 'updatedAt'],
        description:
            'Manage available languages. Only one language can be marked as default.',
    },

    timestamps: true,

    /**
     * Поля коллекции.
     * Все тексты label / description — на английском.
     * Комментарии в коде — по-русски.
     */
    fields: [
        /**
         * @remarks
         * Человекочитаемое имя языка, например:
         * "English", "Русский", "ქართული".
         * Это поле используется в админке как заголовок записи.
         */
        {
            name: 'title',
            type: 'text',
            label: 'Language name',
            required: true,
            admin: {
                description:
                    'Human readable language name. Example: "English", "Русский", "ქართული".',
            },
        },

        /**
         * @remarks
         * Короткий код локали. Будет использоваться в URL,
         * в ключах переводов, в мультиязычных полях.
         * Примеры:
         *  - "en"
         *  - "ru"
         *  - "ka"
         *  - "en-US"
         */
        {
            name: 'code',
            type: 'text',
            label: 'Locale code',
            required: true,
            unique: true,
            index: true,
            admin: {
                description:
                    'Short locale code used in routing and content, e.g. "en", "ru", "ka", "en-US".',
            },
        },

        /**
         * @remarks
         * Флаг языка по умолчанию.
         * Мы будем обеспечивать, что одновременно только один язык в системе
         * может иметь isDefault = true.
         * Бизнес-логика этого правила вынесена в отдельный hook.
         */
        {
            name: 'isDefault',
            type: 'checkbox',
            label: 'Default language',
            defaultValue: false,
            admin: {
                description:
                    'Global default language. Only one language in the system can be default.',
            },
        },

        /**
         * @remarks
         * Статус языка. Раньше было checkbox enabled,
         * теперь делаем select ("enabled" | "disabled") по твоему требованию.
         * Поле выводим в сайдбаре.
         *
         * В будущем можем расширить список статусов без миграции типа поля.
         */
        {
            name: 'status',
            type: 'select',
            label: 'Status',
            required: true,
            defaultValue: 'enabled',
            options: [
                {
                    label: 'Enabled',
                    value: 'enabled',
                },
                {
                    label: 'Disabled',
                    value: 'disabled',
                },
            ],
            admin: {
                position: 'sidebar',
                description:
                    'Enabled languages are available to content editors and frontend.',
            },
        },

        /**
         * @remarks
         * Ручной приоритет языка.
         * Низкое число -> выше в списках.
         * Тоже выводим в сайдбар.
         */
        {
            name: 'sortOrder',
            type: 'number',
            label: 'Sort order',
            defaultValue: 100,
            admin: {
                position: 'sidebar',
                description:
                    'Lower number means higher priority in dropdowns and selectors.',
            },
        },
    ],

    /**
     * @remarks
     * Подключаем внешний хук жизненного цикла.
     * Сам файл хука будет предоставлен следующим шагом.
     *
     * Цель: гарантировать, что только один язык является isDefault=true.
     */
    hooks: {
        //beforeChange: [ensureSingleDefaultLocaleBeforeChange],
    },
};
