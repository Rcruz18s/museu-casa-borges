import { supabase } from '@/lib/supabase'

export type ExposicaoSelectionSlug = 'realizadas' | 'virtuais' | 'tour-virtual'

export interface ExposicaoVirtualPublicItem {
  id: number
  titulo: string
  slug: string
  descricaoCurta: string | null
  imagemCapa: string
  autor: string | null
  ordem: number
}

export interface ExposicaoRealizadaItem {
  id: string
  titulo: string
  slug: string
  categoria: 'Permanente' | 'Temporária' | 'Mostra Realizada'
  periodo: string
  local: string
  descricao: string
  imagem: string
  status: 'Em cartaz' | 'Realizada' | 'Acervo permanente'
  href?: string
}

export interface TourHotspot {
  id: string
  x: number
  y: number
  titulo: string
  detalhe: string
  categoria: string
}

export interface TourVirtualRoom {
  id: string
  ordem: number
  titulo: string
  subtitulo: string
  ambiente: string
  imagem: string
  descricao: string
  curadoria: string
  destaques: string[]
  ctaLabel: string
  ctaHref: string
  hotspots: TourHotspot[]
}

export interface CartazArquivoItem {
  id: string
  titulo: string
  imagem: string
  ano: string
  tema: string
}

const ARCHIVE_CARTAZES: CartazArquivoItem[] = [
  {
    id: 'cartaz-191',
    titulo: 'Povo Balatiponé-Umutina: Presente – Passado – Futuro',
    imagem: '/exposicoes/virtuais/cartaz191.jpg',
    ano: '2021',
    tema: 'Povos Indígenas',
  },
  {
    id: 'cartaz-171',
    titulo: 'Barra do Bugres: Natureza, História e Cultura',
    imagem: '/exposicoes/virtuais/cartaz171.jpg',
    ano: '2021',
    tema: 'Patrimônio Regional',
  },
  {
    id: 'cartaz-22',
    titulo: 'Comunidades Quilombolas: Memórias, Saberes e Fazeres',
    imagem: '/exposicoes/virtuais/foto22.jpg',
    ano: '2021',
    tema: 'Territórios Quilombolas',
  },
  {
    id: 'cartaz-artistas',
    titulo: 'Os Artistas do Museu Casa Borges',
    imagem: '/exposicoes/virtuais/artistas2.jpg',
    ano: '2021',
    tema: 'Artes Visuais',
  },
  {
    id: 'cartaz-mulheres',
    titulo: 'Especial Mulheres de Barra do Bugres',
    imagem: '/exposicoes/virtuais/foto1.png',
    ano: '2022',
    tema: 'Memória Social',
  },
  {
    id: 'cartaz-112',
    titulo: 'O Museu Casa Borges em Cartaz',
    imagem: '/exposicoes/virtuais/cartaz112.jpg',
    ano: '2018–2022',
    tema: 'Mostra Institucional',
  },
  {
    id: 'cartaz-1',
    titulo: 'Ações Culturais e Oficinas da Casa Borges',
    imagem: '/exposicoes/cartazes/cartaz1.jpg',
    ano: '2018',
    tema: 'Educação Patrimonial',
  },
  {
    id: 'cartaz-2',
    titulo: 'Ciclo de Exposições Regionais',
    imagem: '/exposicoes/cartazes/cartaz2.jpg',
    ano: '2019',
    tema: 'Cultura Popular',
  },
  {
    id: 'cartaz-3',
    titulo: 'Encontros de Arte e Saberes Locais',
    imagem: '/exposicoes/cartazes/cartaz3.jpg',
    ano: '2019',
    tema: 'Artesanato & Arte',
  },
  {
    id: 'cartaz-4',
    titulo: 'Mostra Histórica de Barra do Bugres',
    imagem: '/exposicoes/cartazes/cartaz4.jpg',
    ano: '2019',
    tema: 'História Local',
  },
]

