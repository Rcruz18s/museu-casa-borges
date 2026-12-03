'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {
  ArrowRight,
  BookOpen,
  Compass,
  FileText,
  GraduationCap,
  History,
  Landmark,
  Layers,
  MapPin,
  ScrollText,
} from 'lucide-react'

import { AgendarVisitaButton } from '@/components/visitas/AgendarVisitaButton'
import { MuseumLogo } from '@/components/brand/MuseumLogo'
import { NoticiaPopup } from '@/components/noticias/NoticiaPopup'

function useBackgroundCarousel(images: string[], intervalMs: number = 8000) {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    if (images.length <= 1) return

    const intervalId = window.setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length)
    }, intervalMs)

    return () => window.clearInterval(intervalId)
  }, [images, intervalMs])

  return currentIndex
}

const EXPOSICAO_FRENTES = [
  {
    title: 'Exposições realizadas',
    tag: 'Presencial & Cartazes',
    description:
      'Mostras presenciais, ciclos inaugurais e arquivo de cartazes que marcaram a história da Casa Borges desde 2018.',
    href: '/exposicoes/realizadas',
    image: '/sobre/museu1.jpg',
    icon: History,
  },
  {
    title: 'Exposições virtuais',
    tag: 'Curadoria Digital',
    description:
      'Coleções temáticas sobre o povo Balatiponé-Umutina, comunidades quilombolas, mulheres e artistas regionais.',
    href: '/exposicoes/virtuais',
    image: '/exposicoes/virtuais/cartaz191.jpg',
    icon: Layers,
  },
  {
    title: 'Tour virtual',
    tag: 'Visita Interativa',
    description:
      'Percorra a fachada histórica, salas expositivas, galeria de artistas e ateliê de cerâmica sem sair de casa.',
    href: '/exposicoes/tour-virtual',
    image: '/sobre/casaherculano.jpg',
    icon: Compass,
  },
]

const BIBLIOTECA_DIVISOES = [
  {
    title: 'Livros e e-books',
    subtitle: 'Obras digitais & história regional',
    href: '/biblioteca?categoria=publicacoes',
    icon: BookOpen,
  },
  {
    title: 'Artigos',
    subtitle: 'Estudos científicos e patrimônio',
    href: '/biblioteca?categoria=artigos',
    icon: FileText,
  },
  {
    title: 'Teses e dissertações',
    subtitle: 'Pesquisas de pós-graduação relacionadas ao patrimônio cultural de Barra do Bugres e região',
    href: '/biblioteca?categoria=pesquisas',
    icon: ScrollText,
  },
  {
    title: 'TCC',
    subtitle: 'Monografias e trabalhos acadêmicos',
    href: '/biblioteca?categoria=tcc',
  icon: GraduationCap,
  },
]

