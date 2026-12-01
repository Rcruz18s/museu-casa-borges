import type { Metadata } from 'next'
import { ExposicoesDivisionNav } from '@/components/exposicoes/ExposicoesDivisionNav'
import { ExposicoesRealizadasView } from '@/components/exposicoes/ExposicoesRealizadasView'
import {
  getArchiveCartazes,
  getPublicExposicoesRealizadas,
} from '@/features/exposicoes/public/public-exposicoes.service'

export const metadata: Metadata = {
  title: 'Exposições Realizadas | Museu Casa Borges',
  description:
    'Confira as exposições realizadas, mostras permanentes e o arquivo de cartazes do Museu Casa Borges em Barra do Bugres/MT.',
}

export const revalidate = 60

export default async function ExposicoesRealizadasPage() {
  const exposicoes = await getPublicExposicoesRealizadas()
  const cartazes = getArchiveCartazes()

  return (
    <div className="min-h-screen bg-[#F7F5F2]">
      <ExposicoesDivisionNav
        active="realizadas"
        title="Exposições Realizadas"
        subtitle="Histórico de mostras presenciais, ciclos educativos, exposições permanentes e cartazes que marcaram a trajetória da Casa Borges."
      />
      <div className="container mx-auto px-4 py-10 sm:py-12">
        <ExposicoesRealizadasView exposicoes={exposicoes} cartazes={cartazes} />
      </div>
    </div>
  )
}
