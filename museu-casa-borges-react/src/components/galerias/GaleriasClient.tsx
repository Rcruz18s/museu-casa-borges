'use client'

import React, { useMemo, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowRight,
  Calendar,
  Camera,
  FolderOpen,
  Image as ImageIcon,
  Search,
  Users,
} from 'lucide-react'
import type { GaleriaAlbumDTO } from '@/features/galerias/dto/galerias.dto'
import { AgendarVisitaButton } from '@/components/visitas/AgendarVisitaButton'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'

interface GaleriasClientProps {
  galerias: GaleriaAlbumDTO[]
}

function formatDate(dateStr: string | null): string {
  if (!dateStr) return ''
  const date = new Date(dateStr + 'T12:00:00')
  if (Number.isNaN(date.getTime())) return dateStr
  return date.toLocaleDateString('pt-BR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export function GaleriasClient({ galerias }: GaleriasClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('todas')
  const [searchTerm, setSearchTerm] = useState('')

  const categories = useMemo(() => {
    const map = new Map<string, number>()
    for (const g of galerias) {
      const cat = g.categoria?.trim()
      if (cat) {
        map.set(cat, (map.get(cat) ?? 0) + 1)
      }
    }
    return Array.from(map.entries()).map(([nome, count]) => ({ nome, count }))
  }, [galerias])

  const totalFotos = useMemo(
    () => galerias.reduce((sum, g) => sum + (g.totalFotos ?? 0), 0),
    [galerias]
  )

  const filteredGalerias = useMemo(() => {
    return galerias.filter((g) => {
      if (
        selectedCategory !== 'todas' &&
        (g.categoria?.trim() || '') !== selectedCategory
      ) {
        return false
      }
      if (searchTerm.trim()) {
        const term = searchTerm.trim().toLowerCase()
        const match = [g.titulo, g.descricao, g.categoria]
          .filter(Boolean)
          .some((v) => String(v).toLowerCase().includes(term))
        if (!match) return false
      }
      return true
    })
  }, [galerias, selectedCategory, searchTerm])

  return (
    <div className="min-h-screen bg-[#F7F5F2]">
      {/* Cabeçalho escuro padrão do site */}
      <section className="bg-[var(--museu-black)] text-white border-b border-white/10">
        <div className="container mx-auto px-4 pt-12 pb-8 sm:pt-16 sm:pb-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[var(--museu-red)] mb-2">
                Museu Casa Borges · Registros Visuais
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
                Galerias Fotográficas
              </h1>
              <p className="mt-3 text-base sm:text-lg text-gray-300 leading-relaxed">
                Registros visuais da vida cultural, oficinas educativas, visitas escolares e eventos realizados no Museu Casa Borges em Barra do Bugres.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2.5 shrink-0">
              <div className="rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 min-w-[120px]">
                <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-gray-400">
                  <FolderOpen className="w-3.5 h-3.5 text-[var(--museu-red)] shrink-0" />
                  <span>Álbuns</span>
                </div>
                <div className="mt-1 text-xl font-bold text-white tabular-nums">
                  {galerias.length}
                </div>
              </div>
              <div className="rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 min-w-[120px]">
                <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-gray-400">
                  <ImageIcon className="w-3.5 h-3.5 text-[var(--museu-red)] shrink-0" />
                  <span>Fotografias</span>
                </div>
                <div className="mt-1 text-xl font-bold text-white tabular-nums">
                  {totalFotos}
                </div>
              </div>
            </div>
          </div>

          {/* Seletor de categorias no mesmo padrão de Exposições / Biblioteca / Acervo */}
          {categories.length > 0 && (
            <div
              role="tablist"
              aria-label="Categorias das Galerias"
              className="mt-8 flex flex-wrap gap-2.5"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedCategory === 'todas'}
                onClick={() => setSelectedCategory('todas')}
                className={cn(
                  'min-h-[44px] px-4 py-2 rounded-xl border text-sm font-semibold transition-all inline-flex items-center gap-2',
                  selectedCategory === 'todas'
                    ? 'bg-[var(--museu-red)] border-[var(--museu-red)] text-white shadow-md'
                    : 'bg-white/5 border-white/15 text-gray-200 hover:bg-white/10 hover:border-white/30'
                )}
              >
                <span>Todas</span>
                <span
                  className={cn(
                    'text-xs px-2 py-0.5 rounded-full',
                    selectedCategory === 'todas'
                      ? 'bg-white/20 text-white'
                      : 'bg-white/10 text-gray-300'
                  )}
                >
                  {galerias.length}
                </span>
              </button>

              {categories.map((cat) => {
                const isActive = selectedCategory === cat.nome
                return (
                  <button
                    key={cat.nome}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedCategory(cat.nome)}
                    className={cn(
                      'min-h-[44px] px-4 py-2 rounded-xl border text-sm font-semibold transition-all inline-flex items-center gap-2',
                      isActive
                        ? 'bg-[var(--museu-red)] border-[var(--museu-red)] text-white shadow-md'
                        : 'bg-white/5 border-white/15 text-gray-200 hover:bg-white/10 hover:border-white/30'
                    )}
                  >
                    <span>{cat.nome}</span>
                    <span
                      className={cn(
                        'text-xs px-2 py-0.5 rounded-full',
                        isActive
                          ? 'bg-white/20 text-white'
                          : 'bg-white/10 text-gray-300'
                      )}
                    >
                      {cat.count}
                    </span>
                  </button>
                )
              })}
            </div>
          )}
        </div>
      </section>

      {/* Conteúdo Principal */}
      <div className="container mx-auto px-4 py-10 sm:py-12 space-y-12">
        {/* Barra de busca */}
        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder="Buscar álbum por título, tema ou descrição..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 h-11 bg-white"
            />
          </div>
          <span className="text-xs sm:text-sm font-medium text-gray-500 shrink-0 px-1">
            {filteredGalerias.length}{' '}
            {filteredGalerias.length === 1
              ? 'álbum encontrado'
              : 'álbuns encontrados'}
          </span>
        </div>

        {/* Grid de álbuns */}
        {filteredGalerias.length === 0 ? (
          <div className="rounded-xl border border-dashed border-gray-300 bg-white px-6 py-14 text-center shadow-sm">
            <Camera className="w-10 h-10 text-gray-400 mx-auto mb-3" />
            <p className="text-base font-semibold text-gray-800">
              Nenhuma galeria encontrada
            </p>
            <p className="mt-1 text-sm text-gray-500">
              Tente alterar a categoria selecionada ou o termo de busca.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGalerias.map((galeria) => (
              <Link
                key={galeria.id}
                href={`/galerias/${galeria.slug}`}
                className="group flex flex-col bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-xl hover:border-[var(--museu-red)]/60 transition-all duration-300"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-gray-100">
                  {galeria.capaUrl ? (
                    <Image
                      src={galeria.capaUrl}
                      alt={galeria.titulo}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                      <Camera className="h-12 w-12 text-gray-400" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />

                  {galeria.categoria && (
                    <span className="absolute top-3 left-3 rounded-full bg-[var(--museu-red)] px-3 py-1 text-xs font-semibold text-white">
                      {galeria.categoria}
                    </span>
                  )}

                  <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-black/75 px-2.5 py-1 text-xs font-semibold text-white">
                    <ImageIcon className="h-3.5 w-3.5" />
                    {galeria.totalFotos ?? 0}
                  </span>
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <h2 className="text-lg sm:text-xl font-bold text-[var(--museu-black)] group-hover:text-[var(--museu-red)] transition-colors leading-snug line-clamp-2">
                    {galeria.titulo}
                  </h2>

                  {galeria.descricao && (
                    <p className="text-sm text-[var(--museu-gray)] mt-2 leading-relaxed flex-1 line-clamp-3">
                      {galeria.descricao}
                    </p>
                  )}

                  <div className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-between gap-3">
                    {galeria.dataEvento ? (
                      <span className="inline-flex items-center gap-1.5 text-xs text-gray-500">
                        <Calendar className="w-3.5 h-3.5 text-[var(--museu-red)] shrink-0" />
                        <span>{formatDate(galeria.dataEvento)}</span>
                      </span>
                    ) : (
                      <span className="text-xs text-gray-500">
                        Museu Casa Borges
                      </span>
                    )}

                    <span className="inline-flex items-center gap-1 text-sm font-semibold text-[var(--museu-red)] shrink-0">
                      Ver galeria
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* Bloco institucional sobre memória visual */}
        <section className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-8 shadow-sm">
          <div className="grid md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-7 space-y-4">
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.18em] text-[var(--museu-red)]">
                Memória Coletiva
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[var(--museu-black)]">
                Documentando a vida cultural de Barra do Bugres
              </h2>
              <p className="text-sm sm:text-base text-[var(--museu-gray)] leading-relaxed">
                Cada álbum reúne registros de oficinas educativas, ações com escolas municipais, inaugurações de mostras e encontros comunitários que constroem o cotidiano vivo do Museu Casa Borges.
              </p>
              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                <div className="flex items-start gap-3 rounded-xl bg-[#F7F5F2] p-4 border border-gray-200">
                  <span className="h-9 w-9 rounded-lg bg-[var(--museu-red)] text-white flex items-center justify-center shrink-0">
                    <Camera className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-[var(--museu-black)]">
                      Acervo de Eventos
                    </h3>
                    <p className="text-xs text-[var(--museu-gray)] mt-0.5">
                      Cobertura fotográfica das ações desde 2018.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 rounded-xl bg-[#F7F5F2] p-4 border border-gray-200">
                  <span className="h-9 w-9 rounded-lg bg-[var(--museu-black)] text-white flex items-center justify-center shrink-0">
                    <Users className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-[var(--museu-black)]">
                      Participação Comunitária
                    </h3>
                    <p className="text-xs text-[var(--museu-gray)] mt-0.5">
                      Estudantes, artistas, artesãos e pesquisadores.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="md:col-span-5 relative aspect-[4/3] rounded-xl overflow-hidden shadow-md">
              <Image
                src="/images/fundo2.jpg"
                alt="Atividades culturais no Museu Casa Borges"
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>
      </div>

      {/* Faixa CTA padrão do site */}
      <section className="py-12 bg-[var(--museu-red)] text-white">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold">
              Participe das próximas ações do museu
            </h2>
            <p className="text-white/90 mt-2 text-sm sm:text-base">
              Confira o calendário cultural ou agende uma visita guiada para sua escola ou grupo.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <Link
              href="/eventos"
              className="min-h-[46px] inline-flex items-center justify-center gap-2 rounded-md bg-white px-6 py-2.5 text-sm sm:text-base font-semibold text-[var(--museu-red)] hover:bg-gray-100 transition-colors"
            >
              <Calendar className="h-4 w-4" />
              Ver Calendário
            </Link>
            <AgendarVisitaButton
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white hover:text-[var(--museu-red)] min-h-[46px]"
              label="Agendar Visita"
            />
          </div>
        </div>
      </section>
    </div>
  )
}
