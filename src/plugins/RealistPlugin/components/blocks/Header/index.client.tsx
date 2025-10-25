'use client'
import { CMSLink } from '@/components/Link'
import Link from 'next/link'
import React, { Suspense } from 'react'

import { MobileMenu } from './MobileMenu'
import type { Header } from 'src/payload-types'

import { LogoIcon } from '@/plugins/RealistPlugin/components/blocks/Logo'
import { Moon, Sun, Menu, CircleUserRound } from 'lucide-react'
import { usePathname } from 'next/navigation'
import { cn } from '@/utilities/cn'

import  NavigationMainMenu  from '@/plugins/RealistPlugin/components/blocks/NavigationMainMenu'
import  NotificationsButton  from '@/plugins/RealistPlugin/components/blocks/NotificationsButton'

type Props = {
  header: Header
}

export function HeaderClient({ header }: Props) {
  const menu = header.navItems || []
  const pathname = usePathname()

  return (
    <header className=" relative z-20 border-b mb-6">
        <div className="container-large ">
            <div className="flex items-center justify-between">
                <div className="">
                    <LogoIcon className="w-6 h-auto" />
                </div>
                <div className="">
                    <NavigationMainMenu className="max-[900px]:hidden" />
                </div>
                <div className="flex items-center justify-between">
                    <NotificationsButton
                        className="hidden md:flex"
                        hasIndicator
                        href="#notifications"          // или onClick={() => openDropdown()}
                        showSettings
                        onSettingsClick={() => {/* open filters/preferences */}}
                    />
                    <CircleUserRound strokeWidth={0.8} size={24}/>
                </div>

            </div>

        </div>
    </header>
  )
}
