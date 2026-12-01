import type { Metadata } from 'next'
import { ExposicoesDivisionNav } from '@/components/exposicoes/ExposicoesDivisionNav'
import { ExposicoesRealizadasView } from '@/components/exposicoes/ExposicoesRealizadasView'
import {
  getArchiveCartazes,
  getPublicExposicoesRealizadas,
} from '@/features/exposicoes/public/public-exposicoes.service'

export const metadata: Metadata = {
  title: 'Exposições Temporárias | Museu Casa Borges',
  description:
    'Confira as exposições temporárias e mostras realizadas pelo Museu Casa Borges em Barra do Bugres/MT.',
}

export const revalidate = 60

export default async function ExposicoesTemporariasPage() {
  const exposicoes = await getPublicExposicoesRealizadas()
  const cartazes = getArchiveCartazes()

  return (
    <div className="min-h-screen bg-[#F7F5F2]">
      <ExposicoesDivisionNav
        active="realizadas"
        title="Exposições Temporárias e Realizadas"
        subtitle="Mostras sazonais, ciclos culturais e arquivo de cartazes do Museu Casa Borges."
      />
      <div className="container mx-auto px-4 py-10 sm:py-12">
        <ExposicoesRealizadasView
          exposicoes={exposicoes}
          cartazes={cartazes}
          initialFilter="Todas"
        />
      </div>
    </div>
  )
}
