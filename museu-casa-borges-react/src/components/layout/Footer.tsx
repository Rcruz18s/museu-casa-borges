'use client'

import React from 'react'
import Link from 'next/link'
import { MapPin, Phone, Mail, Clock, Instagram, Facebook } from 'lucide-react'
import { MuseumLogo } from '@/components/brand/MuseumLogo'

interface FooterItem {
  icon?: React.ReactNode
  text: string
  subtext?: string
  href?: string
}

interface FooterSection {
  title: string
  items: FooterItem[]
}

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const footerSections: FooterSection[] = [
    {
      title: 'Contato',
      items: [
        {
          icon: <MapPin size={16} />,
          text: 'Rua Voluntários da Pátria, nº 80',
          subtext: 'São Sebastião · Barra do Bugres/MT',
        },
        {
          icon: <Phone size={16} />,
          text: '(65) 3123-4567',
          href: 'tel:+556531234567',
        },
        {
          icon: <Mail size={16} />,
          text: 'museucasaborges@unemat.br',
          href: 'mailto:museucasaborges@unemat.br',
        },
      ],
    },
    {
      title: 'Horários',
      items: [
        {
          icon: <Clock size={16} />,
          text: 'Terça a Sexta',
          subtext: '9h às 17h',
        },
        {
          icon: <Clock size={16} />,
          text: 'Sábados, Domingos e Feriados',
          subtext: 'Fechado (visitas especiais mediante agendamento)',
        },
      ],
    },
    {
      title: 'Navegação',
      items: [
        { text: 'O Museu', href: '/o-museu' },
        { text: 'Exposições realizadas', href: '/exposicoes/realizadas' },
        { text: 'Exposições virtuais', href: '/exposicoes/virtuais' },
        { text: 'Tour virtual', href: '/exposicoes/tour-virtual' },
        { text: 'Biblioteca Digital', href: '/biblioteca' },
        { text: 'Acervo & Galerias', href: '/acervo' },
      ],
    },
  ]

  return (
    <footer id="footer" className="bg-[var(--museu-black)] text-white border-t border-white/10">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Logo SVG Oficial e Redes Sociais */}
          <div className="lg:col-span-1 space-y-5">
            <Link href="/" className="inline-block" aria-label="Museu Casa Borges - Início">
              <MuseumLogo variant="on-dark" layout="lockup" markClassName="h-10" />
            </Link>

            <p className="text-sm text-gray-400 leading-relaxed max-w-xs">
              Preservando a memória histórica, cultural e patrimonial de Barra do Bugres e de Mato Grosso.
            </p>

            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://instagram.com/museucasaborges"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-[var(--museu-red)] rounded-full flex items-center justify-center hover:bg-red-700 transition-colors"
                aria-label="Instagram do Museu Casa Borges"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://facebook.com/museucasaborges"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-[var(--museu-red)] rounded-full flex items-center justify-center hover:bg-red-700 transition-colors"
                aria-label="Facebook do Museu Casa Borges"
              >
                <Facebook size={18} />
              </a>
            </div>
          </div>

          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="font-semibold text-base tracking-wide uppercase mb-4 text-[var(--museu-red)]">
                {section.title}
              </h3>
              <ul className="space-y-3">
                {section.items.map((item) => (
                  <li key={item.text}>
                    {item.href ? (
                      <Link
                        href={item.href}
                        className="flex items-start gap-2.5 text-gray-300 hover:text-white transition-colors group"
                      >
                        {item.icon && (
                          <span className="mt-0.5 text-[var(--museu-red)] shrink-0">
                            {item.icon}
                          </span>
                        )}
                        <div>
                          <span className="text-sm">{item.text}</span>
                          {item.subtext && (
                            <div className="text-xs text-gray-400 mt-0.5">{item.subtext}</div>
                          )}
                        </div>
                      </Link>
                    ) : (
                      <div className="flex items-start gap-2.5 text-gray-300">
                        {item.icon && (
                          <span className="mt-0.5 text-[var(--museu-red)] shrink-0">
                            {item.icon}
                          </span>
                        )}
                        <div>
                          <span className="text-sm">{item.text}</span>
                          {item.subtext && (
                            <div className="text-xs text-gray-400 mt-0.5">{item.subtext}</div>
                          )}
                        </div>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/15 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-gray-400">
          <div>
            © {currentYear} Museu Casa Borges · UNEMAT &amp; Prefeitura Municipal de Barra do Bugres.
          </div>
          <div className="flex items-center gap-6">
            <Link href="/o-museu" className="hover:text-white transition-colors">
              Lei Municipal nº 1.533/2018
            </Link>
            <Link href="/contato" className="hover:text-white transition-colors">
              Fale Conosco
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