export default function Home() {
  const backgroundImages = [
    '/images/fundo1.jpg',
    '/images/fundo2.jpg',
    '/images/fundo3.jpg',
    '/images/fundo4.jpg',
  ]

  const currentIndex = useBackgroundCarousel(backgroundImages, 8000)

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[calc(100vh-4.25rem)] w-full flex items-center justify-center overflow-hidden bg-[var(--museu-black)] text-white">
        <div className="absolute inset-0 z-0 pointer-events-none">
          {backgroundImages.map((src, idx) => (
            <div
              key={src}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                idx === currentIndex ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <Image
                src={src}
                alt="Museu Casa Borges em Barra do Bugres"
                fill
                sizes="100vw"
                className="object-cover object-center"
                priority={idx === 0}
              />
            </div>
          ))}
        </div>

        <div className="absolute inset-0 z-[1] bg-gradient-to-b from-black/65 via-black/50 to-black/75 pointer-events-none" />

        <div className="relative z-10 container mx-auto px-4 py-12 text-center max-w-4xl">
          <div className="inline-flex justify-center mb-6">
            <MuseumLogo variant="on-dark" layout="mark" markClassName="h-14 sm:h-16 drop-shadow-md" />
          </div>

          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.22em] text-white/85 mb-3">
            Barra do Bugres · Mato Grosso
          </p>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-[1.12] drop-shadow-md">
            Museu Casa Borges
          </h1>

          <p className="mt-3 text-xs sm:text-sm md:text-base text-white/85 max-w-xl mx-auto leading-relaxed">
            Casa de memória, pesquisa e cultura mato-grossense — do patrimônio poaieiro às vozes indígenas, quilombolas e artísticas da região.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Link
              href="/exposicoes"
              className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 rounded-md bg-[#d12424] hover:bg-[#b51d1d] px-7 py-3 text-sm sm:text-base font-semibold text-white shadow-lg transition-colors whitespace-nowrap"
            >
              <span>Explorar Exposições</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </Link>
            <Link
              href="/o-museu"
              className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center rounded-md border border-white/80 bg-black/40 hover:bg-white hover:text-[#000000] px-7 py-3 text-sm sm:text-base font-medium text-white transition-colors whitespace-nowrap"
            >
              Conheça o Museu
            </Link>
          </div>
        </div>
      </section>

      {/* Exposições: As 3 Frentes */}
      <section className="py-16 sm:py-20 bg-[#F7F5F2] border-b border-gray-200">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.18em] text-[var(--museu-red)] mb-2">
                Curadoria &amp; Visitação
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-[var(--museu-black)] tracking-tight">
                Seleção de Exposições
              </h2>
              <p className="text-base text-[var(--museu-gray)] max-w-2xl mt-2">
                Navegue pelas mostras realizadas na casa histórica, pelas exposições virtuais temáticas ou faça o tour interativo pelos ambientes.
              </p>
            </div>
            <Link
              href="/exposicoes"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--museu-red)] hover:underline shrink-0"
            >
              Abrir central de exposições
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {EXPOSICAO_FRENTES.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex flex-col bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-xl hover:border-[var(--museu-red)]/50 transition-all duration-300"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-[var(--museu-red)] px-3 py-1 text-xs font-semibold text-white">
                      <Icon className="w-3.5 h-3.5" />
                      {item.tag}
                    </span>
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="text-xl font-bold text-[var(--museu-black)] group-hover:text-[var(--museu-red)] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[var(--museu-gray)] mt-2 leading-relaxed flex-1">
                      {item.description}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[var(--museu-red)]">
                      Acessar seleção
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* Biblioteca Digital: As 4 Divisões */}
      <section className="py-16 sm:py-20 bg-white border-b border-gray-200">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.18em] text-[var(--museu-red)] mb-2">
                Pesquisa &amp; Acesso Aberto
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-[var(--museu-black)] tracking-tight">
                Biblioteca Digital
              </h2>
              <p className="text-base text-[var(--museu-gray)] max-w-2xl mt-2">
                Consulte e baixe gratuitamente obras em PDF organizadas em quatro divisões acadêmicas e literárias sobre Barra do Bugres e Mato Grosso.
              </p>
            </div>
            <Link
              href="/biblioteca"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--museu-red)] hover:underline shrink-0"
            >
              Explorar biblioteca completa
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {BIBLIOTECA_DIVISOES.map((divisao, index) => {
              const Icon = divisao.icon
              return (
                <Link
                  key={divisao.href}
                  href={divisao.href}
                  className="group relative flex flex-col justify-between rounded-xl border border-gray-200 bg-[#F7F5F2] p-6 transition-all duration-200 hover:bg-white hover:border-[var(--museu-red)] hover:shadow-md min-h-[168px]"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--museu-red)]/10 text-[var(--museu-red)] group-hover:bg-[var(--museu-red)] group-hover:text-white transition-colors">
                        <Icon className="w-5 h-5" />
                      </span>
                      <span className="text-xs font-mono font-semibold text-gray-400">
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-[var(--museu-black)] group-hover:text-[var(--museu-red)] transition-colors">
                      {divisao.title}
                    </h3>
                    <p className="text-sm text-[var(--museu-gray)] mt-1">
                      {divisao.subtitle}
                    </p>
                  </div>
                  <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--museu-red)]">
                    Consultar acervo
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* Acervo & Instituição */}
      <section className="py-16 bg-[#F7F5F2]">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--museu-red)]">
                <Landmark className="w-4 h-4" />
                Patrimônio &amp; Extensão UNEMAT
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-[var(--museu-black)] leading-tight">
                Uma casa histórica viva no coração de Barra do Bugres
              </h2>
              <p className="text-base text-[var(--museu-gray)] leading-relaxed">
                Instalado em um casarão histórico na Rua Voluntários da Pátria, o Museu Casa Borges nasceu da união entre professores, historiadores, artistas, a UNEMAT e o Departamento de Cultura de Barra do Bugres, atuando desde 2018 com exposições, oficinas e pesquisa aberta à comunidade.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/acervo"
                  className="min-h-[44px] inline-flex items-center gap-2 rounded-md bg-[var(--museu-black)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--museu-gray)] transition-colors"
                >
                  Explorar Acervo Digital
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/galerias"
                  className="min-h-[44px] inline-flex items-center gap-2 rounded-md border border-gray-300 bg-white px-5 py-2.5 text-sm font-semibold text-[var(--museu-black)] hover:border-[var(--museu-red)] hover:text-[var(--museu-red)] transition-colors"
                >
                  Galerias Fotográficas
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="relative aspect-[4/5] rounded-xl overflow-hidden shadow-md">
                <Image
                  src="/sobre/museu.jpg"
                  alt="Oficina de cerâmica no Museu Casa Borges"
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[4/5] rounded-xl overflow-hidden shadow-md mt-6">
                <Image
                  src="/sobre/casaherculano1.jpg"
                  alt="Casa histórica em Barra do Bugres"
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Visite o Museu — Call to Action */}
      <section className="py-12 md:py-14 bg-[var(--museu-red)] text-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="text-center lg:text-left max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-white/85 mb-2">
                <MapPin className="w-4 h-4" />
                Rua Voluntários da Pátria, nº 80 · Terça a Sexta, 9h às 17h
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">
                Agende sua visita ao Museu Casa Borges
              </h2>
              <p className="text-white/90 mt-2 text-sm sm:text-base">
                Recebemos escolas, pesquisadores e visitantes interessados na história e cultura de Barra do Bugres e Mato Grosso.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <AgendarVisitaButton
                size="lg"
                className="bg-white text-[var(--museu-red)] hover:bg-gray-100 border-white text-base px-6 py-3 rounded-md font-semibold min-h-[48px]"
              />
              <Link
                href="/contato"
                className="min-h-[48px] inline-flex items-center justify-center rounded-md border border-white/80 px-6 py-3 text-base font-medium text-white hover:bg-white/10 transition-colors"
              >
                Como chegar
              </Link>
            </div>
          </div>
        </div>
      </section>

      <NoticiaPopup />
    </>
  )
}
