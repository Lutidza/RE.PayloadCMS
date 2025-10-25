/**
 * @file src/plugins/RealistPlugin/components/blocks/NavigationMainMenu/index.tsx
 * @version 0.2.0 (2025-10-13)
 * @description Основное верхнее меню навигации на базе shadcn/ui NavigationMenu.
 * @notes
 *  - Требование: НЕ использовать DropdownMenu для подпунктов. Только структура NavigationMenu:
 *    <NavigationMenu>
 *      <NavigationMenuList>
 *        <NavigationMenuItem>
 *          <NavigationMenuTrigger>…</NavigationMenuTrigger>
 *          <NavigationMenuContent>…</NavigationMenuContent>
 *        </NavigationMenuItem>
 *      </NavigationMenuList>
 *    </NavigationMenu>
 *  - Без собственных интерфейсов: автотипизация от компонентов и констант.
 */

'use client'

import * as React from 'react'
import { Menu as MenuIcon } from 'lucide-react'
import {
    NavigationMenu,
    NavigationMenuList,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuTrigger,
    NavigationMenuContent,
} from '@/plugins/RealistPlugin/components/elements/ui/navigation-menu'

// Базовый набор пунктов (можно переопределить пропом items)
const DEFAULT_ITEMS = [
    {
        label: 'Недвижимость',
        href: '#nedvizhimost',
        submenu: [
            { label: 'Купить', href: '#buy' },
            { label: 'Снять', href: '#rent' },
            { label: 'Посуточно', href: '#daily' },
            { label: 'Коммерческая', href: '#commercial' },
        ],
    },
    { label: 'Агентства', href: '/agencies' },
    { label: 'Застройщики', href: '#developers' },
    { label: 'Ипотека', href: '#mortgage' },
] as const

// Компонент без собственных интерфейсов — используем автотипизацию
const NavigationMainMenu = (
    props: React.ComponentProps<typeof NavigationMenu> & {
        items?: typeof DEFAULT_ITEMS
    }
) => {
    const { className, items = DEFAULT_ITEMS, ...menuProps } = props || {}

    return (
        <NavigationMenu className={className} {...menuProps}>
            <NavigationMenuList className="items-center gap-0 text-sm">
                {items.map((item, idx) => (
                    <React.Fragment key={item.label}>
                        <NavigationMenuItem>
                            {'submenu' in item ? (
                                <>
                                    {/* Триггер по требованию: только NavigationMenuTrigger */}
                                    <NavigationMenuTrigger className="px-0 py-0 text-neutral-500 hover:text-neutral-900 bg-transparent">
                    <span className="inline-flex items-center gap-2">
                      <MenuIcon className="h-5 w-5" strokeWidth={0.9} />
                        {item.label}
                    </span>
                                    </NavigationMenuTrigger>

                                    {/* Контент подпунктов: только NavigationMenuContent */}
                                    <NavigationMenuContent className="data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[motion=from-start]:slide-in-from-top-2 duration-200 ease-out">
                                        <div className="w-56 py-2">
                                            <ul className="grid gap-1">
                                                {item.submenu.map((s) => (
                                                    <li key={s.label}>
                                                        <NavigationMenuLink asChild>
                                                            <a
                                                                href={s.href}
                                                                className="block w-full rounded px-3 py-2 text-left text-sm text-neutral-700 hover:text-foreground hover:bg-accent/50"
                                                            >
                                                                {s.label}
                                                            </a>
                                                        </NavigationMenuLink>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </NavigationMenuContent>
                                </>
                            ) : (
                                <NavigationMenuLink asChild>
                                    <a
                                        href={item.href}
                                        className="px-0 py-0 text-neutral-500 hover:text-neutral-900"
                                    >
                                        {item.label}
                                    </a>
                                </NavigationMenuLink>
                            )}
                        </NavigationMenuItem>

                        {/* Вертикальный разделитель между пунктами, кроме последнего */}
                        {idx < items.length - 1 && (
                            <div className="mx-3 h-5 w-px bg-border" aria-hidden />
                        )}
                    </React.Fragment>
                ))}
            </NavigationMenuList>
        </NavigationMenu>
    )
}

export default NavigationMainMenu

/**
 * Dev-тесты (ручной вызов) — простая проверка формы items.
 */
export function _devTests() {
    const hasSubmenu = (x: any) => 'submenu' in x && Array.isArray(x.submenu)
    if (!Array.isArray(DEFAULT_ITEMS)) throw new Error('DEFAULT_ITEMS should be array')
    if (!hasSubmenu(DEFAULT_ITEMS[0])) throw new Error('First item must have submenu')
    return { ok: true }
}
