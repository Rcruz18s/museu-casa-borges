import React from 'react'
import Image from 'next/image'
import { cn } from '@/lib/utils'

interface MuseumLogoProps {
  /** 'on-dark' renders crisp white architectural linework for red/black surfaces; 'on-light' renders original black linework */
  variant?: 'on-dark' | 'on-light'
  /** 'mark' shows only the SVG facade; 'lockup' shows the SVG facade + Museu Casa Borges label */
  layout?: 'mark' | 'lockup'
  className?: string
  markClassName?: string
}

/**
 * Renders the official architectural facade logo from public/LOGO MUSEU CASA BORGES.svg
 * preserving its exact 1915:855 aspect ratio via next/image so custom basePath loaders apply.
 */
export function MuseumLogo({
  variant = 'on-dark',
  layout = 'lockup',
  className,
  markClassName,
}: MuseumLogoProps) {
  const isDarkSurface = variant === 'on-dark'

  return (
    <span className={cn('inline-flex items-center gap-3 select-none', className)}>
      <Image
        src="/LOGO%20MUSEU%20CASA%20BORGES.svg"
        alt="Fachada do Museu Casa Borges"
        width={1915}
        height={855}
        priority
        className={cn(
          'h-9 w-auto shrink-0 object-contain transition-transform duration-200',
          isDarkSurface ? 'brightness-0 invert' : '',
          markClassName
        )}
      />
      {layout === 'lockup' && (
        <span className="flex flex-col leading-none">
          <span
            className={cn(
              'text-sm sm:text-base font-bold tracking-wider uppercase',
              isDarkSurface ? 'text-white' : 'text-[var(--museu-black)]'
            )}
          >
            Museu Casa Borges
          </span>
          <span
            className={cn(
              'text-[10px] sm:text-[11px] font-medium tracking-widest uppercase mt-0.5',
              isDarkSurface ? 'text-white/80' : 'text-[var(--museu-gray)]'
            )}
          >
            Barra do Bugres · MT
          </span>
        </span>
      )}
    </span>
  )
}
