"use client"

import { useSearchParams } from "next/navigation"
import { useCallback, useEffect, useMemo, useState } from "react"

import HeroAcervo from "@/components/acervo/HeroAcervo"
import SearchBarAcervo, { AcervoFilterValues } from "@/components/acervo/SearchBarAcervo"
import AcervoMediaSection from "@/components/acervo/tabs/AcervoMediaSection"
import FotografiasSection from "@/components/acervo/tabs/FotografiasSection"
import type { PublicAcervoOverviewDTO } from "@/features/acervo/dto/public-acervo.dto"

type Props = {
  overview: PublicAcervoOverviewDTO
}

export default function AcervoClient({ overview }: Props) {
  const searchParams = useSearchParams()
  const materialOptions = useMemo(
    () => [
      { value: "todos", label: "Todos" },
      ...overview.tabs.map((tab) => ({
        value: tab.slug,
        label: tab.nome,
      })),
    ],
    [overview.tabs]
  )
  const firstTabSlug = overview.tabs[0]?.slug ?? ""
  const [activeTab, setActiveTab] = useState<string>(firstTabSlug)

  const [filters, setFilters] = useState<AcervoFilterValues>({
    keyword: "",
    material: "todos",
    period: "qualquer",
  })

  const availableTabSlugs = useMemo(
    () => new Set(overview.tabs.map((tab) => tab.slug)),
    [overview.tabs]
  )

  const handleFilterChange = useCallback(
    (patch: Partial<AcervoFilterValues>) => {
      setFilters((prev) => {
        const next = { ...prev, ...patch }

        if (
          patch.material &&
          patch.material !== "todos" &&
          availableTabSlugs.has(patch.material)
        ) {
          setActiveTab(patch.material)
        }

        return next
      })
    },
    [availableTabSlugs]
  )

  const onSearch = useCallback(() => {
    if (filters.material !== "todos" && availableTabSlugs.has(filters.material)) {
      setActiveTab(filters.material)
    }
  }, [availableTabSlugs, filters.material])

  useEffect(() => {
    if (!activeTab && firstTabSlug) {
      setActiveTab(firstTabSlug)
    }
  }, [activeTab, firstTabSlug])

  useEffect(() => {
    const categoriaParam = searchParams.get("categoria")

    if (!categoriaParam) {
      return
    }

    if (availableTabSlugs.has(categoriaParam)) {
      setActiveTab(categoriaParam)
      setFilters((current) => ({ ...current, material: categoriaParam }))
    }
  }, [availableTabSlugs, searchParams])

  const selectedTab = useMemo(
    () =>
      overview.tabs.find((tab) => tab.slug === activeTab) ??
      overview.tabs[0] ??
      null,
    [activeTab, overview.tabs]
  )

  return (
    <div className="min-h-screen bg-[#F7F5F2]">
      <HeroAcervo
        stats={overview.stats}
        tabs={overview.tabs}
        activeTab={selectedTab?.slug}
        onSelectTab={setActiveTab}
      />

      <div className="container mx-auto px-4 py-10 sm:py-12 space-y-8">
        <SearchBarAcervo
          values={filters}
          materialOptions={materialOptions}
          onChange={handleFilterChange}
          onSearch={onSearch}
        />

        {!selectedTab ? (
          <div className="rounded-xl border border-dashed border-gray-300 bg-white px-6 py-12 text-center shadow-sm">
            <h2 className="text-lg font-bold text-[var(--museu-black)]">
              Nenhuma coleção pública disponível
            </h2>
            <p className="mt-1 text-sm text-[var(--museu-gray)]">
              Cadastre categorias ativas e marque a opção de exibição pública no painel administrativo para liberar novas abas no acervo.
            </p>
          </div>
        ) : selectedTab.layout === "galeria" ? (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 border-b border-gray-200">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-[var(--museu-black)]">
                  {selectedTab.nome}
                </h2>
                {selectedTab.descricao && (
                  <p className="text-sm sm:text-base text-[var(--museu-gray)] mt-1 max-w-3xl">
                    {selectedTab.descricao}
                  </p>
                )}
              </div>
              <span className="text-xs sm:text-sm font-medium text-gray-500 shrink-0">
                {selectedTab.photos.length}{' '}
                {selectedTab.photos.length === 1 ? 'fotografia' : 'fotografias'}
              </span>
            </div>
            <FotografiasSection
              photos={selectedTab.photos}
              query={{ keyword: filters.keyword, period: filters.period }}
            />
          </div>
        ) : (
          <AcervoMediaSection
            title={selectedTab.nome}
            description={
              selectedTab.descricao ||
              `Explore as mídias disponíveis na coleção ${selectedTab.nome}.`
            }
            emptyTitle={`Nenhuma mídia em ${selectedTab.nome}`}
            emptyDescription="Cadastre arquivos nesta categoria para exibi-los ao público."
            media={selectedTab.media}
            keyword={filters.keyword}
          />
        )}
      </div>
    </div>
  )
}
