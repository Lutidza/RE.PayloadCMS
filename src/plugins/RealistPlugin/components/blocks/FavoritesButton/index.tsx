/**
 * @file src/plugins/RealistPlugin/components/blocks/FavoritesButton/index.tsx
 * @version 0.4.0 (2025-10-12)
 * @description Кнопка избранного (Heart) с индикатором‑точкой. Без собственных интерфейсов — опираемся на автотипизацию.
 * @notes
 *  - Нет вложенного <button> (исправление гидрации).
 *  - Если передан href — <Button asChild><a/></Button>, иначе onClick на сам <Button>.
 */

'use client'

import * as React from 'react'
import { Heart } from 'lucide-react'
import { Button } from '@/components/ui/button'

const FavoritesButton = (
    props: React.ComponentProps<typeof Button> & {
        href?: string
        /** Показать индикатор‑точку (без числа). */
        hasIndicator?: boolean
        /** Обратная совместимость: count>0 также включает точку. */
        count?: number
        /** Размеры кнопки по макету (по умолчанию h-9 w-9). */
        sizeClasses?: string
    }
) => {
    const {
        href,
        onClick,
        hasIndicator,
        count,
        className,
        'aria-label': ariaLabel = 'Favorites',
        sizeClasses = 'h-9 w-9',
        ...buttonProps
    } = props

    const showDot = Boolean(hasIndicator || (typeof count === 'number' && count > 0))

    const content = (
        <>
            <Heart className="h-5 w-5" strokeWidth={0.9} />
            {showDot && (
                <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-primary" aria-hidden />
            )}
        </>
    )

    if (href) {
        return (
            <Button
                asChild
                variant="ghost"
                size="icon"
                className={`relative ${sizeClasses} ${className ?? ''}`}
                aria-label={ariaLabel}
                onClick={onClick}
                {...buttonProps}
            >
                <a href={href}>{content}</a>
            </Button>
        )
    }

    return (
        <Button
            variant="ghost"
            size="icon"
            className={`relative ${sizeClasses} ${className ?? ''}`}
            aria-label={ariaLabel}
            onClick={onClick}
            {...buttonProps}
        >
            {content}
        </Button>
    )
}

export default FavoritesButton

/**
 * Dev‑tests (ручной вызов): логика индикатора.
 */
export function _devTests() {
    const visible = (has?: boolean, count?: number) => Boolean(has || (typeof count === 'number' && count > 0))
    if (!visible(true, 0)) throw new Error('indicator should be visible when hasIndicator=true')
    if (!visible(undefined, 1)) throw new Error('indicator should be visible when count>0')
    if (visible(undefined, 0)) throw new Error('indicator should be hidden when neither flag is set')
    return { ok: true }
}

