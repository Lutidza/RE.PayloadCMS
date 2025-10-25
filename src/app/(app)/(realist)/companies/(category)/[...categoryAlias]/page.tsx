/**
 * @file src/app/(app)/(realist)/companies/(category)/[categoryAlias]/page.tsx
 * @version 0.1.0 (top-level only)
 * @description Рендер верхнеуровневой категории компаний: /companies/<alias>.
 * Требование: у категории нет parentCategory.
 */

import { notFound } from 'next/navigation'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import type { CompanyCategory } from '@/payload-types'

type Params = { categoryAlias: string }

export default async function CompanyTopLevelCategoryPage(
    { params }: { params: Promise<Params> }
) {
    const { categoryAlias } = await params

    const payload = await getPayload({ config: configPromise })
    const res = await payload.find({
        collection: 'company-categories',
        where: {
            alias: { equals: categoryAlias },
            // ВЕРХНИЙ УРОВЕНЬ: у записи нет parentCategory
            parentCategory: { exists: false },
        },
        depth: 0,
        limit: 1,
        overrideAccess: false,
    })

    const doc = (res.docs[0] as CompanyCategory | undefined) ?? null
    if (!doc) notFound()

    return (
        <>
            <header className="px-4 pt-8 pb-4 space-y-1">
                <h1 className="text-2xl font-semibold">{doc.title}</h1>
                {doc.fullTitle ? <p className="text-muted-foreground">{doc.fullTitle}</p> : null}
            </header>

            {doc.description ? (
                <section className="px-4 pb-8 prose max-w-none dark:prose-invert">
                    <p>{doc.description}</p>
                </section>
            ) : (
                <p className="px-4 pb-8 text-muted-foreground">No description yet.</p>
            )}
        </>
    )
}
