'use client'

import React from 'react'
import Link from 'next/link'
import { Compass, History, Layers } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { ExposicaoSelectionSlug } from '@/features/exposicoes/public/public-exposicoes.service'

export const EXPOSICOES_DIVISOES: Array<{
  slug: ExposicaoSelectionSlug
  label: string
  shortDescription: string
  href: string
  icon: typeof History
}> = [
  {
    slug: 'realizadas',
    label: 'Exposições realizadas',
    shortDescription: 'Mostras presenciais, permanentes e cartazes históricos',
    href: '/exposicoes/realizadas',
    icon: History,
  },
  {
    slug: 'virtuais',
    label: 'Exposições virtuais',
    shortDescription: 'Coleções temáticas e galerias digitais do acervo',
    href: '/exposicoes/virtuais',
    icon: Layers,
  },
  {
    slug: 'tour-virtual',
    label: 'Tour virtual',
    shortDescription: 'Percurso interativo pelos ambientes da Casa Borges',
    href: '/exposicoes/tour-virtual',
    icon: Compass,
  },
]

interface ExposicoesDivisionNavProps {
  active?: ExposicaoSelectionSlug | 'hub'
  title: string
  subtitle: string
  onSelectDivision?: (slug: ExposicaoSelectionSlug) => void
  selectedDivision?: ExposicaoSelectionSlug
}

export function ExposicoesDivisionNav({
  active = 'hub',
  title,
  subtitle,
  onSelectDivision,
  selectedDivision,
}: ExposicoesDivisionNavProps) {
  const current = selectedDivision ?? (active !== 'hub' ? active : undefined)

  return (
    <section className="bg-[var(--museu-black)] text-white border-b border-white/10">
      <div className="container mx-auto px-4 pt-12 pb-8 sm:pt-16 sm:pb-10">
        <div className="max-w-3xl">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[var(--museu-red)] mb-2">
            Museu Casa Borges · Exposições
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
            {title}
          </h1>
          <p className="mt-3 text-base sm:text-lg text-gray-300 leading-relaxed">
            {subtitle}
          </p>
        </div>

        {/* 3-way Division Selector */}
        <div
          role="navigation"
          aria-label="Área de seleção de exposições"
          className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3"
        >
          {EXPOSICOES_DIVISOES.map((divisao) => {
            const Icon = divisao.icon
            const isActive = current === divisao.slug

            const cardBody = (
              <div
                className={cn(
                  'h-full min-h-[68px] flex items-start gap-3.5 rounded-xl border p-4 transition-all duration-200 text-left',
                  isActive
                    ? 'bg-[var(--museu-red)] border-[var(--museu-red)] text-white shadow-lg'
                    : 'bg-white/5 border-white/15 text-gray-200 hover:bg-white/10 hover:border-white/30'
                )}
              >
                <span
                  className={cn(
                    'mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg',
                    isActive ? 'bg-white/20 text-white' : 'bg-white/10 text-[var(--museu-red)]'
                  )}
                >
                  <Icon className="w-5 h-5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm sm:text-base font-bold leading-snug">
                    {divisao.label}
                  </span>
                  <span
                    className={cn(
                      'block text-xs mt-1 leading-snug',
                      isActive ? 'text-white/90' : 'text-gray-400'
                    )}
                  >
                    {divisao.shortDescription}
                  </span>
                </span>
              </div>
            )

            if (onSelectDivision) {
              return (
                <button
                  key={divisao.slug}
                  type="button"
                  onClick={() => onSelectDivision(divisao.slug)}
                  aria-pressed={isActive}
                  className="w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-xl"
                >
                  {cardBody}
                </button>
              )
            }

            return (
              <Link
                key={divisao.slug}
                href={divisao.href}
                aria-current={isActive ? 'page' : undefined}
                className="block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                {cardBody}
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
