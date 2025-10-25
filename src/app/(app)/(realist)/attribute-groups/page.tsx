/**
 * @file src/app/(app)/(realist)/attribute-groups/page.tsx
 * @version 1.0.1
 * @description Server-rendered list of Attribute Groups from Payload CMS.
 * - No <main> wrapper (base layout provides the main container)
 * - No client components, no hooks
 * - Uses getPayload + @payload-config
 * - Minimal, production-friendly listing (Title, Slug, Status, Sort Order)
 */

import configPromise from '@payload-config'
import { getPayload } from 'payload'
import React from 'react'

export const metadata = {
    title: 'Attribute Groups',
    description: 'List of attribute groups defined in the CMS.',
}

type SearchParams = { [key: string]: string | string[] | undefined }
type Props = { searchParams: Promise<SearchParams> }

export default async function AttributeGroupsPage({ searchParams }: Props) {
    // reserved for future pagination/filtering
    await searchParams

    const payload = await getPayload({ config: configPromise })

    const groups = await payload.find({
        collection: 'attribute-groups',
        depth: 0,
        limit: 100,
        where: {}, // include enabled/disabled
        sort: 'sortOrder',
        select: {
            title: true,
            slug: true,
            status: true,
            sortOrder: true,
            id: true,
        },
    })

    return (
        <>
            <header className="mb-6">
                <h1 className="text-2xl font-semibold tracking-tight">Attribute Groups</h1>
                <p className="text-sm text-muted-foreground">
                    Below is the list of attribute groups available in the CMS.
                </p>
            </header>

            {groups.docs.length === 0 ? (
                <div className="rounded-md border p-4 text-sm">
                    No attribute groups found.
                </div>
            ) : (
                <div className="overflow-x-auto rounded-md border">
                    <table className="w-full border-collapse text-sm">
                        <thead className="bg-neutral-50">
                        <tr>
                            <th className="px-3 py-2 text-left font-medium">Title</th>
                            <th className="px-3 py-2 text-left font-medium">Slug</th>
                            <th className="px-3 py-2 text-left font-medium">Status</th>
                            <th className="px-3 py-2 text-left font-medium">Sort Order</th>
                        </tr>
                        </thead>
                        <tbody>
                        {groups.docs.map((g) => (
                            <tr key={g.id} className="border-t">
                                <td className="px-3 py-2">
                                    {typeof g.title === 'string' ? g.title : ''}
                                </td>
                                <td className="px-3 py-2">{g.slug as string}</td>
                                <td className="px-3 py-2">{g.status as string}</td>
                                <td className="px-3 py-2">{(g.sortOrder as number) ?? 0}</td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
            )}
        </>
    )
}
