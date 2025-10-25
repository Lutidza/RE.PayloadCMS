/**
 * @file src/app/(app)/(realist)/agencies/[slug]/page.tsx
 * @description Карточка агентства (Payload v3): устойчивый поиск по ID → identificationCode → title; richText; актуальные поля контактов.
 * @version 2.1.0
 */

import React from 'react'
import type { Metadata } from 'next'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { notFound } from 'next/navigation'

export const dynamic = 'force-dynamic'

type PageProps = {
    params: Promise<{ slug: string }>
}

/* ======================== Типы и утилиты ======================== */

type UploadImage =
    | {
    url?: string
    filename?: string
    mimeType?: string
    sizes?: Record<string, { url: string }>
}
    | number
    | null
    | undefined

type AgencyDoc = {
    id: string | number
    title?: string
    description?: unknown // richText (Lexical)
    logo?: UploadImage
    companyCover?: UploadImage
    verificationStatus?: 'pending' | 'verified' | 'rejected'
    status?: 'active' | 'inactive' | 'archived'
    legalForm?: 'llc' | 'jsc' | 'sole' | 'npo' | 'coop' | 'other'
    phoneNumber?: string
    city?: string
    street?: string
    address?: string
    identificationCode?: number | string
    updatedAt?: string
    createdAt?: string
    // контакты из вашей схемы
    website_url?: string
    facebook_url?: string
    instagram_url?: string
}

function isObject(v: unknown): v is Record<string, any> {
    return !!v && typeof v === 'object' && !Array.isArray(v)
}

/** Плэйн-текст из Payload richText (Lexical) */
function richTextToPlain(input: unknown, limit = 1200): string {
    if (!input) return ''
    if (typeof input === 'string') return input
    if (!isObject(input)) return ''
    const root = (input as any).root
    const out: string[] = []
    function walk(node: any) {
        if (!node) return
        if (typeof node.text === 'string') out.push(node.text)
        const children = Array.isArray(node.children) ? node.children : []
        for (const ch of children) walk(ch)
    }
    if (isObject(root)) walk(root)
    const text = out.join(' ').replace(/\s+/g, ' ').trim()
    return text.length > limit ? text.slice(0, limit).trimEnd() + '…' : text
}

function getImgUrl(img: UploadImage, preferredSize?: string) {
    if (!img || typeof img === 'number') return undefined
    if (preferredSize && img.sizes && img.sizes[preferredSize]?.url) return img.sizes[preferredSize].url
    return img.url || img.filename
}

