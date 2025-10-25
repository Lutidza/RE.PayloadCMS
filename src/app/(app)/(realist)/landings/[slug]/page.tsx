/**
 * @file src/app/(app)/(realist)/landings/[slug]/page.tsx
 * @version 1.4.0 – 2025-10-15 00:05
 * @description Лендинг агентств: современный список + фильтр (City, Market_segments, Property_types, Service_types).
 *
 * Изменения в 1.4.0:
 * - Добавлен серверный фильтр над списком агентств (GET форма, SSR).
 * - Поля фильтра: city (text), marketSegments (multi), propertyTypes (multi), serviceTypes (multi).
 * - Опции для multi-select собираются из БД (уникальные значения по соответствующим полям).
 * - Where формируется корректно: объединяем фильтры лендинга (defaultFilters) и пользовательские фильтры.
 */

import React from 'react'
import type { Metadata } from 'next'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import type { Where, CollectionSlug } from 'payload'

export const dynamic = 'force-dynamic'

/* ────────────────────────────────────────────────────────────────────────────
   Настройки слугов связанных коллекций
   ──────────────────────────────────────────────────────────────────────────── */
const LISTINGS_COLLECTION = 'listings' as const
const AGENTS_COLLECTION   = 'agents'   as const

/** Ключи связи с агентством в объявлениях/агентах */
const AGENCY_RELATION_KEYS = ['agency', 'agencyId', 'agencyRef'] as const

type SearchParams = { [key: string]: string | string[] | undefined }
type PageProps = {
    params: Promise<{ slug: string }>
    searchParams: Promise<SearchParams>
}

/* ===== Типы/утилиты ===== */
type UploadImage = {
    url?: string
    filename?: string
    sizes?: Record<string, { url: string }>
}

type AgencyDoc = {
    id: string | number
    slug?: string
    title?: string
    logo?: UploadImage | null
    companyCover?: UploadImage | null
    status?: 'active' | 'inactive' | 'archived'
    city?: string
    street?: string
    address?: string
    updatedAt?: string
    createdAt?: string
    // фильтруемые поля (предполагаем массивы select)
    market_segments?: string[] | null
    property_types?: string[] | null
    service_types?: string[] | null
    phoneNumber?: string
    legalForm?: 'llc' | 'jsc' | 'sole' | 'npo' | 'coop' | 'other'
}

function getImgUrl(img?: UploadImage | null, size?: string) {
    if (!img) return undefined
    if (size && img.sizes?.[size]?.url) return img.sizes[size].url
    return img.url || img.filename
}

function fmtNum(n: number | undefined) {
    if (typeof n !== 'number') return '0'
    return n.toLocaleString('ru-RU')
}

function unique<T>(arr: T[]): T[] {
    return Array.from(new Set(arr))
}

/* ── запросы счётчиков и аватаров ─────────────────────────────────────────── */
async function countListings(payload: any, agencyId: string | number): Promise<number> {
    for (const key of AGENCY_RELATION_KEYS) {
        try {
            const res = await payload.find({
                collection: LISTINGS_COLLECTION as unknown as CollectionSlug,
                where: { [key]: { equals: agencyId } },
                page: 1,
                limit: 1,
                depth: 0,
                draft: false,
                overrideAccess: true,
                select: { id: true },
            })
            if (typeof res?.totalDocs === 'number') return res.totalDocs
        } catch { /* try next */ }
    }
    return 0
}

type AgentsPreview = { avatars: string[]; count: number }
async function queryAgentsPreview(payload: any, agencyId: string | number, limit = 3): Promise<AgentsPreview> {
    for (const key of AGENCY_RELATION_KEYS) {
        try {
            const res = await payload.find({
                collection: AGENTS_COLLECTION as unknown as CollectionSlug,
                where: { [key]: { equals: agencyId } },
                page: 1,
                limit,
                depth: 1,
                draft: false,
                overrideAccess: true,
                select: { id: true, photo: true },
            })
            const avatars: string[] = (res?.docs ?? [])
                .map((d: any) => getImgUrl(d?.photo as UploadImage, 'thumbnail') || getImgUrl(d?.photo as UploadImage))
                .filter(Boolean) as string[]
            return { avatars, count: res?.totalDocs ?? avatars.length }
        } catch { /* try next */ }
    }
    return { avatars: [], count: 0 }
}

