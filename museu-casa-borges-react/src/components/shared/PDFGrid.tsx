'use client'

import React, { useMemo, useState } from 'react'
import { PDFCard } from './PDFCard'
import { PDFItem } from '@/hooks/usePDFData'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Search,
  Filter,
  Grid3X3,
  List,
  SortAsc,
  SortDesc,
} from 'lucide-react'

interface PDFGridProps {
  pdfs: PDFItem[]
  title?: string
  description?: string
  emptyMessage?: string
  showSearch?: boolean
  showFilters?: boolean
  showViewToggle?: boolean
  defaultView?: 'grid' | 'list'
  onPDFRead?: (pdf: PDFItem) => void
  onPDFDownload?: (pdf: PDFItem) => void
  className?: string
}

type SortOption =
  | 'ordem'
  | 'titulo'
  | 'autor'
  | 'ano'
  | 'visualizacoes'
  | 'rating'
type SortDirection = 'asc' | 'desc'

function getItemCategory(item: PDFItem): string {
  if ('categoria' in item && typeof item.categoria === 'string' && item.categoria) {
    return item.categoria
  }
  return 'TCC'
}

export function PDFGrid({
  pdfs,
  title,
  description,
  emptyMessage = 'Nenhum documento encontrado',
  showSearch = true,
  showFilters = true,
  showViewToggle = true,
  defaultView = 'grid',
  onPDFRead,
  onPDFDownload,
  className = '',
}: PDFGridProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState<SortOption>('ordem')
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>(defaultView)
  const [selectedCategory, setSelectedCategory] = useState<string>('all')

  const filteredPDFs = useMemo(() => {
    let filtered = [...pdfs]

    if (searchTerm.trim()) {
      const term = searchTerm.trim().toLowerCase()
      filtered = filtered.filter(
        (pdf) =>
          pdf.titulo.toLowerCase().includes(term) ||
          pdf.autor.toLowerCase().includes(term) ||
          pdf.descricao?.toLowerCase().includes(term) ||
          pdf.tags?.some((tag) => tag.toLowerCase().includes(term))
      )
    }

    if (selectedCategory !== 'all') {
      filtered = filtered.filter((pdf) => getItemCategory(pdf) === selectedCategory)
    }

    filtered.sort((a, b) => {
      if (sortBy === 'ordem') {
        const ao =
          'ordem' in a && typeof a.ordem === 'number' ? a.ordem : 999999
        const bo =
          'ordem' in b && typeof b.ordem === 'number' ? b.ordem : 999999
        const cmp = ao - bo
        return sortDirection === 'asc' ? cmp : -cmp
      }

      const rawA = (a as unknown as Record<string, unknown>)[sortBy]
      const rawB = (b as unknown as Record<string, unknown>)[sortBy]

      if (sortBy === 'ano' || sortBy === 'visualizacoes' || sortBy === 'rating') {
        const av = Number(rawA) || 0
        const bv = Number(rawB) || 0
        return sortDirection === 'asc' ? av - bv : bv - av
      }

      const av = String(rawA ?? '').toLowerCase()
      const bv = String(rawB ?? '').toLowerCase()
      return sortDirection === 'asc'
        ? av.localeCompare(bv, 'pt-BR')
        : bv.localeCompare(av, 'pt-BR')
    })

    return filtered
  }, [pdfs, searchTerm, sortBy, sortDirection, selectedCategory])

  const categories = useMemo(() => {
    const uniqueCategories = [...new Set(pdfs.map((pdf) => getItemCategory(pdf)))]
    return uniqueCategories.sort((a, b) => a.localeCompare(b, 'pt-BR'))
  }, [pdfs])

  const toggleSortDirection = () => {
    setSortDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'))
  }

  return (
    <div className={`space-y-6 ${className}`}>
      {(title || description || showSearch || showFilters || showViewToggle) && (
        <div className="space-y-4">
          {(title || description) && (
            <div>
              {title && (
                <h2 className="text-2xl sm:text-3xl font-bold text-[var(--museu-black)]">
                  {title}
                </h2>
              )}
              {description && (
                <p className="text-sm sm:text-base text-[var(--museu-gray)] mt-1">
                  {description}
                </p>
              )}
            </div>
          )}

          <div className="flex flex-col md:flex-row gap-3">
            {showSearch && (
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Buscar por título, autor ou palavra-chave..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-full h-11 bg-white"
                />
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2">
              {showFilters && categories.length > 1 && (
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-40 h-11 bg-white">
                    <Filter className="w-4 h-4 mr-2 shrink-0 text-[var(--museu-red)]" />
                    <SelectValue placeholder="Assunto" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos os assuntos</SelectItem>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}

              {showFilters && (
                <div className="flex items-center gap-1.5">
                  <Select value={sortBy} onValueChange={(value: SortOption) => setSortBy(value)}>
                    <SelectTrigger className="w-36 h-11 bg-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ordem">Ordem do site</SelectItem>
                      <SelectItem value="titulo">Título</SelectItem>
                      <SelectItem value="autor">Autor</SelectItem>
                      <SelectItem value="ano">Ano</SelectItem>
                      <SelectItem value="visualizacoes">Visualizações</SelectItem>
                      <SelectItem value="rating">Avaliação</SelectItem>
                    </SelectContent>
                  </Select>

                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={toggleSortDirection}
                    className="h-11 w-11 bg-white"
                    aria-label="Inverter ordenação"
                  >
                    {sortDirection === 'asc' ? (
                      <SortAsc className="w-4 h-4" />
                    ) : (
                      <SortDesc className="w-4 h-4" />
                    )}
                  </Button>
                </div>
              )}

              {showViewToggle && (
                <div className="flex items-center border border-gray-200 rounded-lg p-1 bg-white ml-auto">
                  <Button
                    type="button"
                    variant={viewMode === 'grid' ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setViewMode('grid')}
                    className={
                      viewMode === 'grid'
                        ? 'px-2.5 bg-[var(--museu-red)] hover:bg-red-700 text-white'
                        : 'px-2.5'
                    }
                    aria-label="Visualização em grade"
                  >
                    <Grid3X3 className="w-4 h-4" />
                  </Button>
                  <Button
                    type="button"
                    variant={viewMode === 'list' ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setViewMode('list')}
                    className={
                      viewMode === 'list'
                        ? 'px-2.5 bg-[var(--museu-red)] hover:bg-red-700 text-white'
                        : 'px-2.5'
                    }
                    aria-label="Visualização em lista"
                  >
                    <List className="w-4 h-4" />
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <div className="text-xs sm:text-sm text-[var(--museu-gray)] font-medium">
        {filteredPDFs.length}{' '}
        {filteredPDFs.length === 1 ? 'documento encontrado' : 'documentos encontrados'}
      </div>

      {filteredPDFs.length > 0 ? (
        <div
          className={
            viewMode === 'grid'
              ? 'grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-6'
              : 'grid grid-cols-1 md:grid-cols-2 gap-4'
          }
        >
          {filteredPDFs.map((pdf) => (
            <PDFCard
              key={pdf.id}
              pdf={pdf}
              onRead={onPDFRead}
              onDownload={onPDFDownload}
              className={viewMode === 'list' ? 'max-w-none' : ''}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-white rounded-xl border border-dashed border-gray-300">
          <div className="text-gray-700 font-semibold text-base mb-1">
            {emptyMessage}
          </div>
          <div className="text-gray-500 text-sm">
            Tente ajustar os filtros ou o termo de busca
          </div>
        </div>
      )}
    </div>
  )
}
