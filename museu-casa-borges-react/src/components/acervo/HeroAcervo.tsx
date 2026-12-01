'use client'

import React from 'react'
import { Archive, FileText, Image as ImageIcon, Music, Video } from 'lucide-react'
import type {
  PublicAcervoStatsDTO,
  PublicAcervoTabDTO,
} from '@/features/acervo/dto/public-acervo.dto'
import { cn } from '@/lib/utils'

interface HeroAcervoProps {
  stats?: PublicAcervoStatsDTO | null
  tabs?: PublicAcervoTabDTO[]
  activeTab?: string
  onSelectTab?: (slug: string) => void
}

export default function HeroAcervo({
  stats,
  tabs = [],
  activeTab,
  onSelectTab,
}: HeroAcervoProps) {
  const statItems = [
    { label: 'Documentos', value: stats?.documentos ?? 0, icon: FileText },
    { label: 'Fotografias', value: stats?.fotografias ?? 0, icon: ImageIcon },
    { label: 'Vídeos', value: stats?.videos ?? 0, icon: Video },
    { label: 'Áudios', value: stats?.audios ?? 0, icon: Music },
  ]

  return (
    <section className="bg-[var(--museu-black)] text-white border-b border-white/10">
      <div className="container mx-auto px-4 pt-12 pb-8 sm:pt-16 sm:pb-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[var(--museu-red)] mb-2">
              Museu Casa Borges · Patrimônio &amp; Memória
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
              Acervo Digital
            </h1>
            <p className="mt-3 text-base sm:text-lg text-gray-300 leading-relaxed">
              Explore fotografias históricas, documentos, registros audiovisuais e objetos que preservam a memória de Barra do Bugres e de Mato Grosso.
            </p>
          </div>

          {/* Métricas compactas integradas ao cabeçalho */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 shrink-0">
            {statItems.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.label}
                  className="rounded-lg border border-white/15 bg-white/5 px-3.5 py-2.5 min-w-[108px]"
                >
                  <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-gray-400">
                    <Icon className="w-3.5 h-3.5 text-[var(--museu-red)] shrink-0" />
                    <span>{item.label}</span>
                  </div>
                  <div className="mt-1 text-xl font-bold text-white tabular-nums">
                    {item.value}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Seletor de divisões/abas do acervo alinhado com Exposições e Biblioteca */}
        {tabs.length > 0 && onSelectTab && (
          <div
            role="tablist"
            aria-label="Categorias do Acervo Digital"
            className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
          >
            {tabs.map((tab, index) => {
              const isActive = activeTab === tab.slug
              const count =
                tab.layout === 'galeria' ? tab.photos.length : tab.mediaCount

              return (
                <button
                  key={tab.slug}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onSelectTab(tab.slug)}
                  className={cn(
                    'min-h-[72px] flex flex-col justify-between rounded-xl border p-4 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white',
                    isActive
                      ? 'bg-[var(--museu-red)] border-[var(--museu-red)] text-white shadow-lg'
                      : 'bg-white/5 border-white/15 text-gray-200 hover:bg-white/10 hover:border-white/30'
                  )}
                >
                  <div className="flex items-center justify-between w-full gap-2">
                    <span
                      className={cn(
                        'h-8 w-8 rounded-lg flex items-center justify-center shrink-0',
                        isActive
                          ? 'bg-white/20 text-white'
                          : 'bg-white/10 text-[var(--museu-red)]'
                      )}
                    >
                      {tab.layout === 'galeria' ? (
                        <ImageIcon className="w-4 h-4" />
                      ) : (
                        <Archive className="w-4 h-4" />
                      )}
                    </span>
                    <span
                      className={cn(
                        'text-xs font-semibold px-2.5 py-0.5 rounded-full',
                        isActive
                          ? 'bg-white/20 text-white'
                          : 'bg-white/10 text-gray-300'
                      )}
                    >
                      {count} {count === 1 ? 'item' : 'itens'}
                    </span>
                  </div>

                  <div className="mt-3">
                    <span className="text-[11px] font-mono opacity-75 block">
                      Coleção {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="text-sm sm:text-base font-bold leading-snug block truncate">
                      {tab.nome}
                    </span>
                  </div>
                </button>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}