/* ── SVG и мелкие элементы ───────────────────────────────────────────────── */
const ArrowIcon = () => (
    <svg viewBox="0 0 24 24" className="h-5 w-5 opacity-70" aria-hidden><path d="M5 12h12m0 0-4-4m4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
)
const HomeIcon = () => (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden><path d="M4 11.5 12 5l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-8.5Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
)
const UsersIcon = () => (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden><path d="M16 14a4 4 0 1 1 4 4M2 18a6 6 0 0 1 12 0m-2-8a4 4 0 1 1-8 0" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
)
const LocationIcon = () => (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden><path d="M12 21s7-4.35 7-10a7 7 0 1 0-14 0c0 5.65 7 10 7 10Z M12 11a2 2 0 1 1 0-4 2 2 0 0 1 0 4Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
)

/* ── Сниппет агентства (дизайн из макета) ────────────────────────────────── */
function AgencySnippet({
                           item,
                           listings,
                           agents,
                       }: {
    item: AgencyDoc
    listings: number
    agents: AgentsPreview
}) {
    const cover = getImgUrl(item.companyCover, 'card') || getImgUrl(item.companyCover)
    const logo = getImgUrl(item.logo, 'thumbnail') || getImgUrl(item.logo)
    const title = item.title || 'Без названия'
    const href = `/agencies/${item.slug ?? item.id}`
    const location = [item.city, item.street].filter(Boolean).join(', ') || item.address || ''

    const extra = Math.max(0, (agents.count || 0) - agents.avatars.length)

    return (
        <article className="overflow-hidden rounded-2xl border bg-background shadow-sm ring-1 ring-black/5 transition hover:shadow-md">
            {/* Cover */}
            <div className="relative aspect-[16/10] w-full bg-muted">
                {cover ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={cover} alt={title} className="h-full w-full object-cover" draggable="false" />
                ) : (
                    <div className="flex h-full w-full items-center justify-center text-sm text-muted-foreground">No cover</div>
                )}
                {/* logo */}
                <div className="absolute -bottom-6 left-6 h-14 w-14 overflow-hidden rounded-full border-2 border-background bg-background shadow">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src={
                            logo ||
                            'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width=\\"56\\" height=\\"56\\"><rect width=\\"100%\\" height=\\"100%\\" fill=\\"#e2e8f0\\"/></svg>'
                        }
                        alt="Logo"
                        className="h-full w-full object-cover"
                        draggable="false"
                    />
                </div>
            </div>

            {/* Body */}
            <div className="px-6 pb-5 pt-8">
                {/* Title + arrow */}
                <div className="mb-1 flex items-center justify-between gap-3">
                    <h3 className="line-clamp-1 text-lg font-semibold leading-tight">
                        <a href={href} className="hover:underline">{title}</a>
                    </h3>
                    <a href={href} className="rounded-full p-1 hover:bg-muted" aria-label="Открыть">
                        <ArrowIcon />
                    </a>
                </div>

                {/* Location */}
                {location ? (
                    <p className="text-sm text-muted-foreground">{location}</p>
                ) : <div className="h-5" />}

                {/* Agents preview row */}
                <div className="mt-3 flex items-center gap-2">
                    <div className="flex -space-x-2">
                        {agents.avatars.slice(0, 3).map((src, i) => (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                                key={i}
                                src={src}
                                alt="Agent"
                                className="h-8 w-8 rounded-full border-2 border-background object-cover"
                                draggable="false"
                            />
                        ))}
                        {extra > 0 && (
                            <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-background bg-muted text-xs font-semibold">
                                +{extra}
                            </div>
                        )}
                    </div>
                </div>

                {/* Footer metrics */}
                <div className="mt-4 flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                        <HomeIcon />
                        <span><span className="font-medium text-foreground">{fmtNum(listings)}</span> Listings</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                        <UsersIcon />
                        <span><span className="font-medium text-foreground">{fmtNum(agents.count)}</span> Agents</span>
                    </div>
                </div>
            </div>
        </article>
    )
}

