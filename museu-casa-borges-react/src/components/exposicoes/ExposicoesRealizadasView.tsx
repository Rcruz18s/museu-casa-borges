'use client'

import React, { useMemo, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Calendar, Expand, MapPin, X } from 'lucide-react'
import type {
  CartazArquivoItem,
  ExposicaoRealizadaItem,
} from '@/features/exposicoes/public/public-exposicoes.service'
import { cn } from '@/lib/utils'

interface ExposicoesRealizadasViewProps {
  exposicoes: ExposicaoRealizadaItem[]
  cartazes: CartazArquivoItem[]
  initialFilter?: 'Todas' | 'Permanente' | 'Temporária' | 'Mostra Realizada'
}

const FILTERS: Array<'Todas' | 'Mostra Realizada' | 'Permanente' | 'Temporária'> = [
  'Todas',
  'Mostra Realizada',
  'Permanente',
  'Temporária',
]

export function ExposicoesRealizadasView({
  exposicoes,
  cartazes,
  initialFilter = 'Todas',
}: ExposicoesRealizadasViewProps) {
  const [filter, setFilter] = useState(initialFilter)
  const [lightbox, setLightbox] = useState<CartazArquivoItem | null>(null)

  const filteredExposicoes = useMemo(() => {
    if (filter === 'Todas') return exposicoes
    return exposicoes.filter((item) => item.categoria === filter)
  }, [exposicoes, filter])

  return (
    <div className="space-y-14">
      {/* Filtro e lista de mostras */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[var(--museu-black)]">
              Exposições Realizadas e em Cartaz
            </h2>
            <p className="text-sm sm:text-base text-[var(--museu-gray)] mt-1">
              Mostras presenciais, ciclos educativos e acervos permanentes apresentados na Casa Borges em Barra do Bugres.
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar exposições realizadas">
            {FILTERS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                className={cn(
                  'min-h-[40px] px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold border transition-colors',
                  filter === item
                    ? 'bg-[var(--museu-red)] border-[var(--museu-red)] text-white'
                    : 'bg-white border-gray-300 text-[var(--museu-gray)] hover:border-[var(--museu-red)] hover:text-[var(--museu-red)]'
                )}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {filteredExposicoes.length === 0 ? (
          <div className="rounded-xl border border-dashed border-gray-300 bg-white p-10 text-center text-[var(--museu-gray)]">
            Nenhuma exposição encontrada para este filtro no momento.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredExposicoes.map((expo) => (
              <article
                key={expo.id}
                className="group flex flex-col bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-gray-100">
                  <Image
                    src={expo.imagem}
                    alt={expo.titulo}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                  <div className="absolute top-3 left-3 flex flex-wrap gap-2">
                    <span className="rounded-full bg-[var(--museu-black)]/85 px-3 py-1 text-xs font-semibold text-white">
                      {expo.categoria}
                    </span>
                    <span className="rounded-full bg-[var(--museu-red)] px-3 py-1 text-xs font-semibold text-white">
                      {expo.status}
                    </span>
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-xl font-bold text-[var(--museu-black)]">
                    {expo.titulo}
                  </h3>
                  <p className="text-sm text-[var(--museu-gray)] mt-2 leading-relaxed flex-1">
                    {expo.descricao}
                  </p>

                  <div className="mt-4 pt-4 border-t border-gray-100 space-y-1.5 text-xs sm:text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-[var(--museu-red)] shrink-0" />
                      <span>{expo.periodo}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-[var(--museu-red)] shrink-0" />
                      <span>{expo.local}</span>
                    </div>
                  </div>

                  {expo.href && (
                    <div className="mt-5">
                      <Link
                        href={expo.href}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--museu-red)] hover:underline"
                      >
                        Ver registros relacionados
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Arquivo de Cartazes */}
      <div className="pt-8 border-t border-gray-200">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[var(--museu-red)]">
              Memória Gráfica
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[var(--museu-black)] mt-1">
              O Museu em Cartaz
            </h2>
            <p className="text-sm sm:text-base text-[var(--museu-gray)] mt-1">
              Cartazes históricos de exposições, oficinas e mostras promovidas pelo Museu Casa Borges.
            </p>
          </div>
          <Link
            href="/exposicoes/virtuais/cartazes"
            className="text-sm font-semibold text-[var(--museu-red)] hover:underline inline-flex items-center gap-1.5 shrink-0"
          >
            Ver mostra completa
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {cartazes.map((cartaz) => (
            <button
              key={cartaz.id}
              type="button"
              onClick={() => setLightbox(cartaz)}
              className="group text-left bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm hover:shadow-md hover:border-[var(--museu-red)] transition-all"
            >
              <div className="relative aspect-[3/4] w-full bg-gray-100 overflow-hidden">
                <Image
                  src={cartaz.imagem}
                  alt={cartaz.titulo}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <span className="absolute bottom-2 right-2 h-8 w-8 rounded-full bg-black/70 text-white flex items-center justify-center opacity-90 group-hover:bg-[var(--museu-red)] transition-colors">
                  <Expand className="w-3.5 h-3.5" />
                </span>
              </div>
              <div className="p-3">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--museu-red)]">
                  {cartaz.ano} · {cartaz.tema}
                </span>
                <p className="text-xs sm:text-sm font-semibold text-[var(--museu-black)] line-clamp-2 mt-1">
                  {cartaz.titulo}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Modal Lightbox para Cartaz */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.titulo}
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative max-w-2xl w-full bg-white rounded-xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[var(--museu-red)]">
                  {lightbox.ano} · {lightbox.tema}
                </span>
                <h3 className="text-base font-bold text-[var(--museu-black)]">
                  {lightbox.titulo}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Fechar visualização"
                className="h-10 w-10 rounded-full flex items-center justify-center text-gray-600 hover:bg-gray-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="relative aspect-[3/4] max-h-[75vh] w-full bg-black">
              <Image
                src={lightbox.imagem}
                alt={lightbox.titulo}
                fill
                sizes="672px"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