function Badge({
                   children,
                   intent = 'default',
               }: {
    children: React.ReactNode
    intent?: 'default' | 'success' | 'warning' | 'danger' | 'muted'
}) {
    const map: Record<'default' | 'success' | 'warning' | 'danger' | 'muted', string> = {
        default: 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-100',
        success: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-200',
        warning: 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-200',
        danger: 'bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-200',
        muted: 'bg-muted text-muted-foreground',
    }
    return (
        <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ${map[intent]}`}>
      {children}
    </span>
    )
}

function VerificationBadge({ status }: { status?: AgencyDoc['verificationStatus'] }) {
    if (status === 'verified') return <Badge intent="success">Verified</Badge>
    if (status === 'rejected') return <Badge intent="danger">Rejected</Badge>
    return <Badge intent="warning">Pending</Badge>
}

function StatusBadge({ status }: { status?: AgencyDoc['status'] }) {
    if (status === 'active') return <Badge intent="success">Active</Badge>
    if (status === 'archived') return <Badge intent="muted">Archived</Badge>
    return <Badge>Inactive</Badge>
}

function LegalFormTag({ form }: { form?: AgencyDoc['legalForm'] }) {
    if (!form) return null
    const label =
        form === 'llc' ? 'LLC' :
            form === 'jsc' ? 'JSC' :
                form === 'sole' ? 'Sole Proprietor' :
                    form === 'npo' ? 'Nonprofit' :
                        form === 'coop' ? 'Cooperative' :
                            'Other'
    return <Badge intent="muted">{label}</Badge>
}

/* ======================== Доставание агентства по разным ключам ======================== */

async function getAgencyByParam(idOrKey: string, select: Record<string, true>) {
    const payload = await getPayload({ config: configPromise })

    // 1) findByID (число или строка)
    const asNumber = Number(idOrKey)
    const tryIds: Array<string | number> = Number.isNaN(asNumber) ? [idOrKey] : [asNumber, idOrKey]
    for (const id of tryIds) {
        try {
            const doc = await payload.findByID({
                collection: 'agencies',
                id: id as any,
                draft: false,
                depth: 1,
                overrideAccess: true,
                select,
            })
            if (doc) return doc as unknown as AgencyDoc
        } catch {
            /* пробуем дальше */
        }
    }

    // 2) identificationCode (число)
    if (!Number.isNaN(asNumber)) {
        try {
            const byCode = await payload.find({
                collection: 'agencies',
                where: { identificationCode: { equals: asNumber } },
                limit: 1,
                depth: 1,
                draft: false,
                overrideAccess: true,
                select,
            })
            if (byCode.docs?.[0]) return byCode.docs[0] as unknown as AgencyDoc
        } catch {
            /* noop */
        }
    }

    // 3) title (строгое равенство)
    try {
        const byTitle = await payload.find({
            collection: 'agencies',
            where: { title: { equals: idOrKey } },
            limit: 1,
            depth: 1,
            draft: false,
            overrideAccess: true,
            select,
        })
        if (byTitle.docs?.[0]) return byTitle.docs[0] as unknown as AgencyDoc
    } catch {
        /* noop */
    }

    return null
}

/* ======================== SEO ======================== */

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params
    const select = { title: true, description: true, companyCover: true } as const
    const doc = await getAgencyByParam(slug, select)
    if (!doc) return { title: 'Agency not found' }

    const title = doc.title ?? 'Agency'
    const description = richTextToPlain(doc.description, 200) || undefined
    const ogUrl = getImgUrl(doc.companyCover)
    return {
        title,
        description,
        openGraph: { title, description, images: ogUrl ? [{ url: ogUrl }] : undefined },
    }
}

/* ======================== Страница ======================== */

export default async function AgencyPage({ params }: PageProps) {
    const { slug } = await params

    const select = {
        title: true,
        description: true, // richText
        logo: true,
        companyCover: true,
        verificationStatus: true,
        status: true,
        legalForm: true,
        phoneNumber: true,
        city: true,
        street: true,
        address: true,
        identificationCode: true,
        website_url: true,
        facebook_url: true,
        instagram_url: true,
        updatedAt: true,
        createdAt: true,
    } as const

    const agency = await getAgencyByParam(slug, select)
    if (!agency) return notFound()

    const cover = getImgUrl(agency.companyCover, 'hero') || getImgUrl(agency.companyCover)
    const logo  = getImgUrl(agency.logo, 'thumbnail') || getImgUrl(agency.logo)
    const title = agency.title || 'Без названия'
    const subtitle =
        agency.address ||
        [agency.city, agency.street].filter(Boolean).join(', ') ||
        undefined
    const readableId = String(agency.id ?? slug)
    const descriptionText = richTextToPlain(agency.description)

    return (
        <div className="min-h-[60vh]">
            {/* HERO */}
            <section className="relative h-56 w-full overflow-hidden bg-muted sm:h-72 md:h-80">
                {cover ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                        src={cover}
                        alt={title}
                        className="absolute inset-0 h-full w-full object-cover"
                        draggable="false"
                    />
                ) : null}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-black/0" />
                <div className="container relative mx-auto h-full px-4">
                    <div className="absolute bottom-4 left-4 flex items-end gap-4 sm:bottom-6 sm:left-6">
                        <div className="h-20 w-20 overflow-hidden rounded-2xl border border-white/20 bg-background/80 shadow ring-2 ring-background sm:h-24 sm:w-24">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src={
                                    logo ||
                                    'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width=\\"96\\" height=\\"96\\"><rect width=\\"100%\\" height=\\"100%\\" fill=\\"#e2e8f0\\"/></svg>'
                                }
                                alt="Logo"
                                className="h-full w-full object-cover"
                                draggable="false"
                            />
                        </div>
                        <div className="mb-1 text-white drop-shadow">
                            <h1 className="text-2xl font-semibold leading-tight sm:text-3xl">{title}</h1>
                            {subtitle ? <p className="text-xs/5 opacity-90 sm:text-sm">{subtitle}</p> : null}
                        </div>
                    </div>
                </div>
            </section>

            {/* ТОП-ИНФО */}
            <section className="container mx-auto px-4 pt-6">
                <div className="flex flex-wrap items-center gap-2">
                    <VerificationBadge status={agency.verificationStatus} />
                    <StatusBadge status={agency.status} />
                    <LegalFormTag form={agency.legalForm} />
                    <span className="ml-auto text-xs text-muted-foreground">
            Обновлено: {agency.updatedAt ? new Date(agency.updatedAt).toLocaleString() : '—'}
          </span>
                </div>
            </section>

            {/* ОСНОВНОЙ КОНТЕНТ */}
            <section className="container mx-auto grid grid-cols-1 gap-6 px-4 pb-16 pt-6 lg:grid-cols-3">
                {/* Левая колонка */}
                <div className="lg:col-span-2 space-y-6">
                    {/* О компании */}
                    <div className="rounded-2xl border p-5">
                        <h2 className="mb-3 text-lg font-semibold">О компании</h2>
                        {descriptionText ? (
                            <p className="text-sm leading-7 text-foreground/90">{descriptionText}</p>
                        ) : (
                            <p className="text-sm text-muted-foreground">Описание пока не добавлено.</p>
                        )}
                    </div>

                    {/* Здесь можно добавить блоки «Агенты», «Объекты» и т.д., как в предыдущей версии */}
                </div>

                {/* Правая колонка: контакты и детали */}
                <aside className="lg:col-span-1 space-y-6">
                    {/* Контакты */}
                    <div className="rounded-2xl border p-5">
                        <h3 className="mb-3 text-base font-semibold">Контакты</h3>
                        <dl className="grid grid-cols-1 gap-3 text-sm">
                            {agency.phoneNumber ? (
                                <div className="flex items-center justify-between gap-3">
                                    <dt className="text-muted-foreground">Телефон</dt>
                                    <dd><a href={`tel:${agency.phoneNumber}`} className="hover:underline">{agency.phoneNumber}</a></dd>
                                </div>
                            ) : null}

                            {agency.website_url ? (
                                <div className="flex items-center justify-between gap-3">
                                    <dt className="text-muted-foreground">Сайт</dt>
                                    <dd><a href={agency.website_url} target="_blank" rel="noreferrer" className="hover:underline">Перейти</a></dd>
                                </div>
                            ) : null}

                            {agency.facebook_url ? (
                                <div className="flex items-center justify-between gap-3">
                                    <dt className="text-muted-foreground">Facebook</dt>
                                    <dd><a href={agency.facebook_url} target="_blank" rel="noreferrer" className="hover:underline">Открыть</a></dd>
                                </div>
                            ) : null}

                            {agency.instagram_url ? (
                                <div className="flex items-center justify-between gap-3">
                                    <dt className="text-muted-foreground">Instagram</dt>
                                    <dd><a href={agency.instagram_url} target="_blank" rel="noreferrer" className="hover:underline">Открыть</a></dd>
                                </div>
                            ) : null}

                            {(agency.address || agency.city || agency.street) ? (
                                <div className="flex flex-col gap-1">
                                    <dt className="text-muted-foreground">Адрес</dt>
                                    <dd className="font-medium">
                                        {agency.address || [agency.city, agency.street].filter(Boolean).join(', ')}
                                    </dd>
                                </div>
                            ) : null}
                        </dl>
                    </div>

                    {/* Детали */}
                    <div className="rounded-2xl border p-5">
                        <h3 className="mb-3 text-base font-semibold">Детали</h3>
                        <dl className="grid grid-cols-1 gap-3 text-sm">
                            {agency.legalForm ? (
                                <div className="flex items-center justify-between gap-3">
                                    <dt className="text-muted-foreground">Legal form</dt>
                                    <dd><LegalFormTag form={agency.legalForm} /></dd>
                                </div>
                            ) : null}

                            {agency.identificationCode ? (
                                <div className="flex items-center justify-between gap-3">
                                    <dt className="text-muted-foreground">Рег. код</dt>
                                    <dd className="font-medium">{agency.identificationCode}</dd>
                                </div>
                            ) : null}

                            <div className="flex items-center justify-between gap-3">
                                <dt className="text-muted-foreground">Запись</dt>
                                <dd className="font-medium">#{readableId}</dd>
                            </div>

                            {agency.status ? (
                                <div className="flex items-center justify-between gap-3">
                                    <dt className="text-muted-foreground">Статус</dt>
                                    <dd><StatusBadge status={agency.status} /></dd>
                                </div>
                            ) : null}

                            {agency.updatedAt ? (
                                <div className="flex items-center justify-between gap-3">
                                    <dt className="text-muted-foreground">Обновлено</dt>
                                    <dd className="font-medium">{new Date(agency.updatedAt).toLocaleString()}</dd>
                                </div>
                            ) : null}
                        </dl>
                    </div>
                </aside>
            </section>
        </div>
    )
}
