/**
 * @file /companies/[slug] — CompanyListings: заголовок + список элементов целевой коллекции.
 * URL: /companies/<alias>
 */

import React from 'react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import type { Where, CollectionSlug } from 'payload'

export const dynamic = 'force-dynamic'

type PageProps = {
    // в вашем проекте params/searchParams приходят как Promise
    params: Promise<{ slug: string }>
    searchParams: Promise<Record<string, string | string[] | undefined>>
}

/* ─────────── SEO ─────────── */
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params
    const payload = await getPayload({ config: configPromise })

    const res = await payload.find({
        collection: 'company-listings',
        where: { and: [{ slug: { equals: slug } }, { isPublished: { equals: true } }] },
        limit: 1,
        draft: false,
        overrideAccess: true,
        depth: 0,
        select: { title: true, h1: true, description: true, meta: true },
    })

    const doc = res.docs[0] as any
    if (!doc) return { title: 'Список не найден' }

    const title = doc?.meta?.title || doc?.h1 || doc?.title || 'Company listing'
    const description = doc?.meta?.description || doc?.description
    const og = doc?.meta?.image ? [{ url: doc.meta.image.url || doc.meta.image.filename }] : undefined

    return {
        title,
        description,
        openGraph: { title, description, images: og },
        robots: {
            index: !doc?.meta?.noindex,
            follow: !doc?.meta?.nofollow,
        },
    }
}

/* ─────────── Page ─────────── */
export default async function CompanyListingPage({ params, searchParams }: PageProps) {
    const { slug } = await params
    const sp = await searchParams
    const payload = await getPayload({ config: configPromise })

    // 1) Документ листинга
    const listingRes = await payload.find({
        collection: 'company-listings',
        where: { and: [{ slug: { equals: slug } }, { isPublished: { equals: true } }] },
        limit: 1,
        draft: false,
        overrideAccess: true,
        depth: 0,
        select: {
            title: true,
            h1: true,
            description: true,
            targetCollections: true, // select hasMany (array of strings)
            listConfig: true,
        },
    })

    const listing = listingRes.docs[0] as any
    if (!listing) return notFound()

    const h1 = listing?.h1 || listing?.title || 'Company listing'

    // 2) Целевая коллекция (берём первую)
    const targets: string[] = Array.isArray(listing?.targetCollections) ? listing.targetCollections : []
    const effectiveCollection = (targets[0] || 'companies') as CollectionSlug

    // 3) Пагинация/сортировка из настроек листинга
    const page = Math.max(1, Number(sp.page ?? 1))
    const pageSize = Math.max(1, Math.min(96, Number(listing?.listConfig?.pageSize ?? 12)))
    const sort =
        typeof listing?.listConfig?.defaultSort === 'string' && listing.listConfig.defaultSort.length > 0
            ? listing.listConfig.defaultSort
            : '-createdAt'
    const defaultFilters =
        listing?.listConfig?.defaultFilters && typeof listing.listConfig.defaultFilters === 'object'
            ? (listing.listConfig.defaultFilters as Where)
            : undefined

    // 4) Документы целевой коллекции
    const itemsRes = await payload.find({
        collection: effectiveCollection,
        where: defaultFilters,
        page,
        limit: pageSize,
        sort,
        draft: false,
        overrideAccess: true,
        depth: 1,
        select: { id: true, slug: true, title: true, name: true, updatedAt: true, createdAt: true } as any,
    })

    const items = itemsRes.docs as any[]

    return (
        <div className="container mx-auto px-4 py-10">
            <header className="mb-6">
                <h1 className="text-3xl font-bold">{h1}</h1>
            </header>

            {items.length ? (
                <ul className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
                    {items.map((it) => {
                        const title = it?.title || it?.name || `#${it?.id}`
                        const href =
                            typeof it?.slug === 'string' && it.slug.length > 0
                                ? `/${String(effectiveCollection)}/${it.slug}`
                                : `/${String(effectiveCollection)}/${String(it?.id)}`
                        return (
                            <li key={String(it.id)} className="rounded-xl border p-4 hover:shadow-sm transition">
                                <a href={href} className="text-base font-medium hover:underline">
                                    {title}
                                </a>
                                <div className="mt-1 text-xs text-muted-foreground">
                                    Обновлено: {new Date(it?.updatedAt || it?.createdAt).toLocaleString()}
                                </div>
                            </li>
                        )
                    })}
                </ul>
            ) : (
                <div className="rounded-xl border p-6 text-sm text-muted-foreground">
                    Элементы не найдены в коллекции <b>{String(effectiveCollection)}</b>.
                </div>
            )}

            {itemsRes.totalPages > 1 && (
                <nav className="mt-8 flex items-center gap-2">
                    {Array.from({ length: itemsRes.totalPages }, (_, i) => i + 1).map((p) => (
                        <a
                            key={p}
                            href={`?page=${p}`}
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