/* ===================== Вспомогательные ===================== */
function asWhere(input: unknown): Where | undefined {
    if (input && typeof input === 'object') return input as Where
    return undefined
}

function toArray(v: string | string[] | undefined): string[] {
    if (!v) return []
    return Array.isArray(v) ? v.filter(Boolean) : v.split(',').map(s => s.trim()).filter(Boolean)
}

/**
 * Сбор уникальных значений для опций фильтра из коллекции агентств.
 * Запрашиваем только нужные поля, ограничение 500 элементов на страницу (регулируемо).
 */
async function getFilterOptions(payload: any): Promise<{
    cities: string[]
    marketSegments: string[]
    propertyTypes: string[]
    serviceTypes: string[]
}> {
    const res = await payload.find({
        collection: 'agencies',
        page: 1,
        limit: 500,
        depth: 0,
        draft: false,
        overrideAccess: true,
        select: {
            city: true,
            market_segments: true,
            property_types: true,
            service_types: true,
        },
    })

    const cities: string[] = []
    const marketSegments: string[] = []
    const propertyTypes: string[] = []
    const serviceTypes: string[] = []

    for (const d of res.docs as any[]) {
        if (d?.city) cities.push(String(d.city))
        if (Array.isArray(d?.market_segments)) marketSegments.push(...d.market_segments.map(String))
        if (Array.isArray(d?.property_types)) propertyTypes.push(...d.property_types.map(String))
        if (Array.isArray(d?.service_types)) serviceTypes.push(...d.service_types.map(String))
    }

    return {
        cities: unique(cities).sort(),
        marketSegments: unique(marketSegments).sort(),
        propertyTypes: unique(propertyTypes).sort(),
        serviceTypes: unique(serviceTypes).sort(),
    }
}

/* ===================== Metadata ===================== */
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params
    const payload = await getPayload({ config: configPromise })

    const landingRes = await payload.find({
        collection: 'landings',
        limit: 1,
        where: { and: [{ slug: { equals: slug } }, { isPublished: { equals: true } }] },
        draft: false,
    })

    const doc = landingRes.docs[0] as any
    if (!doc) return { title: 'Лендинг не найден' }

    const title = doc?.meta?.metaTitle || doc?.title || 'Лендинг'
    const description = doc?.meta?.metaDescription
    const noindex = !!doc?.meta?.noindex
    const nofollow = !!doc?.meta?.nofollow
    const robots = `${noindex ? 'noindex' : 'index'}, ${nofollow ? 'nofollow' : 'follow'}`
    const metaImage = doc?.meta?.metaImage

    return {
        title,
        description,
        robots,
        openGraph: {
            title,
            description,
            images: metaImage ? [{ url: metaImage?.url || metaImage?.filename || '' }] : undefined,
        },
    }
}

