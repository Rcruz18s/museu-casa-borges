import { Metadata } from 'next'

/**
 * AIDEV-NOTE: Layout para a página Sobre
 * Contém a metadata que foi removida do Client Component page.tsx
 * para resolver o erro de build do Next.js
 */
export const metadata: Metadata = {
  title: 'Sobre o Museu | Museu Casa Borges',
  description:
    'Conheça a história, a base legal (Lei Municipal nº 1.533/2018) e a equipe do Museu Casa Borges em Barra do Bugres/MT.',
  keywords: 'museu casa borges, barra do bugres, mato grosso, cultura, preservação, memória, equipe',
}

interface SobreLayoutProps {
  children: React.ReactNode
}

/**
 * Layout da seção Sobre
 * Permite que a página sobre/page.tsx seja um Client Component
 * enquanto mantém a metadata no Server Component
 */
export default function SobreLayout({ children }: SobreLayoutProps) {
  return <>{children}</>
}