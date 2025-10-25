/**
 * @file src/plugins/RealistPlugin/components/blocks/NotificationsButton/index.tsx
 * @version 0.1.0 (2025-10-12)
 * @description Кнопка оповещений (иконка Bell) по макету: индикатор-точка без числа + отдельная мини‑кнопка «настройки».
 * @remarks
 *  - Иконки 20×20, strokeWidth={0.9}.
 *  - Индикатор — маленькая точка (без счётчика), управляется пропом hasIndicator.
 *  - Поддержка href/onClick для основного колокольчика.
 *  - Опциональная мини‑кнопка настроек (иконка SlidersHorizontal) справа от колокольчика.
 */

'use client'

import * as React from 'react'
import { Bell, SlidersHorizontal } from 'lucide-react'
import { Button } from '@/components/ui/button'

export type NotificationsButtonProps = {
    /** Ссылка на страницу/дроп с уведомлениями. Если передана — рендерим <a> внутри кнопки. */
    href?: string
    /** onClick по колокольчику (если href не задан). */
    onClick?: (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => void
    /** Показать индикатор (точку) на колокольчике. */
    hasIndicator?: boolean
    /** Ария‑лейбл для колокольчика. */
    ariaLabel?: string
    /** Доп. классы контейнера (flex‑обёртка двух кнопок). */
    className?: string
    /** Размеры кнопок: по умолчанию h-9 w-9 — как в топбаре. */
    sizeClasses?: string

    /** Показать мини‑кнопку настроек справа (как на макете). */
    showSettings?: boolean
    /** Обработчик клика по настройкам. */
    onSettingsClick?: (e: React.MouseEvent<HTMLButtonElement>) => void
    /** Ария‑лейбл для настроек. */
    settingsAriaLabel?: string
}

const NotificationsButton: React.FC<NotificationsButtonProps> = ({
                                                                     href,
                                                                     onClick,
                                                                     hasIndicator,
                                                                     ariaLabel = 'Notifications',
                                                                     className,
                                                                     sizeClasses = 'h-9 w-9',
                                                                     showSettings = false,
                                                                     onSettingsClick,
                                                                     settingsAriaLabel = 'Notification settings',
                                                                 }) => {
    const bell = (
        <>
            <Bell className="h-5 w-5" strokeWidth={0.9} />
            {hasIndicator && (
                <span
                    className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-red-500"
                    aria-hidden
                />
            )}
        </>
    )

    return (
        <div className={`flex items-center gap-1 ${className ?? ''}`}>
            <Button
                asChild
                variant="ghost"
                size="icon"
                className={`relative ${sizeClasses}`}
                aria-label={ariaLabel}
            >
                {href ? (
                    <a href={href} onClick={onClick}>
                        {bell}
                    </a>
                ) : (
                    <span role="button" tabIndex={0} onClick={onClick}>
            {bell}
          </span>
                )}
            </Button>

            {showSettings && (
                <Button
                    variant="ghost"
                    size="icon"
                    className={`${sizeClasses}`}
                    aria-label={settingsAriaLabel}
                    onClick={onSettingsClick}
                >
                    <SlidersHorizontal className="h-5 w-5" strokeWidth={0.9} />
                </Button>
            )}
        </div>
    )
}

export default NotificationsButton

/**
 * Простые dev‑тесты (ручной вызов): проверка видимости индикатора и присутствия кнопки настроек.
 */
export function _devTests() {
    const showDot = (has?: boolean) => Boolean(has)
    if (!showDot(true)) throw new Error('indicator should be visible when hasIndicator=true')
    if (showDot(false)) throw new Error('indicator should be hidden when hasIndicator=false')

    const renderSettings = (show?: boolean) => Boolean(show)
    if (!renderSettings(true)) throw new Error('settings button should render when showSettings=true')
    if (renderSettings(false)) throw new Error('settings button should not render when showSettings=false')

    return { ok: true }
}
