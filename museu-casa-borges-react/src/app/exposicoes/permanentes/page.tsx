import type { Metadata } from 'next'
import { ExposicoesDivisionNav } from '@/components/exposicoes/ExposicoesDivisionNav'
import { ExposicoesRealizadasView } from '@/components/exposicoes/ExposicoesRealizadasView'
import {
  getArchiveCartazes,
  getPublicExposicoesRealizadas,
} from '@/features/exposicoes/public/public-exposicoes.service'

export const metadata: Metadata = {
  title: 'Exposições Permanentes | Museu Casa Borges',
  description:
    'Conheça o acervo expositivo permanente do Museu Casa Borges em Barra do Bugres/MT.',
}

export const revalidate = 60

export default async function ExposicoesPermanentesPage() {
  const exposicoes = await getPublicExposicoesRealizadas()
  const cartazes = getArchiveCartazes()

  return (
    <div className="min-h-screen bg-[#F7F5F2]">
      <ExposicoesDivisionNav
        active="realizadas"
        title="Exposições Permanentes"
        subtitle="Acervo de longa duração e mostras realizadas que preservam a história da Casa Borges e de Barra do Bugres."
      />
      <div className="container mx-auto px-4 py-10 sm:py-12">
        <ExposicoesRealizadasView
          exposicoes={exposicoes}
          cartazes={cartazes}
          initialFilter="Permanente"
        />
      </div>
    </div>
  )
}
