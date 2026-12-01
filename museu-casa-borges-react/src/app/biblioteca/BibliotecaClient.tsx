'use client'

import { useEffect, useMemo, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { BookOpen, FileText, GraduationCap, ScrollText } from 'lucide-react'
import { Tabs, TabsContent } from '@/components/ui/tabs'
import { usePDFData } from '@/hooks/usePDFData'
import { PDFGrid } from '@/components/shared/PDFGrid'
import type { BibliotecaCategory } from '@/hooks/useBibliotecaData'
import { cn } from '@/lib/utils'

interface DivisionConfig {
  id: BibliotecaCategory
  numero: string
  titulo: string
  descricao: string
  emptyMessage: string
  icon: typeof BookOpen
}

const BIBLIOTECA_DIVISOES: DivisionConfig[] = [
  {
    id: 'publicacoes',
    numero: '01',
    titulo: 'Livros e e-books',
    descricao:
      'Livros, obras digitais e publicações institucionais sobre a história e cultura de Barra do Bugres e Mato Grosso.',
    emptyMessage: 'Nenhum livro ou e-book encontrado',
    icon: BookOpen,
  },
  {
    id: 'artigos',
    numero: '02',
    titulo: 'Artigos',
    descricao:
      'Artigos científicos, ensaios e comunicações acadêmicas sobre patrimônio cultural e memória regional.',
    emptyMessage: 'Nenhum artigo encontrado',
    icon: FileText,
  },
  {
    id: 'pesquisas',
    numero: '03',
    titulo: 'Teses e dissertações',
    descricao:
      'Pesquisas de mestrado e doutorado sobre povos indígenas, territórios quilombolas, poaieiros e história local.',
    emptyMessage: 'Nenhuma tese ou dissertação encontrada',
    icon: ScrollText,
  },
  {
    id: 'tcc',
    numero: '04',
    titulo: 'TCC',
    descricao:
      'Trabalhos de Conclusão de Curso e monografias desenvolvidas em parceria com a comunidade acadêmica.',
    emptyMessage: 'Nenhum TCC encontrado',
    icon: GraduationCap,
  },
]

const CATEGORY_MAP: Record<string, BibliotecaCategory> = {
  publicacoes: 'publicacoes',
  'livros-ebooks': 'publicacoes',
  livros: 'publicacoes',
  artigos: 'artigos',
  pesquisas: 'pesquisas',
  'teses-dissertacoes': 'pesquisas',
  teses: 'pesquisas',
  tcc: 'tcc',
}

export default function BibliotecaClient() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [activeTab, setActiveTab] = useState<BibliotecaCategory>('publicacoes')

  const { dataByCategory, openPDF, downloadPDF, isLoading } = usePDFData()

  useEffect(() => {
    const categoria = searchParams.get('categoria')
    if (categoria) {
      const mappedCategory = CATEGORY_MAP[categoria.toLowerCase()] || 'publicacoes'
      setActiveTab(mappedCategory)
    }
  }, [searchParams])

  const handleSelectDivision = (division: BibliotecaCategory) => {
    setActiveTab(division)
    router.replace(`/biblioteca?categoria=${division}`, { scroll: false })
  }

  const totalDocs = useMemo(() => {
    return (
      (dataByCategory.publicacoes?.length ?? 0) +
      (dataByCategory.artigos?.length ?? 0) +
      (dataByCategory.pesquisas?.length ?? 0) +
      (dataByCategory.tcc?.length ?? 0)
    )
  }, [dataByCategory])

  return (
    <div className="min-h-screen bg-[#F7F5F2]">
      {/* Header + 4-Division Selector */}
      <section className="bg-[var(--museu-black)] text-white border-b border-white/10">
        <div className="container mx-auto px-4 pt-12 pb-8 sm:pt-16 sm:pb-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-3xl">
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[var(--museu-red)] mb-2">
                Museu Casa Borges · Acesso Aberto
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
                Biblioteca Digital
              </h1>
              <p className="mt-3 text-base sm:text-lg text-gray-300 leading-relaxed">
                Consulte e baixe obras em PDF divididas em quatro coleções dedicadas à história, cultura e pesquisa de Barra do Bugres e região.
              </p>
            </div>
            <div className="text-left md:text-right shrink-0">
              <span className="text-2xl sm:text-3xl font-bold text-white">
                {isLoading ? '...' : totalDocs}
              </span>
              <span className="block text-xs uppercase tracking-wider text-gray-400">
                Obras disponíveis
              </span>
            </div>
          </div>

          {/* 4-Division Selection Grid */}
          <div
            role="tablist"
            aria-label="Divisões da Biblioteca Digital"
            className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
          >
            {BIBLIOTECA_DIVISOES.map((divisao) => {
              const Icon = divisao.icon
              const isActive = activeTab === divisao.id
              const count = dataByCategory[divisao.id]?.length ?? 0

              return (
                <button
                  key={divisao.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelectDivision(divisao.id)}
                  className={cn(
                    'min-h-[76px] flex flex-col justify-between rounded-xl border p-4 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white',
                    isActive
                      ? 'bg-[var(--museu-red)] border-[var(--museu-red)] text-white shadow-lg'
                      : 'bg-white/5 border-white/15 text-gray-200 hover:bg-white/10 hover:border-white/30'
                  )}
                >
                  <div className="flex items-center justify-between w-full gap-2">
                    <span
                      className={cn(
                        'h-9 w-9 rounded-lg flex items-center justify-center shrink-0',
                        isActive ? 'bg-white/20 text-white' : 'bg-white/10 text-[var(--museu-red)]'
                      )}
                    >
                      <Icon className="w-4 h-4" />
                    </span>
                    <span
                      className={cn(
                        'text-xs font-semibold px-2.5 py-0.5 rounded-full',
                        isActive
                          ? 'bg-white/20 text-white'
                          : 'bg-white/10 text-gray-300'
                      )}
                    >
                      {count} {count === 1 ? 'obra' : 'obras'}
                    </span>
                  </div>

                  <div className="mt-3">
                    <span className="text-[11px] font-mono opacity-75 block">
                      Divisão {divisao.numero}
                    </span>
                    <span className="text-sm sm:text-base font-bold leading-snug block">
                      {divisao.titulo}
                    </span>
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* Active Division Content */}
      <div className="container mx-auto px-4 py-10 sm:py-12">
        <Tabs value={activeTab} onValueChange={(v) => handleSelectDivision(v as BibliotecaCategory)} className="w-full">
          {BIBLIOTECA_DIVISOES.map((divisao) => (
            <TabsContent key={divisao.id} value={divisao.id} className="mt-0">
              <PDFGrid
                pdfs={dataByCategory?.[divisao.id] || []}
                title={divisao.titulo}
                description={divisao.descricao}
                emptyMessage={divisao.emptyMessage}
                onPDFRead={openPDF}
                onPDFDownload={downloadPDF}
              />
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </div>
  )
}