const CURATED_REALIZADAS_FALLBACK: ExposicaoRealizadaItem[] = [
  {
    id: 'realizada-permanencias-urbanas',
    titulo: 'Permanências Urbanas',
    slug: 'permanencias-urbanas',
    categoria: 'Mostra Realizada',
    periodo: 'Reinauguração · Junho de 2022',
    local: 'Casa Histórica Museu Casa Borges — Barra do Bugres/MT',
    descricao:
      'Exposição que marcou a reabertura presencial do museu após a requalificação dos espaços, refletindo sobre arquitetura, memória urbana e pertencimento em Barra do Bugres.',
    imagem: '/sobre/museu1.jpg',
    status: 'Realizada',
    href: '/o-museu',
  },
  {
    id: 'realizada-oficinas-2018-2019',
    titulo: 'Ciclo Inaugural: 13 Ações Culturais & Cerâmica',
    slug: 'ciclo-inaugural-2018-2019',
    categoria: 'Mostra Realizada',
    periodo: 'Julho de 2018 – Dezembro de 2019',
    local: 'Espaço Cultural Casa Borges · Parceria UNEMAT / Depto. de Cultura',
    descricao:
      'Série de oficinas de cerâmica, encontros com artesãos, vivências escolares e exposições comunitárias que inauguraram a atuação do museu.',
    imagem: '/sobre/museu.jpg',
    status: 'Realizada',
    href: '/galerias',
  },
  {
    id: 'realizada-poaia-memoria',
    titulo: 'Ciclo da Poaia e Arquitetura da Casa Borges',
    slug: 'ciclo-da-poaia-casa-borges',
    categoria: 'Permanente',
    periodo: 'Acervo de longa duração',
    local: 'Salão Principal da Casa Borges',
    descricao:
      'Narrativa sobre o ciclo econômico da poaia (ipecacuanha), o patrimônio edificado de Herculano Borges e o cotidiano das famílias barrabugrenses.',
    imagem: '/sobre/casaherculano.jpg',
    status: 'Acervo permanente',
    href: '/acervo',
  },
  {
    id: 'realizada-oficina-tinta',
    titulo: 'Oficina de Tinta de Terra e Saberes Artísticos',
    slug: 'oficina-tinta-de-terra',
    categoria: 'Mostra Realizada',
    periodo: 'Ações Educativas',
    local: 'Pátio e Ateliê do Museu Casa Borges',
    descricao:
      'Experimentações com pigmentos naturais do solo mato-grossense envolvendo estudantes da rede pública, professores e artistas convidados.',
    imagem: '/INDEX/oficinatinta/foto1.jpeg',
    status: 'Realizada',
    href: '/educativo',
  },
]

const VIRTUAL_FALLBACK: ExposicaoVirtualPublicItem[] = [
  {
    id: 1,
    titulo: 'O Museu Casa Borges em cartaz',
    slug: 'cartazes',
    descricaoCurta: 'Cartazes das exposições realizadas pelo Museu Casa Borges.',
    imagemCapa: '/exposicoes/virtuais/cartaz112.jpg',
    autor: 'Curadoria Museu Casa Borges',
    ordem: 1,
  },
  {
    id: 2,
    titulo: 'Os Artistas do Museu Casa Borges',
    slug: 'artistas',
    descricaoCurta: 'Galeria de artistas que expuseram suas obras no Museu Casa Borges.',
    imagemCapa: '/exposicoes/virtuais/artistas2.jpg',
    autor: 'Curadoria Museu Casa Borges',
    ordem: 2,
  },
  {
    id: 3,
    titulo: 'Povo Balatiponé-Umutina: Presente – Passado – Futuro',
    slug: 'balatipone-umutina',
    descricaoCurta: 'Exposição sobre a história e cultura do povo indígena Balatiponé-Umutina.',
    imagemCapa: '/exposicoes/virtuais/cartaz191.jpg',
    autor: 'Alessandra Ribeiro de Carvalho',
    ordem: 3,
  },
  {
    id: 4,
    titulo: 'Barra do Bugres: Natureza, História e Cultura',
    slug: 'barra-do-bugres',
    descricaoCurta: 'Exposição que retrata a diversidade natural e cultural de Barra do Bugres.',
    imagemCapa: '/exposicoes/virtuais/cartaz171.jpg',
    autor: 'Alessandra Ribeiro de Carvalho',
    ordem: 4,
  },
  {
    id: 5,
    titulo: 'Comunidades Quilombolas de Barra do Bugres: Memórias, Saberes e Fazeres',
    slug: 'quilombos',
    descricaoCurta: 'Memórias, saberes e fazeres das comunidades quilombolas de Barra do Bugres.',
    imagemCapa: '/exposicoes/virtuais/foto22.jpg',
    autor: 'Alessandra Ribeiro de Carvalho',
    ordem: 5,
  },
  {
    id: 6,
    titulo: 'Especial Mulheres',
    slug: 'mulheres',
    descricaoCurta: 'Homenagem às mulheres que contribuíram para a história e cultura local.',
    imagemCapa: '/exposicoes/virtuais/foto1.png',
    autor: 'Curadoria Museu Casa Borges',
    ordem: 6,
  },
]

