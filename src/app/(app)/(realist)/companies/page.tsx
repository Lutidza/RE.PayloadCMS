/**
 * /companies → редирект на листинг, помеченный Use as Home (isHome)
 */
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { redirect } from 'next/navigation'

export const dynamic = 'force-dynamic'

export default async function CompaniesHomeRedirect() {
    const payload = await getPayload({ config: configPromise })

    // 1) Ищем опубликованный листинг с isHome = true
    const homeRes = await payload.find({
        collection: 'company-listings',
        where: { and: [{ isPublished: { equals: true } }, { isHome: { equals: true } }] },
        limit: 1,
        sort: '-updatedAt', // если вдруг несколько помечены, берём самый свежий
        depth: 0,
        draft: false,
        overrideAccess: true,
        select: { slug: true },
    })

    const doc = homeRes.docs[0] as any

    // 2) Если нашли — редиректим на /companies/<slug>
    if (doc?.slug) {
        redirect(`/companies/${encodeURIComponent(doc.slug)}`)
    }

    // 3) Фолбэк (если нет домашнего) — можно выбрать поведение:
    //    вариант A: редирект на первый опубликованный листинг
    const firstRes = await payload.find({
        collection: 'company-listings',
        where: { isPublished: { equals: true } },
        limit: 1,
        sort: '-updatedAt',
        depth: 0,
        draft: false,
        overrideAccess: true,
        select: { slug: true },
    })
    const first = firstRes.docs[0] as any
    if (first?.slug) redirect(`/companies/${encodeURIComponent(first.slug)}`)

    //    вариант B: вернуть 404 или пустую заглушку
    // import { notFound } from 'next/navigation'
    // notFound()

    // Простейшая заглушка, если совсем ничего нет:
    return (
        <div className="container mx-auto px-4 py-10">
            <h1 className="text-2xl font-semibold">Нет опубликованных листингов компаний</h1>
            <p className="mt-2 text-sm text-muted-foreground">Отметьте нужный листинг галкой “Use as Home”.</p>
        </div>
    )
}
