import { notFound } from 'next/navigation'
import { ArrowLeft, Calendar, Image as ImageIcon } from 'lucide-react'
import Link from 'next/link'
import { ImageGallery } from '@/components/gallery'
import type { GalleryImage } from '@/components/gallery'
import { getGaleriaBySlug } from '@/features/galerias/server/public-galerias.service'
import type { Metadata } from 'next'

export const dynamic = 'force-dynamic'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const galeria = await getGaleriaBySlug(slug)
  if (!galeria) return {}
  return {
    title: `${galeria.titulo} — Galerias | Museu Casa Borges`,
    description: galeria.descricao ?? undefined,
  }
}

function formatDate(dateStr: string | null): string {
  if (!dateStr) return ''
  const date = new Date(dateStr + 'T12:00:00')
  return date.toLocaleDateString('pt-BR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export default async function GaleriaSlugPage({ params }: Props) {
  const { slug } = await params
  const galeria = await getGaleriaBySlug(slug)

  if (!galeria) notFound()

  const galleryImages: GalleryImage[] = (galeria.itens ?? []).map((item) => ({
    id: String(item.id),
    src: item.url,
    alt: item.titulo ?? item.legenda ?? galeria.titulo,
    title: item.titulo ?? undefined,
    description: item.legenda ?? undefined,
    category: item.categoriaItem ?? undefined,
  }))

  return (
    <div className="min-h-screen bg-[#F7F5F2]">
      {/* Cabeçalho escuro padrão do site */}
      <section className="bg-[var(--museu-black)] text-white border-b border-white/10">
        <div className="container mx-auto px-4 pt-8 pb-10 sm:pt-10 sm:pb-12">
          <Link
            href="/galerias"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-gray-300 hover:text-white transition-colors mb-6 min-h-[40px]"
          >
            <ArrowLeft className="h-4 w-4 text-[var(--museu-red)]" />
            <span>Voltar às Galerias</span>
          </Link>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              {galeria.categoria ? (
                <span className="inline-block rounded-full bg-[var(--museu-red)] px-3 py-1 text-xs font-semibold text-white mb-3">
                  {galeria.categoria}
                </span>
              ) : (
                <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[var(--museu-red)] mb-2">
                  Museu Casa Borges · Galeria
                </span>
              )}
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                {galeria.titulo}
              </h1>
              {galeria.descricao && (
                <p className="mt-3 text-base sm:text-lg text-gray-300 leading-relaxed">
                  {galeria.descricao}
                </p>
              )}
            </div>

            <div className="flex flex-wrap lg:flex-col gap-3 shrink-0 rounded-xl border border-white/15 bg-white/5 px-4 py-3.5 min-w-[210px]">
              {galeria.dataEvento && (
                <div className="flex items-center gap-2.5 text-sm text-gray-200">
                  <Calendar className="h-4 w-4 text-[var(--museu-red)] shrink-0" />
                  <span>{formatDate(galeria.dataEvento)}</span>
                </div>
              )}
              <div className="flex items-center gap-2.5 text-sm text-gray-200">
                <ImageIcon className="h-4 w-4 text-[var(--museu-red)] shrink-0" />
                <span>
                  {galeria.totalFotos ?? 0}{' '}
                  {(galeria.totalFotos ?? 0) === 1 ? 'fotografia' : 'fotografias'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Galeria */}
      <section className="py-10 sm:py-12">
        <div className="container mx-auto px-4">
          {galleryImages.length > 0 ? (
            <ImageGallery
              images={galleryImages}
              title={galeria.titulo}
              description={galeria.descricao ?? undefined}
            />
          ) : (
            <div className="rounded-xl border border-dashed border-gray-300 bg-white flex flex-col items-center justify-center py-20 text-gray-500">
              <ImageIcon className="h-14 w-14 mb-3 text-gray-400" />
              <p className="text-base font-medium">
                Nenhuma foto cadastrada nesta galeria ainda.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Navegação inferior */}
      <section className="py-10 border-t border-gray-200 bg-white">
        <div className="container mx-auto px-4 text-center">
          <Link
            href="/galerias"
            className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-md bg-[var(--museu-red)] px-6 py-2.5 text-sm sm:text-base font-semibold text-white hover:bg-red-700 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Ver Todas as Galerias</span>
          </Link>
        </div>
      </section>
    </div>
  )
}
