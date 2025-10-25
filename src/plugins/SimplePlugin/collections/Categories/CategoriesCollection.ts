/**
 * @file src/plugins/SimplePlugin/collections/Categories/CategoriesCollection.ts
 * @version 1.0.0 – 2025-10-22 21:24
 *
 * @description
 * Простейшая коллекция категорий (для тестового плагина SimplePlugin) без хуков.
 * Минимальные поля по аналогии с типичными «компаниями»:
 *  - title : обязательный заголовок
 *  - alias : строковый алиас (чпу), уникальный, вводится вручную (без автогенерации)
 *  - parent : ссылка на родительскую категорию (self-relation), опционально
 *  - description : опциональное текстовое описание
 *
 * Важно:
 *  - Никаких хуков: slug/alias не генерируется автоматически, fullPath отсутствует.
 *  - Логика вложенности на этом шаге не реализуется; поле parent — только для структуры данных.
 *
 * Последние изменения (v1.0.0):
 *  - Создана минимальная коллекция без хуков с required-полями title и alias.
 *  - Добавлено поле parent (self-relation) для будущей вложенности.
 *  - Установлены базовые access-правила и admin-настройки (useAsTitle, колонки).
 */

import type { CollectionConfig } from 'payload'

/**
 * Коллекция простых категорий без хуков.
 * @remarks
 *  - slug коллекции: 'simpleCategories'
 *  - Используется как часть тестового плагина SimplePlugin.
 *  - На следующих шагах возможно добавление индексов/валидаторов/резолверов без изменения базового контракта полей.
 *
 * @see будущие шаги:
 *  - Добавить индексы БД, если потребуется производительность по alias/parent.
 *  - Добавить серверные резолверы/репозитории (без хуков) для фронта.
 *  - Внедрить логику роутинга и минимальные страницы предпросмотра.
 */
export const SimpleCategoriesCollection: CollectionConfig = {
    slug: 'simpleCategories',
    admin: {
        useAsTitle: 'title',
        defaultColumns: ['title', 'alias', 'parent', 'updatedAt'],
        group: 'Simple Plugin',
    },
    access: {
        /**
         * @returns Разрешаем чтение всем для простоты тестирования.
         */
        read: () => true,
        /**
         * @returns Разрешаем создание всем (на этапе теста). В проде — ужесточить.
         */
        create: () => true,
        /**
         * @returns Разрешаем обновление всем (на этапе теста). В проде — ужесточить.
         */
        update: () => true,
        /**
         * @returns Разрешаем удаление всем (на этапе теста). В проде — ужесточить.
         */
        delete: () => true,
    },
    timestamps: true,
    versions: false,
    /**
     * Поля коллекции: без хуков, только декларация схемы.
     */
    fields: [
        /**
         * Заголовок категории.
         * @example "Одежда"
         */
        {
            name: 'title',
            label: 'Название',
            type: 'text',
            required: true,
            localized: true,
        },

        /**
         * Алиас категории (ЧПУ), вводится вручную.
         * Требование уникальности на уровне коллекции.
         * @example "odezhda"
         */
        {
            name: 'alias',
            label: 'Алиас (ЧПУ)',
            type: 'text',
            required: true,
            unique: true,
            admin: {
                description:
                    'Строка ЧПУ. Вводится вручную. На этом этапе автогенерация/нормализация не используется.',
            },
        },

        /**
         * Родительская категория (self-relation).
         * На данном шаге — только хранение связи, без расчёта производных полей.
         */
        {
            name: 'parent',
            label: 'Родительская категория',
            type: 'relationship',
            relationTo: 'simpleCategories',
            hasMany: false,
            required: false,
            admin: {
                position: 'sidebar',
            },
        },

        /**
         * Опциональное описание.
         */
        {
            name: 'description',
            label: 'Описание',
            type: 'textarea',
            required: false,
        },
    ],
}

export default SimpleCategoriesCollection