const TOUR_VIRTUAL_ROOMS: TourVirtualRoom[] = [
  {
    id: 'fachada-historica',
    ordem: 1,
    titulo: 'Fachada Histórica da Casa Borges',
    subtitulo: 'Ponto de Partida · Rua Voluntários da Pátria, nº 80',
    ambiente: 'Área Externa & Entrada Principal',
    imagem: '/sobre/casaherculano.jpg',
    descricao:
      'Construção histórica preservada no bairro São Sebastião, em Barra do Bugres/MT. Sua silhueta de quatro janelas e porta central dá forma à identidade visual oficial do Museu Casa Borges.',
    curadoria:
      'Instituído pela Lei Municipal nº 1.533/2018 em parceria entre a UNEMAT e o Departamento de Cultura, o edifício salvaguarda a memória poaieira e comunitária do município.',
    destaques: [
      'Arquitetura histórica do ciclo da poaia em Barra do Bugres',
      'Referência direta da marca institucional do museu',
      'Ponto de acolhimento para escolas e visitantes',
    ],
    ctaLabel: 'Conhecer história do museu',
    ctaHref: '/o-museu',
    hotspots: [
      {
        id: 'fachada-porta',
        x: 50,
        y: 56,
        titulo: 'Portal Central',
        detalhe: 'Entrada principal restaurada na requalificação inaugurada em junho de 2022.',
        categoria: 'Arquitetura',
      },
      {
        id: 'fachada-janelas',
        x: 24,
        y: 48,
        titulo: 'Esquadrias Originais',
        detalhe: 'Quatro vãos simétricos que compõem o desenho da logomarca oficial da Casa Borges.',
        categoria: 'Patrimônio',
      },
    ],
  },
  {
    id: 'sala-permanencias',
    ordem: 2,
    titulo: 'Sala Principal — Memória e Permanências Urbanas',
    subtitulo: 'Sala 01 · Acervo Histórico e Documental',
    ambiente: 'Salão Central',
    imagem: '/sobre/museu1.jpg',
    descricao:
      'Espaço dedicado às exposições inaugurais e à trajetória do casarão como centro de referência histórica. Aqui o visitante encontra registros fotográficos, documentos e relatos da formação de Barra do Bugres.',
    curadoria:
      'Foi neste ambiente que o museu celebrou sua reinauguração em 15 de junho de 2022 com a mostra "Permanências Urbanas".',
    destaques: [
      'Linha do tempo da ocupação de Barra do Bugres',
      'Documentos históricos e registros do ciclo da poaia',
      'Painéis expositivos permanentes e mediação educativa',
    ],
    ctaLabel: 'Explorar Acervo Digital',
    ctaHref: '/acervo',
    hotspots: [
      {
        id: 'sala-paineis',
        x: 38,
        y: 44,
        titulo: 'Painéis de Memória Urbana',
        detalhe: 'Fotografias comparativas retratando transformações arquitetônicas da cidade.',
        categoria: 'Exposição',
      },
      {
        id: 'sala-vitrines',
        x: 68,
        y: 62,
        titulo: 'Objetos do Cotidiano',
        detalhe: 'Peças doadas por famílias locais que preservam práticas e ofícios regionais.',
        categoria: 'Acervo',
      },
    ],
  },
  {
    id: 'sala-balatipone',
    ordem: 3,
    titulo: 'Espaço Balatiponé-Umutina',
    subtitulo: 'Sala 02 · Povos Originários e Rios de Mato Grosso',
    ambiente: 'Ala Etnográfica',
    imagem: '/exposicoes/balatipone-umutina/foto3.jpg',
    descricao:
      'Recorte curatorial voltado à história, língua e resistência do povo Balatiponé-Umutina na confluência dos rios Bugres, Sepotuba e Paraguai.',
    curadoria:
      'Desenvolvida em diálogo com pesquisas acadêmicas e lideranças indígenas, valorizando a memória ancestral e a educação escolar indígena.',
    destaques: [
      'Cartografia da Terra Indígena Umutina (28.120 ha)',
      'Narrativas dos anciões e registros fotográficos históricos',
      'Grafismos, artesanato e língua do tronco Macro-Jê (Bororo)',
    ],
    ctaLabel: 'Ver Exposição Virtual',
    ctaHref: '/exposicoes/virtuais/balatipone-umutina',
    hotspots: [
      {
        id: 'umutina-rios',
        x: 45,
        y: 52,
        titulo: 'Confluência dos Rios',
        detalhe: 'Encontro do rio Bugres com o rio Paraguai — eixo vital da história territorial.',
        categoria: 'Território',
      },
    ],
  },
  {
    id: 'sala-quilombos',
    ordem: 4,
    titulo: 'Sala Quilombos — Memórias, Saberes e Fazeres',
    subtitulo: 'Sala 03 · Comunidades Quilombolas de Barra do Bugres',
    ambiente: 'Ala das Tradições',
    imagem: '/exposicoes/quilombos/foto22.jpg',
    descricao:
      'Homenagem à resistência, às festas de santos, à etnomatemática e aos saberes tradicionais das comunidades quilombolas da região, como o Território Vão Grande.',
    curadoria:
      'Integra fotografia documental e estudos científicos disponíveis na Biblioteca Digital do museu (teses, dissertações e artigos).',
    destaques: [
      'Festividades religiosas e expressões culturais quilombolas',
      'Saberes medicinais e técnicas artesanais tradicionais',
      'Integração direta com teses e pesquisas da Biblioteca Digital',
    ],
    ctaLabel: 'Abrir Exposição & Pesquisas',
    ctaHref: '/exposicoes/virtuais/quilombos',
    hotspots: [
      {
        id: 'quilombo-saberes',
        x: 56,
        y: 48,
        titulo: 'Saberes do Vão Grande',
        detalhe: 'Práticas comunitárias documentadas em dissertações disponíveis na biblioteca.',
        categoria: 'Cultura Viva',
      },
    ],
  },
  {
    id: 'galeria-artistas',
    ordem: 5,
    titulo: 'Galeria dos Artistas Regionais',
    subtitulo: 'Sala 04 · Artes Visuais Mato-Grossenses',
    ambiente: 'Galeria de Exposições',
    imagem: '/exposicoes/artistas/artistas2.jpg',
    descricao:
      'Espaço dedicado à produção visual de artistas que ajudaram a construir a cena cultural do Museu Casa Borges — pinturas, esculturas, xilogravuras e cerâmica.',
    curadoria:
      'Reúne obras de Luis Carlos Moura, Francisco de Assis, Claudyo Casares, Carlos Valeriano, Luis Borges, Maninho, Judite Guimarães e João Vicente.',
    destaques: [
      '8 artistas regionais com galerias individuais catalogadas',
      'Diálogo entre paisagem mato-grossense e arte contemporânea',
      'Circulação contínua com escolas e visitantes',
    ],
    ctaLabel: 'Conhecer os Artistas',
    ctaHref: '/exposicoes/virtuais/artistas',
    hotspots: [
      {
        id: 'artistas-obras',
        x: 42,
        y: 42,
        titulo: 'Mostra Coletiva',
        detalhe: 'Obras expostas desde 2021 na curadoria digital e presencial do museu.',
        categoria: 'Artes Visuais',
      },
    ],
  },
  {
    id: 'atelie-oficinas',
    ordem: 6,
    titulo: 'Pátio e Ateliê de Ações Educativas',
    subtitulo: 'Sala 05 · Oficinas de Cerâmica, Tinta de Terra e Mediação',
    ambiente: 'Espaço Educativo',
    imagem: '/sobre/museu.jpg',
    descricao:
      'Área viva do museu dedicada a oficinas práticas com estudantes, professores, artistas e artesãos de Barra do Bugres.',
    curadoria:
      'Desde julho de 2018, as oficinas de cerâmica e tinta de terra transformam o museu em laboratório ativo de educação patrimonial.',
    destaques: [
      'Oficina de cerâmica ministrada por mestres locais',
      'Atendimento agendado para escolas municipais e estaduais',
      'Extensão universitária em parceria com a UNEMAT',
    ],
    ctaLabel: 'Agendar Visita Escolar',
    ctaHref: '/contato',
    hotspots: [
      {
        id: 'atelie-ceramica',
        x: 52,
        y: 60,
        titulo: 'Bancada de Cerâmica',
        detalhe: 'Espaço de experimentação artística e transmissão de saberes manuais.',
        categoria: 'Educativo',
      },
    ],
  },
]

