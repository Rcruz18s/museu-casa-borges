import type { Metadata } from 'next'
import { ExposicoesDivisionNav } from '@/components/exposicoes/ExposicoesDivisionNav'
import { TourVirtualExplorer } from '@/components/exposicoes/TourVirtualExplorer'
import { getTourVirtualRooms } from '@/features/exposicoes/public/public-exposicoes.service'

export const metadata: Metadata = {
  title: 'Tour Virtual | Museu Casa Borges',
  description:
    'Faça um tour virtual interativo pelos ambientes do Museu Casa Borges em Barra do Bugres/MT: fachada histórica, salas expositivas, galeria e ateliê.',
}

export default function TourVirtualPage() {
  const rooms = getTourVirtualRooms()

  return (
    <div className="min-h-screen bg-[#F7F5F2]">
      <ExposicoesDivisionNav
        active="tour-virtual"
        title="Tour Virtual pela Casa Borges"
        subtitle="Explore ambiente por ambiente da casa histórica em Barra do Bugres, amplie detalhes fotográficos e descubra pontos curatoriais interativos."
      />
      <div className="container mx-auto px-4 py-10 sm:py-12">
        <TourVirtualExplorer rooms={rooms} />
      </div>
    </div>
  )
}
