'use client'

import React from 'react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Eye,
  Download,
  ExternalLink,
  Star,
  Calendar,
  User,
  FileText,
} from 'lucide-react'
import { PDFThumbnail } from './PDFThumbnail'
import { PDFItem } from '@/hooks/usePDFData'

interface PDFCardProps {
  pdf: PDFItem
  onRead?: (pdf: PDFItem) => void
  onDownload?: (pdf: PDFItem) => void
  className?: string
}

function getPdfCategoria(pdf: PDFItem): string {
  if ('categoria' in pdf && typeof pdf.categoria === 'string' && pdf.categoria) {
    return pdf.categoria
  }
  return 'TCC'
}

export function PDFCard({
  pdf,
  onRead,
  onDownload,
  className = '',
}: PDFCardProps) {
  const formatViews = (views: number = 0) => {
    if (views >= 1000) {
      return `${(views / 1000).toFixed(1)}k`
    }
    return views.toString()
  }

  const renderStars = (rating: number = 5) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`w-3 h-3 ${
          index < rating
            ? 'fill-amber-400 text-amber-400'
            : 'text-gray-300'
        }`}
      />
    ))
  }

  const handleRead = () => {
    if (onRead) {
      onRead(pdf)
    } else {
      window.open(pdf.pdfUrl, '_blank', 'noopener,noreferrer')
    }
  }

  const handleDownload = () => {
    if (onDownload) {
      onDownload(pdf)
    } else {
      const link = document.createElement('a')
      link.href = pdf.pdfUrl
      link.download = pdf.titulo
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    }
  }

  const categoriaLabel = getPdfCategoria(pdf)

  return (
    <div className={`group h-full ${className}`}>
      <Card className="h-full flex flex-col overflow-hidden border border-gray-200 shadow-sm hover:shadow-lg hover:border-[var(--museu-red)]/40 transition-all duration-300 bg-white rounded-xl">
        <CardHeader className="p-0 relative">
          <div className="aspect-[3/4] relative overflow-hidden bg-gray-100">
            <PDFThumbnail
              filePath={pdf.pdfUrl}
              title={pdf.titulo}
              className="w-full h-full object-cover"
            />

            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
              <div className="flex gap-2">
                <Button
                  type="button"
                  size="sm"
                  variant="secondary"
                  className="bg-white/95 hover:bg-white text-gray-900 h-10 w-10 p-0"
                  onClick={handleRead}
                  aria-label={`Ler ${pdf.titulo}`}
                >
                  <ExternalLink className="w-4 h-4" />
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="secondary"
                  className="bg-white/95 hover:bg-white text-gray-900 h-10 w-10 p-0"
                  onClick={handleDownload}
                  aria-label={`Baixar ${pdf.titulo}`}
                >
                  <Download className="w-4 h-4" />
                </Button>
              </div>
            </div>

            <div className="absolute top-2.5 left-2.5">
              <Badge
                variant="secondary"
                className="bg-[var(--museu-black)]/85 text-white text-[11px] font-medium border-0"
              >
                {categoriaLabel}
              </Badge>
            </div>

            {typeof pdf.rating === 'number' && (
              <div className="hidden sm:flex absolute top-2.5 right-2.5 items-center gap-0.5 bg-white/95 rounded-full px-2 py-1 shadow-sm">
                {renderStars(pdf.rating)}
              </div>
            )}
          </div>
        </CardHeader>

        <CardContent className="p-3 sm:p-4 flex flex-col flex-1 gap-2">
          <h3 className="font-semibold text-[var(--museu-black)] line-clamp-2 text-xs sm:text-sm leading-snug">
            {pdf.titulo}
          </h3>

          <div className="flex flex-col gap-0.5 sm:flex-row sm:items-center sm:gap-3 text-xs text-[var(--museu-gray)]">
            {pdf.autor && (
              <div className="flex items-center gap-1 min-w-0">
                <User className="w-3 h-3 shrink-0 text-[var(--museu-red)]" />
                <span className="truncate">{pdf.autor}</span>
              </div>
            )}
            {pdf.ano && (
              <div className="flex items-center gap-1 shrink-0">
                <Calendar className="w-3 h-3 text-[var(--museu-red)]" />
                <span>{pdf.ano}</span>
              </div>
            )}
          </div>

          {pdf.descricao && (
            <p className="hidden sm:block text-xs text-gray-600 line-clamp-2 leading-relaxed">
              {pdf.descricao}
            </p>
          )}

          {pdf.tags && pdf.tags.length > 0 && (
            <div className="hidden sm:flex flex-wrap gap-1">
              {pdf.tags.slice(0, 3).map((tag, index) => (
                <Badge
                  key={index}
                  variant="outline"
                  className="text-[11px] px-2 py-0.5 text-gray-600 border-gray-300"
                >
                  {tag}
                </Badge>
              ))}
            </div>
          )}

          <div className="mt-auto flex items-center justify-between gap-2 pt-2 border-t border-gray-100">
            <div className="hidden sm:flex items-center gap-3 text-xs text-gray-500">
              <div className="flex items-center gap-1">
                <Eye className="w-3 h-3" />
                <span>{formatViews(pdf.visualizacoes)}</span>
              </div>
              <div className="flex items-center gap-1">
                <FileText className="w-3 h-3" />
                <span>PDF</span>
              </div>
            </div>

            <div className="flex items-center gap-1.5 w-full sm:w-auto">
              <Button
                type="button"
                size="sm"
                variant="outline"
                className="h-9 sm:h-8 px-3 text-xs flex-1 sm:flex-initial border-gray-300 hover:border-[var(--museu-red)] hover:text-[var(--museu-red)]"
                onClick={handleRead}
              >
                Ler
              </Button>
              <Button
                type="button"
                size="sm"
                className="h-9 sm:h-8 px-2.5 text-xs bg-[var(--museu-red)] hover:bg-red-700 text-white"
                onClick={handleDownload}
                aria-label={`Download de ${pdf.titulo}`}
              >
                <Download className="w-3.5 h-3.5" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