function formatYearSpan(start: string | null, end: string | null): string {
  const fmt = (iso: string | null) => {
    if (!iso) return null
    const d = new Date(`${iso.slice(0, 10)}T12:00:00`)
    if (Number.isNaN(d.getTime())) return iso
    return d.toLocaleDateString('pt-BR', { month: 'short', year: 'numeric' })
  }
  const s = fmt(start)
  const e = fmt(end)
  if (s && e) return `${s} — ${e}`
  if (s) return `Desde ${s}`
  if (e) return `Até ${e}`
  return 'Mostra realizada no Museu Casa Borges'
}

export async function getPublicExposicoesVirtuais(): Promise<ExposicaoVirtualPublicItem[]> {
  try {
    const { data, error } = await supabase
      .from('exposicoes_virtuais')
      .select('id, titulo, slug, descricao_curta, imagem_capa, autor, ordem')
      .eq('publicado', true)
      .order('ordem')
      .order('titulo')

    if (error || !data || data.length === 0) {
      return VIRTUAL_FALLBACK
    }

    return data.map((row, index) => ({
      id: row.id,
      titulo: row.titulo,
      slug: row.slug,
      descricaoCurta: row.descricao_curta,
      imagemCapa: row.imagem_capa || '/exposicoes/virtuais/cartaz112.jpg',
      autor: row.autor,
      ordem: row.ordem ?? index + 1,
    }))
  } catch {
    return VIRTUAL_FALLBACK
  }
}

