/**
 * @file src/plugins/SimplePlugin/index.SimplePlugin.ts
 * @version 1.0.1 – 2025-10-22 21:56
 *
 * @description
 * Индекс тестового плагина SimplePlugin в корректной форме для Payload v3:
 * плагин — это callback (Plugin), принимающий существующий конфиг и возвращающий модифицированный.
 * Здесь мы **расширяем** список collections проекта, добавляя `simpleCategories`,
 * не теряя уже объявленные коллекции.
 *
 * Изменения в v1.0.1:
 * - Переведён на форму callback-плагина `(incomingConfig) => Config`, как требует Payload v3.
 * - Коллекция добавляется через spread к `incomingConfig.collections`, ничего не перетирая.
 */

import type { Config, Plugin } from 'payload'
import { SimpleCategoriesCollection } from './collections/Categories/CategoriesCollection'
import AttributesCollection from "@/plugins/SimplePlugin/collections/Attributes/AttributesCollection";
import AttributeGroupsCollection from "@/plugins/SimplePlugin/collections/Attributes/AttributeGroupsCollection";

/**
 * Фабрика плагина SimplePlugin.
 *
 * @returns Plugin — функция, принимающая исходный Config и возвращающая расширенный Config.
 *
 * @remarks
 * - Никаких хуков не добавляем (согласно текущему этапу).
 * - Плагин только добавляет коллекцию `simpleCategories` к уже существующим коллекциям проекта.
 * - Строго соблюдаем best practices Payload v3: не создаём новый конфиг "с нуля",
 *   а модифицируем входящий.
 *
 * @example
 * ```ts
 * // payload.config.ts
 * import { buildConfig } from 'payload'
 * import SimplePlugin from './src/plugins/SimplePlugin/index.SimplePlugin'
 *
 * export default buildConfig({
 *   // ... ваш конфиг
 *   plugins: [
 *     SimplePlugin(), // ← добавит коллекцию simpleCategories к существующим
 *   ],
 * })
 * ```
 */
export function SimplePlugin(): Plugin {
    /**
     * Реальный плагин — callback, расширяющий входящий конфиг.
     * @param incomingConfig Текущий конфиг проекта (уже с вашими коллекциями)
     * @returns Новый конфиг, в котором массив collections расширен `simpleCategories`
     */
    const plugin: Plugin = (incomingConfig: Config): Config => {
        // Безопасно расширяем массив collections, не перезаписывая существующие.
        const collections = [
            ...(incomingConfig.collections ?? []),
            SimpleCategoriesCollection,
            AttributesCollection,
            AttributeGroupsCollection,
        ]

        // Возвращаем новый объект конфига с добавленной коллекцией.
        const config: Config = {
            ...incomingConfig,
            collections,
        }

        return config
    }

    return plugin
}

export default SimplePlugin
