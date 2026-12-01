import { Suspense } from 'react'
import type { Metadata } from 'next'
import { ExposicoesHubClient } from '@/components/exposicoes/ExposicoesHubClient'
import {
  getArchiveCartazes,
  getPublicExposicoesRealizadas,
  getPublicExposicoesVirtuais,
  getTourVirtualRooms,
} from '@/features/exposicoes/public/public-exposicoes.service'

export const metadata: Metadata = {
  title: 'Exposições | Museu Casa Borges',
  description:
    'Explore as exposições realizadas, exposições virtuais e o tour virtual interativo do Museu Casa Borges em Barra do Bugres/MT.',
}

export const revalidate = 60

export default async function ExposicoesPage() {
  const [realizadas, virtuais] = await Promise.all([
    getPublicExposicoesRealizadas(),
    getPublicExposicoesVirtuais(),
  ])

  const cartazes = getArchiveCartazes()
  const tourRooms = getTourVirtualRooms()

  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F7F5F2] p-12 text-center">Carregando exposições...</div>}>
      <ExposicoesHubClient
        realizadas={realizadas}
        virtuais={virtuais}
        cartazes={cartazes}
        tourRooms={tourRooms}
      />
    </Suspense>
  )
}
