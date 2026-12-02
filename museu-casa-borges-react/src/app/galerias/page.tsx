import type { Metadata } from 'next'
import { GaleriasClient } from '@/components/galerias/GaleriasClient'
import { listGaleriasPublicas } from '@/features/galerias/server/public-galerias.service'
import type { GaleriaAlbumDTO } from '@/features/galerias/dto/galerias.dto'

export const metadata: Metadata = {
  title: 'Galerias Fotográficas | Museu Casa Borges',
  description:
    'Registros visuais da vida cultural, oficinas educativas e eventos realizados no Museu Casa Borges em Barra do Bugres/MT.',
}

export const dynamic = 'force-dynamic'

export default async function GaleriasPage() {
  let galerias: GaleriaAlbumDTO[] = []
  try {
    galerias = await listGaleriasPublicas()
  } catch {
    galerias = []
  }

  return <GaleriasClient galerias={galerias} />
}
