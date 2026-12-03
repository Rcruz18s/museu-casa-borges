'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ChevronDown, Facebook, Instagram, Menu, Search, User, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { GlobalSearch } from '@/components/search/GlobalSearch'
import { useGlobalSearch } from '@/hooks/useGlobalSearch'
import { MuseumLogo } from '@/components/brand/MuseumLogo'
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@/components/ui/navigation-menu'
import { cn } from '@/lib/utils'

interface NavSubItem {
  title: string
  description: string
  href: string
}

const SOBRE_ITEMS: NavSubItem[] = [
  {
    title: 'O Museu',
    description: 'História, criação pela Lei nº 1.533/2018 e parceria UNEMAT',
    href: '/o-museu',
  },
  {
    title: 'Equipe & Institucional',
    description: 'Conheça quem constrói e preserva a Casa Borges',
    href: '/sobre?tab=equipe',
  },
]

const BIBLIOTECA_ITEMS: NavSubItem[] = [
  {
    title: 'Livros e e-books',
    description: 'Obras digitais, livros e publicações do acervo regional',
    href: '/biblioteca?categoria=publicacoes',
  },
  {
    title: 'Artigos',
    description: 'Artigos científicos e estudos patrimoniais',
    href: '/biblioteca?categoria=artigos',
  },
  {
    title: 'Teses e dissertações',
    description: 'Pesquisas de pós-graduação relacionadas ao patrimônio cultural de Barra do Bugres e região',
    href: '/biblioteca?categoria=pesquisas',
  },
  {
    title: 'TCC',
    description: 'Trabalhos de Conclusão de Curso e monografias',
    href: '/biblioteca?categoria=tcc',
  },
]

const EXPOSICOES_ITEMS: NavSubItem[] = [
  {
    title: 'Exposições realizadas',
    description: 'Mostras presenciais, permanentes e arquivo de cartazes',
    href: '/exposicoes/realizadas',
  },
  {
    title: 'Exposições virtuais',
    description: 'Coleções digitais temáticas e galerias de artistas',
    href: '/exposicoes/virtuais',
  },
  {
    title: 'Tour virtual',
    description: 'Percurso interativo pelos ambientes da Casa Borges',
    href: '/exposicoes/tour-virtual',
  },
]

