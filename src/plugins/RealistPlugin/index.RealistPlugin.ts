/**
 * @file src/plugins/RealistPlugin/index.RealistPlugin.ts
 * @version 0.3.2 (2025-10-11)
 * @description Индекс плагина RealistPlugin: регистрирует коллекции домена недвижимости.
 */

import type { Plugin } from 'payload'

// Коллекции плагина
import { CompanyListingsCollection } from './collections/Companies/CompanyListings/CompanyListingsCollection'
import { CompaniesCollection } from './collections/Companies/Companies/CompaniesCollection'
import { UIMediaCollection } from './collections/Media/UIMediaCollection'
import LogoMediaCollection from '@/plugins/RealistPlugin/collections/Media/LogoMediaCollection'
import { AgenciesCollection }  from '@/plugins/RealistPlugin/collections/Companies/Agencies/AgenciesCollection'
import { LandingsCollection } from '@/plugins/RealistPlugin/collections/Landings/LandingsCollection'
import { CompanyCategoriesCollection } from "@/plugins/RealistPlugin/collections/Companies/Categories/CompanyCategoriesCollection";

export const RealistPlugin = (): Plugin => {
    return (baseConfig) => {
        // Коллекции, уже объявленные в конфиге проекта
        const configCollections = baseConfig.collections ?? []

        // Коллекции, добавляемые плагином
        const pluginCollections = [
            CompanyCategoriesCollection,
            CompanyListingsCollection,
            CompaniesCollection,
            UIMediaCollection,
            LogoMediaCollection,
            AgenciesCollection,
            LandingsCollection,
        ]

        return {
            ...baseConfig,
            collections: [...configCollections, ...pluginCollections],
        }
    }
}

export { CompaniesCollection /*, PropertiesCollection, AgentsCollection */ }
export default RealistPlugin