/* ===================== Страница ===================== */
export default async function LandingPage({ params, searchParams }: PageProps) {
    const { slug } = await params
    const sp = await searchParams
    const payload = await getPayload({ config: configPromise })

    // 1) Лендинг
    const landingRes = await payload.find({
        collection: 'landings',
        limit: 1,
        where: { and: [{ slug: { equals: slug } }, { isPublished: { equals: true } }] },
        draft: false,
    })
    const landing = landingRes.docs[0] as any
    if (!landing) {
        return (
            <div className="container mx-auto px-4 py-10">
                <h1 className="text-2xl font-semibold">Лендинг не найден</h1>
                <p className="mt-2 text-sm text-muted-foreground">Проверьте URL или статус публикации записи в админке.</p>
            </div>
        )
    }

    const h1 = landing?.h1 || landing?.title || 'Список'
    const pageSize = Number(landing?.listConfig?.pageSize ?? 12)
    const defaultSort: string = landing?.listConfig?.defaultSort ?? '-createdAt'
    const allowClientSort: boolean = Boolean(landing?.listConfig?.allowClientSort ?? true)
    const defaultFilters = asWhere(landing?.listConfig?.defaultFilters)

    // 2) Целевая коллекция
    const boundCollections = (Array.isArray(landing?.targetCollections) ? landing.targetCollections : []) as unknown as CollectionSlug[]
    const requestedCollection = typeof sp.collection === 'string' ? (sp.collection as unknown as CollectionSlug) : undefined
    const effectiveCollection: CollectionSlug | undefined =
        requestedCollection && boundCollections.includes(requestedCollection) ? requestedCollection : boundCollections[0]

    if (!effectiveCollection) {
        return (
            <div className="container mx-auto px-4 py-10">
                <h1 className="text-3xl font-bold">{h1}</h1>
                <div className="mt-4 rounded-xl border p-6 text-sm text-muted-foreground">
                    Для этого лендинга не выбраны целевые коллекции. Укажите их в поле <b>«Целевые коллекции (slug)»</b>.
                </div>
            </div>
        )
    }

    // 3) Пагинация/сортировка
    const page = Math.max(1, Number(sp.page ?? 1))
    const sort = allowClientSort && typeof sp.sort === 'string' && sp.sort.length > 0 ? (sp.sort as string) : defaultSort

    // 4) Пользовательские фильтры (GET → Where)
    const cityQP            = typeof sp.city === 'string' ? sp.city.trim() : ''
    const marketQP          = toArray(sp.marketSegments)
    const propertyTypesQP   = toArray(sp.propertyTypes)
    const serviceTypesQP    = toArray(sp.serviceTypes)

    const userFilter: Where | undefined = effectiveCollection === 'agencies'
        ? {
            and: [
                cityQP ? { city: { like: cityQP } } : {},
                marketQP.length
                    ? { or: marketQP.map(v => ({ market_segments:  { contains: v } })) }
                    : {},
                propertyTypesQP.length
                    ? { or: propertyTypesQP.map(v => ({ property_types: { contains: v } })) }
                    : {},
                serviceTypesQP.length
                    ? { or: serviceTypesQP.map(v => ({ service_types:  { contains: v } })) }
                    : {},
            ].filter(Boolean) as any,
        }
        : undefined

    // Итоговый where = (defaultFilters AND userFilter)
    const where: Where | undefined =
        defaultFilters && userFilter
            ? { and: [defaultFilters, userFilter] }
            : (defaultFilters || userFilter || undefined)

    // 5) Поля
    const baseSelect = { title: true, slug: true, updatedAt: true, createdAt: true } as const
    const agenciesSelect = {
        ...baseSelect,
        logo: true,
        companyCover: true,
        status: true,
        city: true,
        street: true,
        address: true,
        market_segments: true,
        property_types: true,
        service_types: true,
    } as const
    const select = effectiveCollection === 'agencies' ? (agenciesSelect as any) : (baseSelect as any)

    // 6) Запрос списка
    let docs: any[] = []
    let totalPages = 0
    try {
        const itemsRes = await payload.find({
            collection: effectiveCollection,
            where,
            page,
            limit: pageSize,
            sort,
            draft: false,
            overrideAccess: true,
            select,
            depth: 1,
        })
        docs = itemsRes.docs
        totalPages = itemsRes.totalPages
    } catch {
        const fallback = await payload.find({
            collection: effectiveCollection,
            page,
            limit: pageSize,
            sort,
            draft: false,
            overrideAccess: true,
            select,
            depth: 1,
        })
        docs = fallback.docs
        totalPages = fallback.totalPages
    }

    // 7) Опции для фильтра (из БД)
    const filterOptions = effectiveCollection === 'agencies'
        ? await getFilterOptions(payload)
        : { cities: [], marketSegments: [], propertyTypes: [], serviceTypes: [] }

    // 8) Для агентств подтянем счётчики и аватарки
    let enriched: Array<{ item: AgencyDoc; listings: number; agents: AgentsPreview }> = []
    if (effectiveCollection === 'agencies' && docs.length) {
        enriched = await Promise.all(
            docs.map(async (raw) => {
                const id = (raw?.id ?? raw?._id) as string | number
                const [listings, agents] = await Promise.all([
                    countListings(payload, id),
                    queryAgentsPreview(payload, id, 3),
                ])
                return { item: raw as AgencyDoc, listings, agents }
            })
        )
    }

    // Текущие выбранные значения (для sticky состояния формы)
    const selected = {
        city: cityQP,
        marketSegments: new Set(marketQP),
        propertyTypes: new Set(propertyTypesQP),
        serviceTypes: new Set(serviceTypesQP),
    }

    return (
        <div className="container mx-auto px-4 py-10">
            <header className="mb-6">
                <h1 className="text-3xl font-bold">{h1}</h1>
            </header>

            {/* ─────────────── Панель фильтров (SSR, без клиентских хендлеров) ─────────────── */}
            {effectiveCollection === 'agencies' && (
                <form method="GET" className="mb-6 rounded-2xl border bg-background/60 p-3 shadow-sm ring-1 ring-black/5">
                    <div className="flex flex-col gap-3 md:flex-row md:items-center md:gap-4">
                        {/* City */}
                        <label className="flex min-w-[220px] items-center gap-2 rounded-xl border px-3 py-2">
                            <LocationIcon />
                            <input
                                type="text"
                                name="city"
                                defaultValue={selected.city}
                                placeholder="City"
                                className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                            />
                        </label>

                        {/* Market segments */}
                        <label className="flex items-center gap-2 rounded-xl border px-3 py-2">
                            <span className="text-sm text-muted-foreground">Market segments</span>
                            <select
                                name="marketSegments"
                                multiple
                                className="max-w-[280px] bg-transparent text-sm outline-none"
                            >
                                {filterOptions.marketSegments.map((opt) => (
                                    <option key={opt} value={opt} selected={selected.marketSegments.has(opt)}>
                                        {opt}
                                    </option>
                                ))}
                            </select>
                        </label>

                        {/* Property types */}
                        <label className="flex items-center gap-2 rounded-xl border px-3 py-2">
                            <span className="text-sm text-muted-foreground">Property types</span>
                            <select
                                name="propertyTypes"
                                multiple
                                className="max-w-[280px] bg-transparent text-sm outline-none"
                            >
                                {filterOptions.propertyTypes.map((opt) => (
                                    <option key={opt} value={opt} selected={selected.propertyTypes.has(opt)}>
                                        {opt}
                                    </option>
                                ))}
                            </select>
                        </label>

                        {/* Service types */}
                        <label className="flex items-center gap-2 rounded-xl border px-3 py-2">
                            <span className="text-sm text-muted-foreground">Service types</span>
                            <select
                                name="serviceTypes"
                                multiple
                                className="max-w-[280px] bg-transparent text-sm outline-none"
                            >
                                {filterOptions.serviceTypes.map((opt) => (
                                    <option key={opt} value={opt} selected={selected.serviceTypes.has(opt)}>
                                        {opt}
                                    </option>
                                ))}
                            </select>
                        </label>

                        {/* скрытый collection для стабильности */}
                        <input type="hidden" name="collection" value={String(effectiveCollection)} />

                        <div className="ml-auto flex items-center gap-2">
                            <a
                                href={`?collection=${encodeURIComponent(effectiveCollection)}`}
                                className="rounded-xl border px-4 py-2 text-sm hover:bg-muted"
                            >
                                Сбросить
                            </a>
                            <button
                                type="submit"
                                className="rounded-xl bg-rose-500 px-4 py-2 text-sm font-medium text-white hover:bg-rose-500/90"
                            >
                                Найти
                            </button>
                        </div>
                    </div>

                    {/* Подсказка по мультивыбору */}
                    <p className="mt-2 text-xs text-muted-foreground">
                        Для множественного выбора удерживайте Ctrl/Cmd.
                    </p>
                </form>
            )}

            {/* Сортировка (по желанию) */}
            {allowClientSort && (
                <div className="mb-4 flex items-center gap-3">
                    <span className="text-sm text-muted-foreground">Сортировать:</span>
                    <a className={`text-sm underline-offset-4 hover:underline ${sort === '-createdAt' ? 'font-semibold' : ''}`} href={`?collection=${encodeURIComponent(effectiveCollection)}&page=1&sort=-createdAt`}>Новые</a>
                    <a className={`text-sm underline-offset-4 hover:underline ${sort === 'createdAt' ? 'font-semibold' : ''}`} href={`?collection=${encodeURIComponent(effectiveCollection)}&page=1&sort=createdAt`}>Старые</a>
                    <a className={`text-sm underline-offset-4 hover:underline ${sort === 'title' ? 'font-semibold' : ''}`} href={`?collection=${encodeURIComponent(effectiveCollection)}&page=1&sort=title`}>A→Z</a>
                    <a className={`text-sm underline-offset-4 hover:underline ${sort === '-title' ? 'font-semibold' : ''}`} href={`?collection=${encodeURIComponent(effectiveCollection)}&page=1&sort=-title`}>Z→A</a>
                </div>
            )}

            {/* GRID: 4 в ряд на десктопе */}
            {docs?.length ? (
                <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
                    {effectiveCollection === 'agencies'
                        ? enriched.map(({ item, listings, agents }) => (
                            <li key={String(item.id)}>
                                <AgencySnippet item={item} listings={listings} agents={agents} />
                            </li>
                        ))
                        : docs.map((raw: any) => {
                            const href =
                                typeof raw?.slug === 'string' && raw.slug.length > 0
                                    ? `/${String(effectiveCollection)}/${raw.slug}`
                                    : undefined
                            return (
                                <li key={raw.id} className="rounded-2xl border p-4 transition hover:shadow-md">
                                    <div className="text-base font-semibold">
                                        {href ? <a href={href} className="hover:underline">{raw?.title || raw?.name || `#${raw?.id}`}</a> : (raw?.title || raw?.name || `#${raw?.id}`)}
                                    </div>
                                    <div className="mt-3 text-xs text-muted-foreground">
                                        Обновлено: {new Date(raw?.updatedAt || raw?.createdAt).toLocaleString()}
                                    </div>
                                </li>
                            )
                        })}
                </ul>
            ) : (
                <div className="rounded-xl border p-6 text-sm text-muted-foreground">
                    Нет элементов для отображения в коллекции <b>{effectiveCollection}</b>.
                </div>
            )}

            {/* Пагинация */}
            {totalPages > 1 && (
                <nav className="mt-8 flex items-center gap-2">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                        <a
                            key={p}
                            href={`?collection=${encodeURIComponent(effectiveCollection)}&page=${p}${
                                typeof sort === 'string' ? `&sort=${encodeURIComponent(sort)}` : ''
                            }${selected.city ? `&city=${encodeURIComponent(selected.city)}` : ''}`}
                            className={`rounded-md border px-3 py-1 text-sm ${p === page ? 'bg-muted font-semibold' : 'hover:bg-muted'}`}
                        >
                            {p}
                        </a>
                    ))}
                </nav>
            )}
        </div>
    )
}
