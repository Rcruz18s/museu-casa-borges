'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowLeft,
  ArrowRight,
  Compass,
  Info,
  MapPin,
  RotateCcw,
  ZoomIn,
  ZoomOut,
} from 'lucide-react'
import type { TourVirtualRoom } from '@/features/exposicoes/public/public-exposicoes.service'
import { cn } from '@/lib/utils'

interface TourVirtualExplorerProps {
  rooms: TourVirtualRoom[]
}

export function TourVirtualExplorer({ rooms }: TourVirtualExplorerProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [zoom, setZoom] = useState(1)
  const [selectedHotspotId, setSelectedHotspotId] = useState<string | null>(
    rooms[0]?.hotspots[0]?.id ?? null
  )

  const currentRoom = rooms[activeIndex] ?? rooms[0]

  const goToRoom = (index: number) => {
    const safeIndex = (index + rooms.length) % rooms.length
    setActiveIndex(safeIndex)
    setZoom(1)
    setSelectedHotspotId(rooms[safeIndex]?.hotspots[0]?.id ?? null)
  }

  const activeHotspot =
    currentRoom.hotspots.find((h) => h.id === selectedHotspotId) ??
    currentRoom.hotspots[0] ??
    null

  return (
    <div className="space-y-6">
      {/* Room Selector Strip — mobile-scrollable with >= 44px touch targets */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2" role="tablist" aria-label="Ambientes do tour virtual">
        {rooms.map((room, index) => {
          const isCurrent = index === activeIndex
          return (
            <button
              key={room.id}
              type="button"
              role="tab"
              aria-selected={isCurrent}
              onClick={() => goToRoom(index)}
              className={cn(
                'min-h-[44px] shrink-0 px-4 py-2 rounded-lg border text-left transition-all flex items-center gap-2.5',
                isCurrent
                  ? 'bg-[var(--museu-red)] border-[var(--museu-red)] text-white shadow-sm'
                  : 'bg-white border-gray-200 text-[var(--museu-black)] hover:border-[var(--museu-red)]'
              )}
            >
              <span
                className={cn(
                  'h-6 w-6 rounded-full text-xs font-bold flex items-center justify-center shrink-0',
                  isCurrent ? 'bg-white text-[var(--museu-red)]' : 'bg-gray-100 text-gray-700'
                )}
              >
                {room.ordem}
              </span>
              <span className="text-xs sm:text-sm font-semibold whitespace-nowrap">
                {room.ambiente}
              </span>
            </button>
          )
        })}
      </div>

      {/* Main Interactive Stage + Curatorial Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Visual Stage */}
        <div className="lg:col-span-8 bg-[var(--museu-black)] rounded-2xl overflow-hidden shadow-xl border border-gray-800">
          {/* Top Viewer Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 bg-black/90 text-white border-b border-white/10">
            <div className="flex items-center gap-2 text-xs sm:text-sm">
              <Compass className="w-4 h-4 text-[var(--museu-red)] shrink-0" />
              <span className="font-semibold">
                Ambiente {currentRoom.ordem} de {rooms.length}
              </span>
              <span className="text-gray-400 hidden sm:inline">· {currentRoom.ambiente}</span>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(1, Number((z - 0.35).toFixed(2))))}
                disabled={zoom <= 1}
                aria-label="Reduzir zoom"
                className="h-9 w-9 rounded-md bg-white/10 hover:bg-white/20 disabled:opacity-40 flex items-center justify-center transition-colors"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(1.7, Number((z + 0.35).toFixed(2))))}
                disabled={zoom >= 1.7}
                aria-label="Ampliar zoom"
                className="h-9 w-9 rounded-md bg-white/10 hover:bg-white/20 disabled:opacity-40 flex items-center justify-center transition-colors"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setZoom(1)}
                aria-label="Redefinir visualização"
                className="h-9 px-2.5 rounded-md bg-white/10 hover:bg-white/20 flex items-center gap-1 text-xs font-medium transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">100%</span>
              </button>
            </div>
          </div>

          {/* Interactive Photo Canvas with Hotspots */}
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
            <div
              className="relative w-full h-full transition-transform duration-500 ease-out"
              style={{ transform: `scale(${zoom})` }}
            >
              <Image
                src={currentRoom.imagem}
                alt={currentRoom.titulo}
                fill
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 pointer-events-none" />

              {currentRoom.hotspots.map((spot, idx) => {
                const isSelected = activeHotspot?.id === spot.id
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setSelectedHotspotId(spot.id)}
                    style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                    aria-label={`Ponto de interesse: ${spot.titulo}`}
                    className={cn(
                      'absolute -translate-x-1/2 -translate-y-1/2 h-10 w-10 rounded-full border-2 font-bold text-xs shadow-lg transition-all flex items-center justify-center',
                      isSelected
                        ? 'bg-[var(--museu-red)] border-white text-white scale-110 ring-4 ring-[var(--museu-red)]/40'
                        : 'bg-black/75 border-white/90 text-white hover:bg-[var(--museu-red)]'
                    )}
                  >
                    {idx + 1}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Active Hotspot Bar + Prev/Next Room Controls */}
          <div className="p-4 bg-[#141414] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10">
            {activeHotspot ? (
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--museu-red)] text-white">
                  <Info className="w-4 h-4" />
                </span>
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-red-300">
                    {activeHotspot.categoria} · Ponto de Destaque
                  </span>
                  <p className="text-sm font-bold text-white">{activeHotspot.titulo}</p>
                  <p className="text-xs sm:text-sm text-gray-300 mt-0.5">
                    {activeHotspot.detalhe}
                  </p>
                </div>
              </div>
            ) : (
              <div className="text-xs text-gray-400">
                Selecione um ponto numerado na imagem para ver os detalhes curatoriais.
              </div>
            )}

            <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
              <button
                type="button"
                onClick={() => goToRoom(activeIndex - 1)}
                className="min-h-[42px] px-3.5 rounded-lg border border-white/20 bg-white/5 hover:bg-white/15 text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Anterior
              </button>
              <button
                type="button"
                onClick={() => goToRoom(activeIndex + 1)}
                className="min-h-[42px] px-3.5 rounded-lg bg-[var(--museu-red)] hover:bg-red-700 text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-colors"
              >
                Próximo
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Curatorial Details Panel */}
        <aside className="lg:col-span-4 bg-white rounded-2xl border border-gray-200 p-6 shadow-sm space-y-5">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--museu-red)]">
              <MapPin className="w-3.5 h-3.5" />
              {currentRoom.subtitulo}
            </span>
            <h2 className="text-2xl font-bold text-[var(--museu-black)] mt-1.5">
              {currentRoom.titulo}
            </h2>
          </div>

          <p className="text-sm text-[var(--museu-gray)] leading-relaxed">
            {currentRoom.descricao}
          </p>

          <div className="rounded-xl bg-[#F7F5F2] border border-gray-200 p-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--museu-black)] mb-1.5">
              Nota Curatorial
            </h3>
            <p className="text-xs sm:text-sm text-[var(--museu-gray)] leading-relaxed">
              {currentRoom.curadoria}
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2.5">
              O que observar neste ambiente
            </h3>
            <ul className="space-y-2">
              {currentRoom.destaques.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-[var(--museu-gray)]">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[var(--museu-red)] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-2 flex flex-col gap-2.5">
            <Link
              href={currentRoom.ctaHref}
              className="min-h-[44px] w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--museu-red)] px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700 transition-colors"
            >
              {currentRoom.ctaLabel}
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/exposicoes/virtuais"
              className="min-h-[44px] w-full inline-flex items-center justify-center rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-semibold text-[var(--museu-black)] hover:border-[var(--museu-red)] hover:text-[var(--museu-red)] transition-colors"
            >
              Ver todas as exposições virtuais
            </Link>
          </div>
        </aside>
      </div>
    </div>
  )
}
