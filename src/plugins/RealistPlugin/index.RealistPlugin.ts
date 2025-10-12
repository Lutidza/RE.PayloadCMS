/**
 * @file src/plugins/RealistPlugin/index.RealistPlugin.ts
 * @version 0.3.2 (2025-10-11)
 * @description Индекс плагина RealistPlugin: регистрирует коллекции домена недвижимости.
 */

import type { Plugin } from 'payload'

// Коллекции плагина
import { CompaniesCollection } from './collections/Companies/CompaniesCollection'
import { UIMediaCollection } from './collections/Media/UIMediaCollection'
import LogoMediaCollection from '@/plugins/RealistPlugin/collections/Media/LogoMediaCollection'
// import { PropertiesCollection } from './collections/Properties/PropertiesCollection'
// import { AgentsCollection } from './collections/Agents/AgentsCollection'

export const RealistPlugin = (): Plugin => {
    return (baseConfig) => {
        // Коллекции, уже объявленные в конфиге проекта
        const configCollections = baseConfig.collections ?? []

        // Коллекции, добавляемые плагином
        const pluginCollections = [
            CompaniesCollection,
            UIMediaCollection,
            LogoMediaCollection,
            // PropertiesCollection,
            // AgentsCollection,
        ]

        return {
            ...baseConfig,
            collections: [...configCollections, ...pluginCollections],
        }
    }
}

export { CompaniesCollection /*, PropertiesCollection, AgentsCollection */ }
export default RealistPlugin
