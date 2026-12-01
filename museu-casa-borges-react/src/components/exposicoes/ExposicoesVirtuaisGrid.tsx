'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Layers, User } from 'lucide-react'
import type { ExposicaoVirtualPublicItem } from '@/features/exposicoes/public/public-exposicoes.service'

interface ExposicoesVirtuaisGridProps {
  exposicoes: ExposicaoVirtualPublicItem[]
}

export function ExposicoesVirtuaisGrid({ exposicoes }: ExposicoesVirtuaisGridProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl sm:text-3xl font-bold text-[var(--museu-black)]">
          Exposições Virtuais
        </h2>
        <p className="text-sm sm:text-base text-[var(--museu-gray)] mt-1">
          Mostras digitais temáticas com textos curatoriais, fotografias históricas e galerias de artistas de Barra do Bugres e região.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {exposicoes.map((expo) => (
          <Link
            key={expo.id}
            href={`/exposicoes/virtuais/${expo.slug}`}
            className="group flex flex-col bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-xl hover:border-[var(--museu-red)]/60 transition-all duration-300"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-gray-100">
              <Image
                src={expo.imagemCapa}
                alt={expo.titulo}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-[var(--museu-red)] px-3 py-1 text-xs font-semibold text-white">
                <Layers className="w-3.5 h-3.5" />
                Exposição Virtual
              </span>
            </div>

            <div className="p-6 flex flex-col flex-1">
              <h3 className="text-lg sm:text-xl font-bold text-[var(--museu-black)] group-hover:text-[var(--museu-red)] transition-colors leading-snug">
                {expo.titulo}
              </h3>

              {expo.descricaoCurta && (
                <p className="text-sm text-[var(--museu-gray)] mt-2 leading-relaxed flex-1 line-clamp-3">
                  {expo.descricaoCurta}
                </p>
              )}

              <div className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-between gap-3">
                {expo.autor ? (
                  <span className="inline-flex items-center gap-1.5 text-xs text-gray-500 truncate">
                    <User className="w-3.5 h-3.5 text-[var(--museu-red)] shrink-0" />
                    <span className="truncate">{expo.autor}</span>
                  </span>
                ) : (
                  <span className="text-xs text-gray-500">Museu Casa Borges</span>
                )}

                <span className="inline-flex items-center gap-1 text-sm font-semibold text-[var(--museu-red)] shrink-0">
                  Visitar
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
