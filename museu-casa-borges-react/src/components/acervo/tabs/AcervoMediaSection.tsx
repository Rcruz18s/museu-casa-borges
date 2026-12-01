"use client"

import { ExternalLink, FileText, Film, Image as ImageIcon, Music } from "lucide-react"
import type { PublicAcervoMediaDTO } from "@/features/acervo/dto/public-acervo.dto"

type Props = {
  title: string
  description: string
  emptyTitle: string
  emptyDescription: string
  media: PublicAcervoMediaDTO[]
  keyword?: string
}

function mediaTypeLabel(value: string | null) {
  if (!value) return "Arquivo"
  if (value === "imagem") return "Imagem"
  if (value === "documento") return "Documento"
  if (value === "video") return "Vídeo"
  if (value === "audio") return "Áudio"
  return value
}

function mediaTypeIcon(value: string | null) {
  if (value === "imagem") return ImageIcon
  if (value === "video") return Film
  if (value === "audio") return Music
  return FileText
}

export default function AcervoMediaSection({
  title,
  description,
  emptyTitle,
  emptyDescription,
  media,
  keyword,
}: Props) {
  const normalizedKeyword = keyword?.trim().toLowerCase() ?? ""
  const visibleMedia = normalizedKeyword
    ? media.filter((entry) =>
        [entry.nome, entry.legenda, entry.tipo, entry.categoriaNome, entry.url]
          .filter(Boolean)
          .some((value) =>
            String(value).toLowerCase().includes(normalizedKeyword)
          )
      )
    : media

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 border-b border-gray-200">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[var(--museu-black)]">
            {title}
          </h2>
          <p className="text-sm sm:text-base text-[var(--museu-gray)] mt-1 max-w-3xl">
            {description}
          </p>
        </div>
        <span className="text-xs sm:text-sm font-medium text-gray-500 shrink-0">
          {visibleMedia.length} {visibleMedia.length === 1 ? "item" : "itens"}
        </span>
      </div>

      {visibleMedia.length === 0 ? (
        <div className="rounded-xl border border-dashed border-gray-300 bg-white px-6 py-12 text-center">
          <p className="text-base font-semibold text-gray-800">{emptyTitle}</p>
          <p className="mt-1 text-sm text-gray-500">{emptyDescription}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleMedia.map((entry) => {
            const Icon = mediaTypeIcon(entry.tipo)
            const label = mediaTypeLabel(entry.tipo)
            const displayTitle =
              entry.nome?.trim() || entry.legenda?.trim() || "Mídia sem título"

            return (
              <article
                key={entry.id}
                className="group flex flex-col justify-between rounded-xl border border-gray-200 bg-white p-5 shadow-sm hover:shadow-lg hover:border-[var(--museu-red)]/50 transition-all duration-200"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--museu-red)]/10 text-[var(--museu-red)]">
                      <Icon className="w-4 h-4" />
                    </span>
                    <div className="flex flex-wrap gap-1.5 justify-end">
                      {entry.categoriaNome && (
                        <span className="rounded-full bg-[#F7F5F2] border border-gray-200 px-2.5 py-0.5 text-[11px] font-medium text-gray-700">
                          {entry.categoriaNome}
                        </span>
                      )}
                      <span className="rounded-full bg-[var(--museu-black)] px-2.5 py-0.5 text-[11px] font-semibold text-white">
                        {label}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-[var(--museu-black)] group-hover:text-[var(--museu-red)] transition-colors line-clamp-2">
                    {displayTitle}
                  </h3>

                  {entry.legenda && entry.legenda !== displayTitle && (
                    <p className="mt-1.5 text-sm text-[var(--museu-gray)] line-clamp-2">
                      {entry.legenda}
                    </p>
                  )}
                </div>

                <div className="mt-5 pt-3 border-t border-gray-100">
                  <a
                    href={entry.url}
                    target="_blank"
                    rel="noreferrer"
                    className="min-h-[40px] inline-flex items-center justify-center gap-2 rounded-md border border-gray-300 bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-[var(--museu-black)] hover:border-[var(--museu-red)] hover:bg-[var(--museu-red)] hover:text-white transition-colors"
                  >
                    <span>Abrir arquivo</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            )
          })}
        </div>
      )}
    </div>
  )
}
