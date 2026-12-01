import type { Metadata } from 'next'
import { ExposicoesDivisionNav } from '@/components/exposicoes/ExposicoesDivisionNav'
import { ExposicoesVirtuaisGrid } from '@/components/exposicoes/ExposicoesVirtuaisGrid'
import { getPublicExposicoesVirtuais } from '@/features/exposicoes/public/public-exposicoes.service'

export const metadata: Metadata = {
  title: 'Exposições Virtuais | Museu Casa Borges',
  description:
    'Explore as exposições virtuais do Museu Casa Borges com galerias digitais, narrativas regionais e acervos temáticos.',
  keywords: [
    'exposições virtuais',
    'museu casa borges',
    'barra do bugres',
    'galeria digital',
    'patrimônio mato grosso',
  ],
}

export const revalidate = 60

export default async function ExposicoesVirtuaisPage() {
  const exposicoes = await getPublicExposicoesVirtuais()

  return (
    <div className="min-h-screen bg-[#F7F5F2]">
      <ExposicoesDivisionNav
        active="virtuais"
        title="Exposições Virtuais"
        subtitle="Coleções digitais interativas sobre os povos indígenas, comunidades quilombolas, mulheres, artistas e a memória de Barra do Bugres."
      />
      <div className="container mx-auto px-4 py-10 sm:py-12">
        <ExposicoesVirtuaisGrid exposicoes={exposicoes} />
      </div>
    </div>
  )
}
