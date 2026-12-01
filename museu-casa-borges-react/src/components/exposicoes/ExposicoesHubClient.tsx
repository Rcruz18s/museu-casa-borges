'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { ArrowRight } from 'lucide-react'
import { ExposicoesDivisionNav } from './ExposicoesDivisionNav'
import { ExposicoesRealizadasView } from './ExposicoesRealizadasView'
import { ExposicoesVirtuaisGrid } from './ExposicoesVirtuaisGrid'
import { TourVirtualExplorer } from './TourVirtualExplorer'
import type {
  CartazArquivoItem,
  ExposicaoRealizadaItem,
  ExposicaoSelectionSlug,
  ExposicaoVirtualPublicItem,
  TourVirtualRoom,
} from '@/features/exposicoes/public/public-exposicoes.service'

interface ExposicoesHubClientProps {
  realizadas: ExposicaoRealizadaItem[]
  virtuais: ExposicaoVirtualPublicItem[]
  cartazes: CartazArquivoItem[]
  tourRooms: TourVirtualRoom[]
}

function parseInitialTab(value: string | null): ExposicaoSelectionSlug {
  if (value === 'virtuais' || value === 'tour-virtual' || value === 'realizadas') {
    return value
  }
  return 'realizadas'
}

export function ExposicoesHubClient({
  realizadas,
  virtuais,
  cartazes,
  tourRooms,
}: ExposicoesHubClientProps) {
  const searchParams = useSearchParams()
  const [selected, setSelected] = useState<ExposicaoSelectionSlug>(() =>
    parseInitialTab(searchParams.get('aba'))
  )

  useEffect(() => {
    const aba = searchParams.get('aba')
    if (aba) {
      setSelected(parseInitialTab(aba))
    }
  }, [searchParams])

  const dedicatedHrefMap: Record<ExposicaoSelectionSlug, string> = {
    realizadas: '/exposicoes/realizadas',
    virtuais: '/exposicoes/virtuais',
    'tour-virtual': '/exposicoes/tour-virtual',
  }

  return (
    <div className="min-h-screen bg-[#F7F5F2]">
      <ExposicoesDivisionNav
        title="Exposições do Museu Casa Borges"
        subtitle="Escolha uma das três frentes expositivas do museu: mostras presenciais realizadas, exposições virtuais temáticas ou o tour virtual interativo."
        selectedDivision={selected}
        onSelectDivision={setSelected}
      />

      <div className="container mx-auto px-4 py-10 sm:py-12">
        <div className="mb-6 flex items-center justify-end">
          <Link
            href={dedicatedHrefMap[selected]}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[var(--museu-red)] hover:underline"
          >
            Abrir página dedicada desta seleção
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {selected === 'realizadas' && (
          <ExposicoesRealizadasView exposicoes={realizadas} cartazes={cartazes} />
        )}

        {selected === 'virtuais' && (
          <ExposicoesVirtuaisGrid exposicoes={virtuais} />
        )}

        {selected === 'tour-virtual' && (
          <TourVirtualExplorer rooms={tourRooms} />
        )}
      </div>
    </div>
  )
}
