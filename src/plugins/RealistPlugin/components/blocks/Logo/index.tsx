// src/components/LogoIcon.tsx
"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import * as React from "react"
import clsx from "clsx"

type LogoIconProps = {
  className?: string
  alt?: string
}

export function LogoIcon({ className, alt = "Logo" }: LogoIconProps) {
    const pathname = usePathname()
    console.log(pathname)
    const isHome = pathname === "/"
    console.log('isHome', isHome)

  const picture = (
      <>
        {/* светлая тема */}
        <img
            src="/ui/logo.png"
            alt={alt}
            className={clsx("inline-block w-auto h-auto dark:hidden", className)}
            draggable="false"
        />
        {/* тёмная тема */}
        <img
            src="/ui/logo-white.png"
            alt={alt}
            className={clsx("hidden dark:inline-block w-auto h-auto", className)}
            draggable="false"
        />
      </>
  )

  if (isHome) {
    // На главной — без ссылки
    return <span aria-label="Логотип">{picture}</span>
  }

  // На внутренних — ссылка на главную
  return (
      <Link href="/" aria-label="На главную" className="inline-flex items-center">
        {picture}
      </Link>
  )
}

export default LogoIcon
