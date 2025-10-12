/**
 * @file src/plugins/RealistPlugin/front-ui/pages/companies/CompaniesPage.tsx
 * @version 0.1.1 (2025-10-11)
 * @description Шаг 1. Простейший список компаний: сетка карточек shadcn, только название.
 */

import * as React from 'react'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import type { Company } from '@/payload-types'

import { Card, CardHeader, CardTitle } from '@/plugins/RealistPlugin/components/elements/ui/card'

export const revalidate = 120

export default async function CompaniesPage() {
    const payload = await getPayload({ config: configPromise })

    const res = await payload.find({
        collection: 'companies',
        draft: false,
        depth: 0,
        limit: 100,
        select: { id: true, companyName: true, status: true },
        where: { status: { equals: 'active' } },
    })

    const companies = (res?.docs ?? []) as Company[]

    return (
        <div className="p-companies">
            {companies.length === 0 ? (
                <Card>
                    <CardHeader>
                        <CardTitle className="text-base font-normal text-muted-foreground">
                            Компании не найдены
                        </CardTitle>
                    </CardHeader>
                </Card>
            ) : (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-1">
                    {companies.map((c) => (
                        <Card key={c.id}>
                            <CardHeader className="py-3">
                                <CardTitle className="text-base font-medium">
                                    {c.companyName}
                                </CardTitle>
                            </CardHeader>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    )
}