export async function getPublicExposicoesRealizadas(): Promise<ExposicaoRealizadaItem[]> {
  try {
    const [permRes, tempRes] = await Promise.all([
      supabase
        .from('exposicoes_permanentes')
        .select('id, titulo, slug, descricao, imagem_capa, ordem')
        .eq('publicado', true)
        .order('ordem')
        .order('titulo'),
      supabase
        .from('exposicoes_temporarias')
        .select('id, titulo, slug, descricao, imagem_capa, data_inicio, data_fim, ordem')
        .eq('publicado', true)
        .order('ordem')
        .order('titulo'),
    ])

    const dbItems: ExposicaoRealizadaItem[] = []

    if (!tempRes.error && tempRes.data) {
      for (const row of tempRes.data) {
        const isCurrent = row.data_fim ? new Date(row.data_fim) >= new Date() : false
        dbItems.push({
          id: `temp-${row.id}`,
          titulo: row.titulo,
          slug: row.slug,
          categoria: 'Temporária',
          periodo: formatYearSpan(row.data_inicio, row.data_fim),
          local: 'Museu Casa Borges — Barra do Bugres/MT',
          descricao:
            row.descricao ||
            'Exposição temporária integrante do calendário cultural do Museu Casa Borges.',
          imagem: row.imagem_capa || '/exposicoes/cartazes/cartaz1.jpg',
          status: isCurrent ? 'Em cartaz' : 'Realizada',
        })
      }
    }

    if (!permRes.error && permRes.data) {
      for (const row of permRes.data) {
        dbItems.push({
          id: `perm-${row.id}`,
          titulo: row.titulo,
          slug: row.slug,
          categoria: 'Permanente',
          periodo: 'Acervo de longa duração',
          local: 'Museu Casa Borges — Barra do Bugres/MT',
          descricao:
            row.descricao ||
            'Mostra permanente dedicada à preservação da história e cultura de Barra do Bugres.',
          imagem: row.imagem_capa || '/sobre/museu1.jpg',
          status: 'Acervo permanente',
        })
      }
    }

    return dbItems.length > 0 ? [...dbItems, ...CURATED_REALIZADAS_FALLBACK] : CURATED_REALIZADAS_FALLBACK
  } catch {
    return CURATED_REALIZADAS_FALLBACK
  }
}

export function getArchiveCartazes(): CartazArquivoItem[] {
  return ARCHIVE_CARTAZES
}

export function getTourVirtualRooms(): TourVirtualRoom[] {
  return TOUR_VIRTUAL_ROOMS
}