export default function Header() {
  const pathname = usePathname()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [openMobileGroup, setOpenMobileGroup] = useState<string | null>('exposicoes')
  const { isSearchOpen, openSearch, closeSearch } = useGlobalSearch()

  const toggleMobileGroup = (key: string) => {
    setOpenMobileGroup((prev) => (prev === key ? null : key))
  }

  const closeMobile = () => setIsMobileMenuOpen(false)

  const linkClass = (active: boolean) =>
    cn(
      'bg-transparent hover:bg-white/15 text-white font-medium text-sm xl:text-base px-3.5 py-2 rounded-md transition-colors inline-flex items-center justify-center whitespace-nowrap no-underline',
      active && 'bg-white/15'
    )

  return (
    <header className="bg-[var(--museu-red)] text-white shadow-md sticky top-0 z-50 border-b border-black/10">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-[70px] gap-3">
          {/* Logo Oficial SVG */}
          <Link
            href="/"
            className="flex items-center shrink-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
            aria-label="Página inicial - Museu Casa Borges"
          >
            <MuseumLogo variant="on-dark" layout="mark" markClassName="h-9 sm:h-10" />
          </Link>

          {/* Desktop Navigation */}
          <NavigationMenu className="hidden lg:flex">
            <NavigationMenuList className="flex items-center space-x-0.5">
              <NavigationMenuItem>
                <NavigationMenuTrigger className="bg-transparent hover:bg-white/15 focus:bg-white/15 data-[state=open]:bg-white/15 text-white font-medium text-sm xl:text-base">
                  Sobre
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid gap-2 p-4 w-[360px] bg-white border border-gray-200 shadow-xl rounded-lg">
                    {SOBRE_ITEMS.map((item) => (
                      <li key={item.href}>
                        <NavigationMenuLink asChild>
                          <Link
                            href={item.href}
                            className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-red-50 focus:bg-red-50"
                          >
                            <div className="text-sm font-semibold leading-none text-gray-900">
                              {item.title}
                            </div>
                            <p className="text-xs leading-snug text-gray-600 mt-1">
                              {item.description}
                            </p>
                          </Link>
                        </NavigationMenuLink>
                      </li>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuLink asChild className={linkClass(pathname.startsWith('/eventos'))}>
                  <Link href="/eventos">Calendário</Link>
                </NavigationMenuLink>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuLink asChild className={linkClass(pathname.startsWith('/acervo'))}>
                  <Link href="/acervo">Acervo</Link>
                </NavigationMenuLink>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger
                  className={cn(
                    'bg-transparent hover:bg-white/15 focus:bg-white/15 data-[state=open]:bg-white/15 text-white font-medium text-sm xl:text-base',
                    pathname.startsWith('/biblioteca') && 'bg-white/15'
                  )}
                >
                  Biblioteca
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="w-[480px] p-4 bg-white border border-gray-200 shadow-xl rounded-lg">
                    <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-gray-100">
                      <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                        4 Divisões da Biblioteca
                      </span>
                      <Link
                        href="/biblioteca"
                        className="text-xs font-semibold text-[var(--museu-red)] hover:underline"
                      >
                        Ver todas →
                      </Link>
                    </div>
                    <ul className="grid gap-2 grid-cols-2">
                      {BIBLIOTECA_ITEMS.map((item) => (
                        <li key={item.href}>
                          <NavigationMenuLink asChild>
                            <Link
                              href={item.href}
                              className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-red-50 focus:bg-red-50"
                            >
                              <div className="text-sm font-semibold leading-none text-gray-900">
                                {item.title}
                              </div>
                              <p className="line-clamp-2 text-xs leading-snug text-gray-600 mt-1">
                                {item.description}
                              </p>
                            </Link>
                          </NavigationMenuLink>
                        </li>
                      ))}
                    </ul>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger
                  className={cn(
                    'bg-transparent hover:bg-white/15 focus:bg-white/15 data-[state=open]:bg-white/15 text-white font-medium text-sm xl:text-base',
                    pathname.startsWith('/exposicoes') && 'bg-white/15'
                  )}
                >
                  Exposições
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="w-[420px] p-4 bg-white border border-gray-200 shadow-xl rounded-lg">
                    <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-gray-100">
                      <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                        Seleção de Exposições
                      </span>
                      <Link
                        href="/exposicoes"
                        className="text-xs font-semibold text-[var(--museu-red)] hover:underline"
                      >
                        Central de Exposições →
                      </Link>
                    </div>
                    <ul className="grid gap-2 grid-cols-1">
                      {EXPOSICOES_ITEMS.map((item) => (
                        <li key={item.href}>
                          <NavigationMenuLink asChild>
                            <Link
                              href={item.href}
                              className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-red-50 focus:bg-red-50"
                            >
                              <div className="text-sm font-semibold leading-none text-gray-900">
                                {item.title}
                              </div>
                              <p className="text-xs leading-snug text-gray-600 mt-1">
                                {item.description}
                              </p>
                            </Link>
                          </NavigationMenuLink>
                        </li>
                      ))}
                    </ul>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuLink asChild className={linkClass(pathname.startsWith('/galerias'))}>
                  <Link href="/galerias">Galeria</Link>
                </NavigationMenuLink>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuLink asChild className={linkClass(pathname.startsWith('/contato'))}>
                  <Link href="/contato">Contato</Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>

          {/* Actions & Mobile Trigger */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={openSearch}
              className="text-white hover:bg-white/15 h-10 w-10 rounded-full"
              aria-label="Buscar no site (Ctrl+K)"
            >
              <Search size={19} />
            </Button>

            <div className="hidden sm:flex items-center gap-1">
              <Link
                href="/admin/login"
                className="p-2.5 rounded-full hover:bg-white/15 transition-colors flex items-center justify-center"
                aria-label="Área administrativa"
              >
                <User size={19} />
              </Link>
              <a
                href="https://instagram.com/museucasaborges"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full hover:bg-white/15 transition-colors flex items-center justify-center"
                aria-label="Instagram do Museu Casa Borges"
              >
                <Instagram size={19} />
              </a>
              <a
                href="https://facebook.com/museucasaborges"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full hover:bg-white/15 transition-colors flex items-center justify-center"
                aria-label="Facebook do Museu Casa Borges"
              >
                <Facebook size={19} />
              </a>
            </div>

            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="lg:hidden text-white hover:bg-white/15 h-11 w-11"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-expanded={isMobileMenuOpen}
              aria-label={isMobileMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </Button>
          </div>
        </div>

        {/* Mobile Drawer Navigation — touch targets >= 44px, inline accordions */}
        {isMobileMenuOpen && (
          <nav
            aria-label="Navegação móvel"
            className="lg:hidden border-t border-white/20 py-4 max-h-[calc(100vh-4.5rem)] overflow-y-auto"
          >
            <div className="space-y-1.5">
              {/* Exposições Accordion */}
              <div>
                <button
                  type="button"
                  onClick={() => toggleMobileGroup('exposicoes')}
                  className="w-full min-h-[44px] flex items-center justify-between px-3 py-2.5 rounded-lg text-left font-semibold text-white hover:bg-white/10 transition-colors"
                  aria-expanded={openMobileGroup === 'exposicoes'}
                >
                  <span>Exposições</span>
                  <ChevronDown
                    size={18}
                    className={cn(
                      'transition-transform duration-200',
                      openMobileGroup === 'exposicoes' && 'rotate-180'
                    )}
                  />
                </button>
                {openMobileGroup === 'exposicoes' && (
                  <div className="mt-1 ml-3 pl-3 border-l border-white/25 space-y-1">
                    <Link
                      href="/exposicoes"
                      onClick={closeMobile}
                      className="block min-h-[44px] flex items-center px-3 py-2 rounded-md text-sm font-medium text-white/95 hover:bg-white/10"
                    >
                      Central de Exposições
                    </Link>
                    {EXPOSICOES_ITEMS.map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        onClick={closeMobile}
                        className="block min-h-[44px] flex items-center px-3 py-2 rounded-md text-sm text-white/90 hover:bg-white/10"
                      >
                        {sub.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Biblioteca Accordion */}
              <div>
                <button
                  type="button"
                  onClick={() => toggleMobileGroup('biblioteca')}
                  className="w-full min-h-[44px] flex items-center justify-between px-3 py-2.5 rounded-lg text-left font-semibold text-white hover:bg-white/10 transition-colors"
                  aria-expanded={openMobileGroup === 'biblioteca'}
                >
                  <span>Biblioteca</span>
                  <ChevronDown
                    size={18}
                    className={cn(
                      'transition-transform duration-200',
                      openMobileGroup === 'biblioteca' && 'rotate-180'
                    )}
                  />
                </button>
                {openMobileGroup === 'biblioteca' && (
                  <div className="mt-1 ml-3 pl-3 border-l border-white/25 space-y-1">
                    {BIBLIOTECA_ITEMS.map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        onClick={closeMobile}
                        className="block min-h-[44px] flex items-center px-3 py-2 rounded-md text-sm text-white/90 hover:bg-white/10"
                      >
                        {sub.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Sobre Accordion */}
              <div>
                <button
                  type="button"
                  onClick={() => toggleMobileGroup('sobre')}
                  className="w-full min-h-[44px] flex items-center justify-between px-3 py-2.5 rounded-lg text-left font-semibold text-white hover:bg-white/10 transition-colors"
                  aria-expanded={openMobileGroup === 'sobre'}
                >
                  <span>Sobre</span>
                  <ChevronDown
                    size={18}
                    className={cn(
                      'transition-transform duration-200',
                      openMobileGroup === 'sobre' && 'rotate-180'
                    )}
                  />
                </button>
                {openMobileGroup === 'sobre' && (
                  <div className="mt-1 ml-3 pl-3 border-l border-white/25 space-y-1">
                    {SOBRE_ITEMS.map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        onClick={closeMobile}
                        className="block min-h-[44px] flex items-center px-3 py-2 rounded-md text-sm text-white/90 hover:bg-white/10"
                      >
                        {sub.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Direct links */}
              {[
                { title: 'Acervo', href: '/acervo' },
                { title: 'Calendário', href: '/eventos' },
                { title: 'Galeria', href: '/galerias' },
                { title: 'Contato', href: '/contato' },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMobile}
                  className="flex items-center min-h-[44px] px-3 py-2.5 rounded-lg font-medium text-white hover:bg-white/10 transition-colors"
                >
                  {item.title}
                </Link>
              ))}

              {/* Mobile Footer Row */}
              <div className="flex items-center justify-between pt-3 mt-3 border-t border-white/20 px-2">
                <Link
                  href="/admin/login"
                  onClick={closeMobile}
                  className="inline-flex items-center gap-2 min-h-[44px] px-3 py-2 rounded-lg text-sm font-medium text-white/90 hover:bg-white/10"
                >
                  <User size={18} />
                  Admin
                </Link>
                <div className="flex items-center gap-2">
                  <a
                    href="https://instagram.com/museucasaborges"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-11 w-11 rounded-full flex items-center justify-center hover:bg-white/15 transition-colors"
                    aria-label="Instagram do Museu Casa Borges"
                  >
                    <Instagram size={20} />
                  </a>
                  <a
                    href="https://facebook.com/museucasaborges"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-11 w-11 rounded-full flex items-center justify-center hover:bg-white/15 transition-colors"
                    aria-label="Facebook do Museu Casa Borges"
                  >
                    <Facebook size={20} />
                  </a>
                </div>
              </div>
            </div>
          </nav>
        )}
      </div>

      <GlobalSearch isOpen={isSearchOpen} onClose={closeSearch} />
    </header>
  )
}
