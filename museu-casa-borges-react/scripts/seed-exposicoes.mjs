/**
 * Seed: migra o conteúdo hardcoded de exposições virtuais e artistas para o Supabase.
 * Executar com: node --env-file=.env ./scripts/seed-exposicoes.mjs
 */

import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!supabaseUrl || !supabaseKey) {
  console.error('Defina NEXT_PUBLIC_SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY no .env')
  process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseKey)

// --- EXPOSIÇÕES VIRTUAIS ---

const EXPOSICOES = [
  {
    titulo: 'O Museu Casa Borges em cartaz',
    slug: 'cartazes',
    descricao_curta: 'Cartazes das exposições realizadas pelo Museu Casa Borges.',
    imagem_capa: '/exposicoes/virtuais/cartaz112.jpg',
    publicado: true,
    ordem: 1,
    secoes: [
      { tipo: 'image', dados: { src: '/exposicoes/virtuais/cartaz112.jpg', alt: 'O Museu Casa Borges em cartaz', caption: 'Cartaz da exposição' } },
      { tipo: 'text', dados: { content: 'Exposição digital que reúne os cartazes das mostras realizadas pelo Museu Casa Borges ao longo dos anos, documentando a trajetória cultural da instituição.' } },
    ]
  },
  {
    titulo: 'Os Artistas do Museu Casa Borges',
    slug: 'artistas',
    descricao_curta: 'Galeria de artistas que expuseram suas obras no Museu Casa Borges.',
    imagem_capa: '/exposicoes/virtuais/artistas2.jpg',
    publicado: true,
    ordem: 2,
    secoes: [
      { tipo: 'subtitle', dados: { content: 'Galeria de artistas' } },
      {
        tipo: 'image_grid', dados: {
          items: [
            { src: '/exposicoes/artistas/Luis.jpeg', alt: 'Luis Carlos Moura', caption: 'Luis Carlos Moura Publicado em 20 de Dezembro, 2021', href: '/exposicoes/virtuais/artistas/luis' },
            { src: '/exposicoes/artistas/Francisco.jpg', alt: 'Francisco de Assis', caption: 'Francisco de Assis Publicado em 25 de Novembro, 2021', href: '/exposicoes/virtuais/artistas/francisco' },
            { src: '/exposicoes/artistas/Claudyo.jpg', alt: 'Claudyo Casares', caption: 'Claudyo Casares Publicado em 05 de Novembro, 2021', href: '/exposicoes/virtuais/artistas/claudyo' },
            { src: '/exposicoes/artistas/Carlos.jpg', alt: 'Carlos Valeriano', caption: 'Carlos Valeriano Publicado em 27 de Outubro, 2021', href: '/exposicoes/virtuais/artistas/carlos' },
            { src: '/exposicoes/artistas/LuisB.jpg', alt: 'Luis Borges', caption: 'Luis Borges Publicado em 06 de Outubro, 2021', href: '/exposicoes/virtuais/artistas/luisb' },
            { src: '/exposicoes/artistas/Maninho.jpg', alt: 'Maninho', caption: 'Maninho Publicado em 29 de Setembro, 2021', href: '/exposicoes/virtuais/artistas/maninho' },
            { src: '/exposicoes/artistas/Judite.jpg', alt: 'Judite Guimarães', caption: 'Judite Guimarães Publicado em 22 de Setembro, 2021', href: '/exposicoes/virtuais/artistas/judite' },
            { src: '/exposicoes/artistas/Joao.jpeg', alt: 'João Vicente', caption: 'João Vicente Publicado em 15 de Setembro, 2021', href: '/exposicoes/virtuais/artistas/joao' },
          ]
        }
      },
    ]
  },
  {
    titulo: 'POVO BALATIPONÉ-UMUTINA: PRESENTE – PASSADO – FUTURO.',
    slug: 'balatipone-umutina',
    descricao_curta: 'Exposição sobre a história e cultura do povo indígena Balatiponé-Umutina.',
    imagem_capa: '/exposicoes/virtuais/cartaz191.jpg',
    publicado: true,
    ordem: 3,
    autor: 'Alessandra Ribeiro de Carvalho',
    secoes: [
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/entrada.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"subtitle","dados":{"content":"I – HISTÓRIA DE CONTATO DO POVO INDÍGENA BALATIPONÉ-UMUTINA"}},
      {"tipo":"text","dados":{"content":"No passado o povo indígena Balatiponé-Umutina fazia parte da etnia Bororo e que, em determinado momento histórico afastou-se do grupo principal e subiu principalmente o curso do rio Paraguai. Por isso, seu tronco linguístico é Macro-jê, da Família Bororo."}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/01-alessandra.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"text","dados":{"content":"\"Índio Bororo\", por Hercules Florence, pintor francês, durante a Expedição Langsdorff à Amazônia (1825 – 1829)."}},
      {"tipo":"text","dados":{"content":"Fonte:.wikipédia Enciclopédia Livre Disponível em: https://pt.wikipedia.org/wiki/Bororos"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/rio-sepotuba.jpg","alt":"Foto: Vista Google Maps da Terra Umutina e a área do Rio Sepotuba – Cerca de 160km a pé.","caption":"Foto: Vista Google Maps da Terra Umutina e a área do Rio Sepotuba – Cerca de 160km a pé."}},
      {"tipo":"text","dados":{"content":"Conforme o relato dos anciões, as aldeias possuíam cerca de mil indígenas e localizavam na foz do rio Sepotuba, onde possuíam extensos roçados."}},
      {"tipo":"text","dados":{"content":"Os ciclos econômicos vividos pela cidade de Barra do Bugres e região, foram determinantes para a desestruturação econômica, social e cultural do povo, e redução da população drasticamente."}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/rio-bugres-e-rio-paraguai-1.jpg","alt":"Encontro do rio Bugres com rio Paraguai, aonde do lado direito da parte de cima é região que localiza a TI Balotiponé-Umutina. Foto Nilson Guedes","caption":"Encontro do rio Bugres com rio Paraguai, aonde do lado direito da parte de cima é região que localiza a TI Balotiponé-Umutina. Foto Nilson Guedes"}},
      {"tipo":"text","dados":{"content":"Foram constantes os conflitos com os caçadores, poaieiros, madeireiros e garimpeiros que adentravam as matas e rios invadindo o território habitado pelos Balatiponé-Umutina."}},
      {"tipo":"text","dados":{"content":"Marcio Monzilar Corezomaé – Professor/Mestre da Escola Estadual Julá Paré, 2019."}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/poaeiro.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"text","dados":{"content":"O ciclo econômico da poaia na região do Território Indígena foi conflito econômico, cultural, social e ambiental complexo. Porque se por um lado desenvolvia de forma econômica o município, por outro lado dizimava o povo originário Balotiponé."}},
      {"tipo":"text","dados":{"content":"*Alessandra Ribeiro de Carvalho"}},
      {"tipo":"text","dados":{"content":"Foto Monumento em Barra do Bugres em homenagem aos poiaeiros. (2020)"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/crnv0419__0393-1-rmf.jpg","alt":"Foto José Louro restaurada por Mario Frielander","caption":"Foto José Louro restaurada por Mario Frielander"}},
      {"tipo":"text","dados":{"content":"Os Umutina"}},
      {"tipo":"text","dados":{"content":"Fonte: Museu do Índio, RJ (Funai). Os Umutina. Documentário de Harald Schultz. Disponível em: https://www.youtube.com/watch?v=_cdRnfy2660 acessado em 20 de set. 2019."}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/200px-marechal_rondon-disponivel-em-wikipedia-marechal-rondon-em-1930.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"text","dados":{"content":"As instalações dos ramais telégrafos em 1911 na região, ligando a capital, o interior e outros estados, foram comandados pelo Marechal Cândido Mariano da Silva Rondon. Como os Balatiponé-Umutina tornaram-se um empecilho para a realização das obras, Rondon e sua equipe elaboraram planos para a sua “pacificação”."}},
      {"tipo":"text","dados":{"content":"Foto: Marechal Cândido Rondon – Fonte: Wikipédia"}},
      {"tipo":"text","dados":{"content":"O processo de pacificação deu-se em etapas, primeiro atraindo os grupos Umutina com brindes (machado, facão, enxada) e mais tarde fixando os mesmos em aldeias."}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/jm-timbo-2016-19.jpg","alt":"O ritual de boas-vindas Umutina sempre foi usando o arco e a flecha e hoje a aldeia tem os melhores arqueiros indígenas do Brasil. Foto *Comunidade Indígena Umutina*","caption":"O ritual de boas-vindas Umutina sempre foi usando o arco e a flecha e hoje a aldeia tem os melhores arqueiros indígenas do Brasil. Foto *Comunidade Indígena Umutina*"}},
      {"tipo":"text","dados":{"content":"Após a pacificação, os Balatiponé-Umutina viveram o momento mais triste de sua história. Pois, o contato permanente com os funcionários do Serviço de Proteção ao Índios (SPI), órgão indigenista da época, resultou na transmissão de doenças, principalmente, sarampo e pneumonia que resultou ainda mais na diminuição populacional e consequentemente ao enfraquecimento da língua, dos costumes tradicionais, enfim, da maneira de ser e viver."}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/dsc04550.jpg","alt":"Penas, dentes dos animais de caça, pinturas corporais sempre fizeram parte da cultura Balalitpné. Foto José Louro restaurada por Mario Friedlander","caption":"Penas, dentes dos animais de caça, pinturas corporais sempre fizeram parte da cultura Balalitpné. Foto José Louro restaurada por Mario Friedlander"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/povo-antigo-umutina-foto-restaurada-por-mario-fridlander-crnv0540_540-1rmf.jpg","alt":"A mulher Umutina usava cabelos curtos, saias confeccionadas com algodão e adornos de plumagem . Foto José Louro restaurada por Mário Friedlander","caption":"A mulher Umutina usava cabelos curtos, saias confeccionadas com algodão e adornos de plumagem . Foto José Louro restaurada por Mário Friedlander"}},
      {"tipo":"text","dados":{"content":"Desse período sobraram apenas quinze bravos guerreiros e guerreiras que não sucumbiram as atrocidades do contato e permaneceram na mata em sua aldeia, cultivando todos os conhecimentos tradicionais. Esta localidade é denominada de Massepô e atualmente foi reconstruída novamente. Nessa aldeia foram coletados grande parte dos elementos da língua e da cultura Balatiponé-Umutina, servindo de referência para as presentes e futuras gerações."}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/umutina-2013-foto-mario-friedlander-f.jpg","alt":"Os trajes usados tanto em rituais, como em apresentações culturais representam uma cultura integrada à natureza. Foto Mário Friedlander","caption":"Os trajes usados tanto em rituais, como em apresentações culturais representam uma cultura integrada à natureza. Foto Mário Friedlander"}},
      {"tipo":"text","dados":{"content":"Confira aqui o clipe da música HISTÓRIA DO POVO UMUTINA, dirigido por Kamikia Kisedje (AIK Produções) e Marcos Wesley (Som das Aldeias) – CANTOR ADEMILSON"}},
      {"tipo":"text","dados":{"content":"*Texto: Marcio Monzilar Corezomaé – Professor/Mestre da Escola Estadual Julá Paré, 2019."}},
      {"tipo":"subtitle","dados":{"content":"II CULTURA MATERIAL E IMATERIAL BALATIPONÉ-UMUTINA"}},
      {"tipo":"text","dados":{"content":"A Cultura material e imaterial do povo Balatiponé-Umutina está ligada diretamente ao seu modo de pensar e conceber a vida, o mundo e o universo. Desta cosmovisão particular, nascem as narrativas míticas que contam sobre a origem do povo, bem como o nascimento de outras etnias e do não índio."}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/vivi-01.jpg","alt":"Apresentação cultural Umutina na Caminhada da Natureza. Foto Alessandra Ribeiro de Carvalho","caption":"Apresentação cultural Umutina na Caminhada da Natureza. Foto Alessandra Ribeiro de Carvalho"}},
      {"tipo":"text","dados":{"content":"Os adornos masculinos caracterizam-se pelo uso das plumagens representados pelo xúare (bracelete), bolo (diadema), hákikano (cocar), mitotanobo (brincos). Os jukuitáokopó (colar de dente de onça), botorikaréokopó (colares de dente de queixada), joywaokopó (colar de dente de cateto)."}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/vivi-02.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/vivi-03.jpg","alt":"Guerreiros Umutina. Foto Alessandra Carvalho (2013) e Atividades nas Escolas. Foto Leocílio Boroponepá Filho","caption":"Guerreiros Umutina. Foto Alessandra Carvalho (2013) e Atividades nas Escolas. Foto Leocílio Boroponepá Filho"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/jm-jogos-2017-4-1.jpg","alt":"Jovem guerreiro. Foto João Mário Arruda Adrião","caption":"Jovem guerreiro. Foto João Mário Arruda Adrião"}},
      {"tipo":"text","dados":{"content":"Tem-se ainda o boiká (arco) e ixó (flecha). O couro de onça usado nas costas durante os rituais representam a força e o respeito, bem como homenageiam espíritos da mata."}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/vivi-07-1.jpg","alt":"Gestos das danças tradicionais dos jovens guerreiros. Foto Alesssandra Carvalho – 2013","caption":"Gestos das danças tradicionais dos jovens guerreiros. Foto Alesssandra Carvalho – 2013"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/vivi-04.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/vivi-05.jpg","alt":"Guerreiros Umutinas enfrente ao antigo escritório SPI: Foto Mário Friedlander e Formação Escola Indígena. Foto Alessandra Carvalho (2019)","caption":"Guerreiros Umutinas enfrente ao antigo escritório SPI: Foto Mário Friedlander e Formação Escola Indígena. Foto Alessandra Carvalho (2019)"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/vivi-06.jpg","alt":"Trajes para rituais e apresentações culturais. Foto João Mário Arruda Adrião","caption":"Trajes para rituais e apresentações culturais. Foto João Mário Arruda Adrião"}},
      {"tipo":"text","dados":{"content":"As vestimentas femininas também são representadas por adornos de plumagens como os volumosos brincos feitos de penas de gaviões, arara, mutum, jacu."}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/img_0179.jpg","alt":"Apresentação cultural Caminhada da Natureza. Foto Alessandra Carvalho (2013)","caption":"Apresentação cultural Caminhada da Natureza. Foto Alessandra Carvalho (2013)"}},
      {"tipo":"text","dados":{"content":"A (ametá) saia tubular feito de fibras de tucum ou algodão, o bracelete de penugem, os colares que podem ser feitos de pequenos dentes de animais ou sementes de variadas cores."}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/vivi-08.png","alt":"As tradições das vestimentas são orgulho do povo Umutina. Foto Leocílio Boroponepá Filho","caption":"As tradições das vestimentas são orgulho do povo Umutina. Foto Leocílio Boroponepá Filho"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/vivi-09.jpg","alt":"Alunas em apresentações culturais. Foto Foto Leocílio Boroponepá Filho","caption":"Alunas em apresentações culturais. Foto Foto Leocílio Boroponepá Filho"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/img_20200129_114748751.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/img_20200129_120610197.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/whatsapp-image-2020-09-09-at-12.37.42-1.jpeg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/whatsapp-image-2020-09-09-at-12.37.47-2.jpeg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/img_20200129_120953960.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/18.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/19.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/20.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/21.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/img_20200129_120309281-2.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/suvs4064.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/grata.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/img_20200129_115440836.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"text","dados":{"content":"A pintura corporal masculina e feminina pode ser obtida da tinta de jenipapo, urucum ou ainda argila branca. As masculinas simbolizam o tamanduá-bandeira e peixes como a cachara e o pintado."}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/jm-jogos-2017-6-1.jpg","alt":"Cada pintura corporal tem significado próprio. Foto João Mário Adrião","caption":"Cada pintura corporal tem significado próprio. Foto João Mário Adrião"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/fb_img_1593196080311-1.jpg","alt":"Pintura remetem aos animais e peixes da Terra Umutina. Foto Leocílio Boroponepá Filho","caption":"Pintura remetem aos animais e peixes da Terra Umutina. Foto Leocílio Boroponepá Filho"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/jm-jogos-2017-2.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/jm-caminhada-2013-7.jpg","alt":"A pintura corporal é usada tanto em rituais, apresentações como na caça e outras atividades tradicionais. Fotos João Mário Arruda Adrião","caption":"A pintura corporal é usada tanto em rituais, apresentações como na caça e outras atividades tradicionais. Fotos João Mário Arruda Adrião"}},
      {"tipo":"text","dados":{"content":"Elas têm como objetivo ressaltar os músculos do dançarino. As pinturas corporais femininas simbolizam as formas de couro de cobras e também o peixe cachara."}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/fotos-umutina-alessandra-carvalho-2.jpg","alt":"Ritual Umutina em apresentação cultural. Foto Alessandra Carvalho(2011)","caption":"Ritual Umutina em apresentação cultural. Foto Alessandra Carvalho(2011)"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/vivi-11.jpg","alt":"A pintura corporal masculina destaca sua musculatura. Foto Edivando Zakimayer","caption":"A pintura corporal masculina destaca sua musculatura. Foto Edivando Zakimayer"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/fotos-umutina-alessandra-carvalho-6.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/img_0272.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/img_0271.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/img_0275.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/fotos-alessandra-carvalho-freestyle-script-3.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"text","dados":{"content":"Os instrumentos musicais são os chocalhos de pé e de mão, flautas de taboca, buriti, de chifre de boi. Os objetos artísticos, ainda são representados por cestarias feitos de diversas matérias-primas como tabocas, palhas de babaçu, talas de buriti, cipós."}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/vivi-12.jpg","alt":"Chocalhos.","caption":"Chocalhos."}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/vivi-13.jpg","alt":"Tecer as palhas é uma arte milenar.","caption":"Tecer as palhas é uma arte milenar."}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/cestaria-2.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/cocar.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/img_2411.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/cestaria-1.jpg","alt":"O artesanato indígena Umutina retrata também sua identidade. Fotos Alessandra Carvalho","caption":"O artesanato indígena Umutina retrata também sua identidade. Fotos Alessandra Carvalho"}},
      {"tipo":"text","dados":{"content":"*Texto: Marcio Monzilar Corezomaé – Professor/Mestre da Escola Estadual Julá Paré, 2019."}},
      {"tipo":"subtitle","dados":{"content":"III – A PRESENÇA DA EDUCAÇÃO ESCOLAR OFICIAL ENTRE O POVO BALATIPONÉ-UMUTINA"}},
      {"tipo":"text","dados":{"content":"Cada vez mais a identidade Balatiponé-Umutina e a manutenção dos conhecimentos tradicionais vem sido fortalecidos na escola Julá Paré. É a permanência e a vivência desses conhecimentos que garantem os direitos historicamente conquistados pela etnia, entre eles, o mais importante: o direito ao Território."}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/01-victor.png","alt":"Foto de José Louro restaurada por Mário Friedlander","caption":"Foto de José Louro restaurada por Mário Friedlander"}},
      {"tipo":"text","dados":{"content":"A educação escolar oficial entre o povo Balatiponé-Umutina divide-se em dois momentos históricos. O primeiro acontece a partir do contato da etnia com a equipe de Rondon, que depois do processo de pacificação da etnia se instalou no Posto Fraternidade Umutina a primeira escola, onde a educação ofertada nesse período, acabou tentando apagar a identidade indígena, proibindo os costumes e a língua nesse espaço, tendo professores não índios. Muitos estudantes desistiam."}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/20190819_142257-1.jpg","alt":"Pintura na parede do antigo prédio do SPI. Foto *Comunidade Indígena Umutina*","caption":"Pintura na parede do antigo prédio do SPI. Foto *Comunidade Indígena Umutina*"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/img-20190420-wa0007.jpg","alt":"Professor Márcio com alunos da E.E. Julá Paré. Foto *Comunidade Indígena Umutina*","caption":"Professor Márcio com alunos da E.E. Julá Paré. Foto *Comunidade Indígena Umutina*"}},
      {"tipo":"text","dados":{"content":"O segundo momento começa no final da década de 1980, quando os primeiros professores indígenas começam a assumir a sala de aula, incentivando os anciões a passarem seus conhecimentos aos alunos."}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/cymera_20190404_143658.jpg","alt":"Os anciãos passam a compartilhar conhecimento por meio de escola. Foto Foto *Comunidade Indígena Umutina*","caption":"Os anciãos passam a compartilhar conhecimento por meio de escola. Foto Foto *Comunidade Indígena Umutina*"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/img-20190420-wa0008.jpg","alt":"A língua materna passa ser usada como currículo escolar. Foto *Comunidade Indígena Umutina*","caption":"A língua materna passa ser usada como currículo escolar. Foto *Comunidade Indígena Umutina*"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/jovem-umutina-02.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/jovem-mulher-umutina-site-retrato.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/garotinha-site.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/fotos-umutina-alessandra-carvalho-3.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"text","dados":{"content":"Em cerimônias na E. E. Julá Paré o traje Umutina é usado com orgulho: Foto Alessandra Carvalho (2019)"}},
      {"tipo":"text","dados":{"content":"Com o passar do tempo o número de alunos e professores aumentaram, e as lideranças reivindicaram uma nova escola. A escola que tinha o nome de Otaviano Calmon, passou a se denominar “Julá Paré”. Também foi fundamental para alavancar o processo de ressignificação cultural da etnia, a presença dos professores Balatiponé-Umutina no Projeto 3º Grau Indígena (curso de formação de professores a nível superior) da Unemat."}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/victor-03.jpg","alt":"Apresentações culturais na escola faz parte do currículo e das atividades comemorativa. Foto Alessandra Carvalho (2019)","caption":"Apresentações culturais na escola faz parte do currículo e das atividades comemorativa. Foto Alessandra Carvalho (2019)"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/fb_img_1593193853037-1.jpg","alt":"Formatura Umutina. Foto Leocílo Boroponepá Filho","caption":"Formatura Umutina. Foto Leocílo Boroponepá Filho"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/victor-05.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"text","dados":{"content":"Cada vez mais a identidade Balatiponé-Umutina e a manutenção dos conhecimentos tradicionais vem sido fortalecidos na escola Julá Paré."}},
      {"tipo":"text","dados":{"content":"É a permanência e a vivência desses conhecimentos que garantem os direitos historicamente conquistados pela etnia, entre eles, o mais importante: o direito ao Território."}},
      {"tipo":"text","dados":{"content":"Formatura Educação Infantil 2019: Foto Alessandra Carvalho"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/20180508_082528.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/cymera_20180508_084458-1.jpg","alt":"A escola E. E. Julá Paré integra a grade disciplinar do Ministério da Educação com a cultura indígena. Foto *Comunidade Indígena Umutina*","caption":"A escola E. E. Julá Paré integra a grade disciplinar do Ministério da Educação com a cultura indígena. Foto *Comunidade Indígena Umutina*"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/img_0277.jpg","alt":"Jogos Indígenas na T.I. Chiquitano – Aldeia Acorizal. Foto Alessandra Carvalho (2017)","caption":"Jogos Indígenas na T.I. Chiquitano – Aldeia Acorizal. Foto Alessandra Carvalho (2017)"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/cymera_20190427_142625.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/cymera_20190427_142158.jpg","alt":"Atividades esportivas tradicionais. Foto *Comunidade Indígena Umutina*","caption":"Atividades esportivas tradicionais. Foto *Comunidade Indígena Umutina*"}},
      {"tipo":"subtitle","dados":{"content":"V – PROJETANDO O FUTURO: NOVAS ALDEIAS, NOVOS LOCAIS DE MORADIA"}},
      {"tipo":"text","dados":{"content":"No passado, diversas famílias Balatiponé-Umutina tinham os seus locais de moradias distantes da aldeia Umutina, onde praticavam a lavoura e cultivavam diversos produtos agrícolas como: banana, arroz, mandioca, milho, batatas. Com o passar do tempo, muitos desses locais foram abandonados."}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/modelo-moficicado-certo.jpg","alt":"Mapa representativo das aldeias homologadas. Ilustração Larissa Borges","caption":"Mapa representativo das aldeias homologadas. Ilustração Larissa Borges"}},
      {"tipo":"text","dados":{"content":"Atualmente, a população Balatiponé-Umutina tem crescido gradativamente, e uma das maiores preocupações das lideranças tem sido a ocupação e a proteção territorial, bem como a sustentabilidade econômica. A partir desse entendimento, muitas aldeias foram criadas sendo elas as seguintes:"}},
      {"tipo":"text","dados":{"content":"*Texto: Marcio Monzilar Corezomaé – Professor/Mestre da Escola Estadual Julá Paré, 2019."}},
      {"tipo":"text","dados":{"content":"Aldeia Central Balatiponé- Umutina"}},
      {"tipo":"text","dados":{"content":"A aldeia central Balatiponé-Umutina está localizada a cerca de 1 km do porto do Rio Paraguai no Território Indígena Umutina. É aonde se encontra a maioria da população, cerca de 280 indígenas. Também é onde encontra-se as principais estruturas e equipamentos de apoio para toda o território, como Posto de Saúde, Escola Estatual Julá Paré e outras instituições."}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/img_0120.jpg","alt":"Posto de Saúde. Foto Alessandra Carvalho","caption":"Posto de Saúde. Foto Alessandra Carvalho"}},
      {"tipo":"text","dados":{"content":"Foi na aldeia central que se implantou a central do Posto Proteção Indígena, em que os indígenas construíram a sede do Posto e as 11 casas para a comissão, arquiteturas essas tombadas como Patrimônio Histórico e Cultural do Estado de Mato Grosso. A casa da Administração da Funai da Epóca da Comissão Rondon hoje é utilizada para abrigo de visitantes e depósito de materiais. Mas busca-se por meio de parcerias a implantação do Museu Umutina"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/20190820_073702.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/20190819_143135.jpg","alt":"Antigo Posto da Comissão Rondon. Foto * Comunidade Indígena Umutina*","caption":"Antigo Posto da Comissão Rondon. Foto * Comunidade Indígena Umutina*"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/01.jpg","alt":"Vista da área central da Aldeia Umutina-Balotiponé. Foto Alessandra Carvalho","caption":"Vista da área central da Aldeia Umutina-Balotiponé. Foto Alessandra Carvalho"}},
      {"tipo":"text","dados":{"content":"Atualmente o Cacique eleito é o jovem Luciel Boroponepa, em que em entrevista para a Casa Borges, destacou que sua missão será exclusiva a dedicar-se pelo desenvolvimento da Aldeia como de todo o território."}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/02.jpg","alt":"O olhar para o novo. Foto Alessandra Carvalho","caption":"O olhar para o novo. Foto Alessandra Carvalho"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/03.jpg","alt":"O campo central, aonde ocorrem os principais eventos da comunidade. Foto Alessandra Carvalho","caption":"O campo central, aonde ocorrem os principais eventos da comunidade. Foto Alessandra Carvalho"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/jovens-umutinas-fotos-alessandra-carvalho-2013-6.jpg","alt":"A juventude do território conservam a tradição cultural, bem como a integração e preservação do Território. Foto Alessandra Carvalho","caption":"A juventude do território conservam a tradição cultural, bem como a integração e preservação do Território. Foto Alessandra Carvalho"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/fotos-umutina-alessandra-carvalho-9.jpg","alt":"Adornos, pinturas, acessórios, bens materiais e imateriais que são preservados. Foto Alessandra Carvalho","caption":"Adornos, pinturas, acessórios, bens materiais e imateriais que são preservados. Foto Alessandra Carvalho"}},
      {"tipo":"text","dados":{"content":"11 Casas Históricas construídas pela Comissão Rondon na Terra Indígena Umutina são tombadas como Patrimônio Histórico e Artístico Estadual pela Portaria N° 036/SEC/2008, de 29/10/2008."}},
      {"tipo":"text","dados":{"content":"As construções são consideradas parte importante da memória matogrossense e de relevante valor histórico. As Casas foram construídas pela Comissão Rondon entre os anos de 1943 a 1945, para a implantação das linhas telegráficas da região."}},
      {"tipo":"text","dados":{"content":"Ao todo são delimitadas 4.379m2 como área de preservação e proteção cultural e ambiental, para tombamento e entorno, o que abrange a totalidade da área da aldeia Umutina – Balotiponé."}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/casa-tombada-1.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/casa-tombada-19.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/casa-tombada-12.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/casa-tombada-63.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/casa-tombada-12-1.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/casa-tombada-74.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/casa-tombada-14.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/fotos-alessandra-carvalho-freestyle-script.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"text","dados":{"content":"Vale destacar que desde o tombamento pouco fora feito para preservação, conservação e manutenção dessas casas. O projeto de Rondon junto à população indígena era de pacificá-los, criando um novo aldeamento, e colocando-os aos cuidados da Comissão. Ficando igualmente protegido de qualquer ação que lhe impeça ou reduza a visibilidade ou paisagem estética e ambiental"}},
      {"tipo":"text","dados":{"content":"*Texto: Alessandra Ribeiro de Carvalho – Especialista e Turismóloga de Barra do Bugres, MT (2020)."}},
      {"tipo":"text","dados":{"content":"Aldeia Massepô – localiza-se a 20 km da aldeia Umutina (aldeia Central), fica ás margens do rio Paraguai. O cacique é o Sr. José Felisberto Kupodonepá. Nesta aldeia desenvolve-se a agricultura (plantio de banana, arroz, pomar, entre outros)."}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/img-20190321-wa0009.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/cymera_20190502_092714.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/cymera_20190502_085458.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"text","dados":{"content":"A Agricultura por meio do Sistema da Economia Solidária é uma realidade na Aldeia Massepô: *Foto Comunidade Indígena Umutina"}},
      {"tipo":"text","dados":{"content":"Aldeia Bakalana – Localiza-se a 18 km da aldeia Umutina, fica próxima à cidade de Denise/MT. O cacique é o Sr. Sebastião Manepá Ipaqueri. A aldeia Bakalana desenvolve agricultura de subsistência. Ainda preserva a cultura Balotiponé, como a Caça."}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/04.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/05.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/06-1.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"text","dados":{"content":"Casas feitas de madeira e de palha de Babaçu ou buriti são comuns na Aldeia."}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/07.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/08.jpg","alt":"Interação Social e Agricultura de base familiar são base das comunidades tradicionais. *Foto Comunidade Indígena Umutina* e João Arruda Adrião","caption":"Interação Social e Agricultura de base familiar são base das comunidades tradicionais. *Foto Comunidade Indígena Umutina* e João Arruda Adrião"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/caca-bakalana-site.jpg","alt":"A caça é uma pratica indígena milenar, tanto pra subsistência como para proteção da lavouras, da pecuária e das pessoas. Foto Alessandra Carvalho","caption":"A caça é uma pratica indígena milenar, tanto pra subsistência como para proteção da lavouras, da pecuária e das pessoas. Foto Alessandra Carvalho"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/dsc_9606-9.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/dsc_9707-6.jpg","alt":"A aldeia busca projetos alternativos para desenvolvimento econômico da comunidade. Foto Alessandra Carvalho","caption":"A aldeia busca projetos alternativos para desenvolvimento econômico da comunidade. Foto Alessandra Carvalho"}},
      {"tipo":"text","dados":{"content":"Aldeia Águas Correntes – Localiza-se aproximadamente a 7 km da aldeia Umutina, fica próxima ao córrego Dezoito. O cacique é Sr. Sandriano Monzilar Parikokoreu. A aldeia Águas Correntes desenvolve a agricultura e fabricação de artesanato."}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/02-1.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/10.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/11.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/12.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"text","dados":{"content":"Fotos da Aldeia Águas Correntes *Comunidade Indígena Umutina*"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/img_20200212_153718226_hdr.jpg","alt":"Dona Sebastina Uapodenopá deixou um legado cultural imenso do tecer a palha para o território. Visto a pandemia da Covid 19 foi a primeira vítima em 2020. Foto Alessandra Carvalho","caption":"Dona Sebastina Uapodenopá deixou um legado cultural imenso do tecer a palha para o território. Visto a pandemia da Covid 19 foi a primeira vítima em 2020. Foto Alessandra Carvalho"}},
      {"tipo":"text","dados":{"content":"Aldeia Adônai – Localiza-se aproximadamente a 7 km da aldeia Umutina. O cacique é o Sr. Cacildo Amajunepá. A aldeia Adônai desenvolve agricultura e criação de bovinos."}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/pb220969-1.jpg","alt":"A cooperação entre a aldeia é uma forma de desenvolver a agricultura e outras atividades locais. Foto *Comunidade Indígena Umutina*","caption":"A cooperação entre a aldeia é uma forma de desenvolver a agricultura e outras atividades locais. Foto *Comunidade Indígena Umutina*"}},
      {"tipo":"text","dados":{"content":"Aldeia Uapô – Localiza-se aproximadamente a 5 km da aldeia Umutina. O cacique é o Sr. Dionísio Uapodonepá. Desenvolve agricultura nesta aldeia"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/13.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"text","dados":{"content":"A Aldeia Uapô, assim como as outras aldeias, mais como alternativa prioritária o Turismo como meio desenvolvimento econômico, além de cultural e forma de preservação ambiental. Há pouco mais de dois anos vem seguindo o decreto da Funai para elaboração do Plano de visitação, o Manual de Boas Condutas do Turista na Terra Indígena e o Plano de Negócio."}},
      {"tipo":"text","dados":{"content":"Entre as modalidades busca o Etnoturismo integrado ao Ecoturismo, como atividade principal a observação de aves e animais silvestres. *"}},
      {"tipo":"text","dados":{"content":"*Alessandra Ribeiro de Carvalho, 2020."}},
      {"tipo":"text","dados":{"content":"Foto: Casa do Cacique. Foto Alessandra Ribeiro de Carvalho (2020)"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/whatsapp-image-2019-08-20-at-11.07.25.jpeg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/whatsapp-image-2019-08-20-at-11.07.32.jpeg","alt":"Família Uapô. Foto *Comunidade Indígena Umutina*","caption":"Família Uapô. Foto *Comunidade Indígena Umutina*"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/67895645_101746164520706_2322181455649701888_o.jpg","alt":"Vista aérea Aldeia Uapô. Foto Anderson Portilho Silva","caption":"Vista aérea Aldeia Uapô. Foto Anderson Portilho Silva"}},
      {"tipo":"text","dados":{"content":"Outras aldeias em processo de abertura:"}},
      {"tipo":"text","dados":{"content":"Cachoeirinha – Fica aproximadamente a 12 km da aldeia. Umutina. O responsável por esta localidade é Sr. Leomar Uapodonepá Boroponepá. Neste local desenvolve-se agricultura e pesca."}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/cymera_20180817_090050.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/cymera_20180817_083727.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/cymera_20180817_082154.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"text","dados":{"content":"Interação total coo a rio. Foto*Comunidade Indíena Umutina*"}},
      {"tipo":"text","dados":{"content":"Alto Retiro – Fica aproximadamente a 10 km da aldeia Umutina. A responsável por esta localidade é a Sra. Ducineia Tan Huare."}},
      {"tipo":"text","dados":{"content":"Amajunepá – Fica aproximadamente a 10 km da aldeia Umutina. O responsável pela localidade é o Sr. Pedro Amajunepá. Neste local trabalha-se com agricultura."}},
      {"tipo":"text","dados":{"content":"Corezomaé – fica aproximadamente a 3 km da aldeia Umutina. O responsável pelo local é o Sr. Heleno Corezomaé. Localiza-se as margens do rio Pararguai onde desenvolve-se agricultura."}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/jm-timbo-2018-1.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/jm-timbo-2018-1-1.jpg","alt":"O rio Paraguai é o principal rio da comunidade, aonde retiram tanto peixe como utiliza a água pra maioria as suas necessidade. Foto João Mário arruda Adrião","caption":"O rio Paraguai é o principal rio da comunidade, aonde retiram tanto peixe como utiliza a água pra maioria as suas necessidade. Foto João Mário arruda Adrião"}},
      {"tipo":"text","dados":{"content":"Acorizal – Fica aproximadamente a 10 km da aldeia Umutina. O responsável pelo local é o Sr. Jones Amajunepá onde trabalha-se com agricultura."}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/cymera_20190502_085458-1.jpg","alt":"Em quase todo território o plantio da banana, mandioca e milho é cultivado pelo povo Balatiponé. Foto *Comunidade Indígena Umutina*","caption":"Em quase todo território o plantio da banana, mandioca e milho é cultivado pelo povo Balatiponé. Foto *Comunidade Indígena Umutina*"}},
      {"tipo":"text","dados":{"content":"Rio Bugres – Fica aproximadamente a 6 km da aldeia Umutina. o responsável pelo local é o Sr. Filadelfo de Oliveira Neto. Localiza-se as margens do Rio Bugres."}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/jm-timbo-2016-15.jpg","alt":"A pesca é uma atividade praticada por todos. Foto João Mário Arruda Adrião.","caption":"A pesca é uma atividade praticada por todos. Foto João Mário Arruda Adrião."}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/pb221014-1.jpg","alt":"Por meio de barcos e canoas são feitos os transportes das pessoas e de boa parte das mercadorias que entra e sai na aldeia. Foto *Comunidade Indígena Umutina*","caption":"Por meio de barcos e canoas são feitos os transportes das pessoas e de boa parte das mercadorias que entra e sai na aldeia. Foto *Comunidade Indígena Umutina*"}},
      {"tipo":"text","dados":{"content":"Boropô – fica aproximadamente a 3 km da aldeia Umutina. O responsável pelo local é a Sra. Edna Monzilar. Localiza-se as margens do rio Paraguai onde trabalha-se com agricultura."}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/20190512_134954.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/3493-2.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/1157.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/20190723_152036.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"text","dados":{"content":"Barreiro – Fica aproximadamente 4 km da aldeia Umutina. O responsável pelo local é o Sr. Valdinei Monzilar. Localiza-se as margens do rio Paraguai. Neste local trabalha-se com agricultura."}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/20170924_172818.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/20170924_172858.jpg","alt":"Barreiro encontra-se nas proximidades do rio Paraguai. Foto *Comunidade Indígena Umutina*","caption":"Barreiro encontra-se nas proximidades do rio Paraguai. Foto *Comunidade Indígena Umutina*"}},
      {"tipo":"text","dados":{"content":"Katamã – fica aproximadamente a 07 km da aldeia Umutina. O responsável pelo local é o Sr. Luiz Fernando Calomezoré. Localiza-se as margens do rio Paraguai. Neste local desenvolve-se agricultura."}},
      {"tipo":"text","dados":{"content":"Atualmente a economia da etnia é baseada na agricultura, fabricação de artesanatos, criação de animais, pesca e caça. Ainda, tem-se os funcionários públicos do setor da educação e da saúde e os aposentados. Nas novas aldeias tem-se buscado novas formas de sustentabilidade econômica que respeitem e preservem os recursos naturais do Território."}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/img_0282.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/jm-timbo-2016-13.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/fb_img_1593194308411.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"text","dados":{"content":"A pesca é o meio de maior subsistência da comunidade, principalmente para alimento. Foto Alessandra Carvalho e *Comunidade Indígena Umutina*"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/jm-jogos-2016-arqueiro-6.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/jm-jogos-2016-arqueiro-7-2.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/jm-jogos-2016-arqueiro-4.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/jm-jogos-2016-arqueiro-5-1.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/fotos-joao-mario-arruda-adriao-freestyle-script-1.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/12.-umutina-foto-mario-friedlander-projeto-paisagens-de-rondon-2016-m-1.jpg","alt":"Umutina. Foto Mario Friedlander Projeto Paisagens de Rondon 2016","caption":"Umutina. Foto Mario Friedlander Projeto Paisagens de Rondon 2016"}},
      {"tipo":"text","dados":{"content":"*Texto Adaptado: Marcio Monzilar Corezomaé – Professor/Mestre da Escola Estadual Julá Paré, 2019."}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/logos-01-2.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/saiba-mais.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"subtitle","dados":{"content":"SAIBA MAIS"}},
      {"tipo":"text","dados":{"content":"História do Povo Umutina Disponível em: https://pib.socioambiental.org/pt/Povo:Umutina"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/tabela.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"image","dados":{"src":"/exposicoes/balatipone-umutina/wp/tabela-dados.jpg","alt":"Exposição Povo Balatiponé-Umutina"}},
      {"tipo":"subtitle","dados":{"content":"REFERÊNCIAS BIBLIOGRÁFICAS PARA PESQUISA:"}},
      {"tipo":"text","dados":{"content":"COREZOMAÉ, Lennon; GONÇALVES JUNIOR, Luiz; LEMOS, Fábio. Etnomotricidade dos povos indígenas da aldeia Umutina: contribuições para a educação das relações étnico-raciais. EDUCERE, 2013. Disponível em: https://educere.bruc.com.br/arquivo/pdf2013/9813_5197.pdf. Acesso em: 01 de out. de 2020."}},
      {"tipo":"text","dados":{"content":"CRUZ, Mônica. Povo Umutina: a busca da identidade linguística e cultural. REPOSIP, 2012. Disponível em: http://repositorio.unicamp.br/bitstream/REPOSIP/270402/1/Cruz_Monica_D.pdf. Acesso em: 01 de out. de 2020."}},
      {"tipo":"text","dados":{"content":"KEZO, Luciano. Boloriê – A origem dos alimentos. ISSUU, 2015. Disponível em: https://issuu.com/grupo.leetra/docs/bolorie_-_a_origem_dos_alimentos. Acesso em: 01 de out. de 2020."}},
      {"tipo":"text","dados":{"content":"MONZILAR. Eliane Boroponepa. A Educação e a Escola do Povo Umutina na Aldeia Umutina. Disponível em: https://periodicos.unb.br/index.php/interethnica/article/view/20904/22562. Acesso dia 20 de ago. 2020. Revista de Estudos em Relações Interétnicas. Jan/abril de 2019."}},
      {"tipo":"subtitle","dados":{"content":"Vídeos Extras Disponíveis sobre a cultura Balatiponé-Umutina."}},
      {"tipo":"text","dados":{"content":"O sonho de Eder. Fonte: https://www.youtube.com/watch?v=lvLx3i9NRXw. 30 de Jan. 2018. Acesso dia 29 de ago. 2020."}},
      {"tipo":"text","dados":{"content":"Série de Entrevistas da Diversidade Indígena #8: Ariabo Kezo"}},
      {"tipo":"text","dados":{"content":"Fonte: Rádio UFSCar 95,3 FM: Disponível em: https://www.youtube.com/watch?v=jfURpqn4ruE. 25 abr. 2018. Acesso dia 29 de agosto 2020."}},
      {"tipo":"text","dados":{"content":"Outros vídeos:"}},
      {"tipo":"text","dados":{"content":"OLIVEIRA, Marcos Wesley. A literatura indígena de Ariabo Kezo. Disponível em: https://www.youtube.com/watch?v=Q02i6-PRhx4. Acesso dia 29 set. 2020."}},
      {"tipo":"text","dados":{"content":"Poema Meu Povo e Minha Terra, por Marcio Umutina. Diponível em: https://www.youtube.com/watch?v=rqUesPUFwiQ. Acesso dia 18 set. 2020."}},
      {"tipo":"text","dados":{"content":"REDECULTURAINDÍGENA. Uma História do Povo Umutina. Disponível em: https://www.youtube.com/watch?v=iYQodlj9rEg. Acesso dia 18 set. 2020"}},
      {"tipo":"text","dados":{"content":"SILVA, Everaldo. Terra Umutina. Youtube, 27 jun. 2012. Disponível em https://www.youtube.com/watch?v=uzAR4qoCm6Y. Acesso dia 30 de set. 2020"}},
      {"tipo":"subtitle","dados":{"content":"Equipe técnica e créditos autorais"}},
      {"tipo":"text","dados":{"content":"Representantes das Comunidades:"}},
      {"tipo":"text","dados":{"content":"Marcio Monzilar Corezomaé – Professor/ Mestre da na Escola Estadual Julá Paré"}},
      {"tipo":"text","dados":{"content":"Edina Boroponepá Monzilar – Professora na Escola Estadual Julá Paré"}},
      {"tipo":"text","dados":{"content":"Tainara Toriká kiri – Bibliotecária"}},
      {"tipo":"text","dados":{"content":"Leocílio Boroponepá Corezomaé Filho"}},
      {"tipo":"text","dados":{"content":"Fonte de Informação Bibliográfica:"}},
      {"tipo":"text","dados":{"content":"Marcio Monzilar Corezomaé – Professor/Mestre da Escola Estadual Julá Paré, 2019. Exposição Balatiponé-Umutina: Passado – Presente – Futuro.Alessandra Ribeiro de Carvalho – Colaboradora: Especialista em Ecoturismo e Turismóloga Municipal de Barra do Bugres, MT.Escola Estadual Julá Paré; Liderança e Comunidade do Território indígena Balatiponé/Umutina em entrevistas e vivências."}},
      {"tipo":"text","dados":{"content":"Edição, produção e assessoria:"}},
      {"tipo":"text","dados":{"content":"Alessandra Ribeiro de Carvalho – Turismóloga e Especialista em Ecoturismo Municipal de Barra do Bugres, MT – Assessoria do projeto de Extensão Museu Casa Borges."}},
      {"tipo":"text","dados":{"content":"Larissa Borges Lourenço -Arquiteta e Urbanista; Bolsista do projeto de Extensão."}},
      {"tipo":"text","dados":{"content":"Luana Arantes Quida Borges – Acadêmica do curdo de Licenciatura em Matemática da Unemat Campus de Barra do Bugres; Voluntária do projeto de extensão."}},
      {"tipo":"text","dados":{"content":"Kathleen Paula Dourado – Acadêmica do curdo de Arquitetura da Unemat Campus de Barra do Bugrrs; Voluntária do projeto de extensão."}},
      {"tipo":"text","dados":{"content":"Vitor Manoel da Silva – Acadêmico do curso de Arquitetura e Urbanismo da Unemat campus Barra do Bugres; Voluntário do projeto de extensão."}},
      {"tipo":"text","dados":{"content":"Viviane Dourado – Acadêmica do curso de Arquitetura e Urbanismo da Unemat campus Barra do Bugres; Bolsista do projeto de Extensão"}},
      {"tipo":"text","dados":{"content":"João Mário Arruda Adrião – Mestre e Professor no curso de Arquitetura e Urbanismo da Universidade do Estado de Mato Grosso (Unemat) campus universitário Renê Barbour, Barra do Bugres – MT. Coordenador do Projeto de Extensão do Museu Casa Borges."}},
      {"tipo":"subtitle","dados":{"content":"Principais Fotografias: Umutina-Balotiponé Passado – Presente- Futuro A ordem a seguir são da Exposição Presencial que foi adaptada para o virtual (outras fotos foram inseridas)."}},
      {"tipo":"text","dados":{"content":"Foto 01 – Interior da oca tradicional Balatiponé/Umutina na aldeia Uapo."}},
      {"tipo":"text","dados":{"content":"Jéssica Apodonepá – Ano de 2019"}},
      {"tipo":"text","dados":{"content":"Foto 02 – Palha de buriti usada para cobrir as casas Balatiponé/Umutina, aldeia Uapo."}},
      {"tipo":"text","dados":{"content":"Jéssica Apodonepá – Ano de 2019"}},
      {"tipo":"text","dados":{"content":"Foto 03 – Palha de babaçu usada para cobrir as casas Balatiponé/Umutina, aldeia Uapo."}},
      {"tipo":"text","dados":{"content":"Jéssica Apodonepá – Ano de 2019"}},
      {"tipo":"text","dados":{"content":"Foto 04 – Zári, casa de máscaras do povo Balatiponé/Umutina."}},
      {"tipo":"text","dados":{"content":"João Mário Adrião – Ano de 2015"}},
      {"tipo":"text","dados":{"content":"Foto 05 – Casa do povo Balatiponé/Umutina feita de pau-a-pique"}},
      {"tipo":"text","dados":{"content":"João Mário Adrião – Ano de 2015"}},
      {"tipo":"text","dados":{"content":"Foto 06 – Detalhe da cobertura de uma casa na aldeia Umutina."}},
      {"tipo":"text","dados":{"content":"João Mário Adrião – Ano de 2015"}},
      {"tipo":"text","dados":{"content":"Foto 07 – Pesca com timbó"}},
      {"tipo":"text","dados":{"content":"João Mário Adrião – Ano de 2016"}},
      {"tipo":"text","dados":{"content":"Foto 08 – Jogos indígenas: Tiro com arco"}},
      {"tipo":"text","dados":{"content":"João Mário Adrião – Ano de 2013"}},
      {"tipo":"text","dados":{"content":"Foto 9 – Criança Balatiponé/Umutina adornado para apresentação cultural."}},
      {"tipo":"text","dados":{"content":"João Mário Adrião – Ano de 2016"}},
      {"tipo":"text","dados":{"content":"Foto 10 – Homem Balatiponé/Umutina amarrando o Rakikáno: cocar feito de penas. É usado nas cerimonias tradicionais pelos homens."}},
      {"tipo":"text","dados":{"content":"João Mário Adrião – Ano de 2016"}},
      {"tipo":"text","dados":{"content":"Foto 11 – Crianças Balatiponé/Umutina."}},
      {"tipo":"text","dados":{"content":"Eliane Boroponepá – Ano de 2016"}},
      {"tipo":"text","dados":{"content":"Foto 12 – Criança Balatiponé/Umutina na pesca do timbó."}},
      {"tipo":"text","dados":{"content":"João Mário Adrião – Ano de 2016"}},
      {"tipo":"text","dados":{"content":"Foto 013 – Criança Balatiponé/Umutina na pesca do timbó."}},
      {"tipo":"text","dados":{"content":"João Mário Adrião – Ano de 2016"}},
      {"tipo":"text","dados":{"content":"Foto 14 – Criança Balatiponé/Umutina na pesca do timbó."}},
      {"tipo":"text","dados":{"content":"João Mário Adrião – Ano de 2016"}},
      {"tipo":"text","dados":{"content":"Foto 15 – Cachoeira 2 na aldeia indígena Salto da mulher, povo Pareci, durante uma atividade escolar da aldeia Umutina."}},
      {"tipo":"text","dados":{"content":"Márcio Monzilar – Ano de 2019"}},
      {"tipo":"text","dados":{"content":"Foto 16 – “Grupo de índios Umutina. Alto rio Paraguai”"}},
      {"tipo":"text","dados":{"content":"José Louro (Rondon. Índios do Brasil. V1 1946) – Restaurada por: Mario Friedlander"}},
      {"tipo":"text","dados":{"content":"Foto 17 – Cachoeira 1 na aldeia indígena Salto da mulher, povo Pareci, durante uma atividade escolar da aldeia Umutina."}},
      {"tipo":"text","dados":{"content":"Márcio Monzilar – Ano de 2019"}},
      {"tipo":"text","dados":{"content":"Foto 18- “Índio Umutina. Os homens não cortam os cabelos. Alto Rio Paraguai”"}},
      {"tipo":"text","dados":{"content":"José Louro (Rondon. Índios do Brasil. V1 1946) – Restaurada por: Mario Friedlander"}},
      {"tipo":"text","dados":{"content":"Foto 19 – “A mulher do chefe Umutina, do alto do rio Paraguai. Cabelos cortados à moda feminina dessa tribo”"}},
      {"tipo":"text","dados":{"content":"José Louro (Rondon. Índios do Brasil. V1 1946) Restaurada por: Mario Friedlander"}},
      {"tipo":"text","dados":{"content":"Foto 20 – “Índio Umutina. Os homens não cortam os cabelos. Alto Rio Paraguai”"}},
      {"tipo":"text","dados":{"content":"José Louro (Rondon. Índios do Brasil. V1 1946) – Restaurada por: Mario Friedlander"}},
      {"tipo":"text","dados":{"content":"Foto 21 – “Índio Umutina. Os homens não cortam os cabelos. Alto Rio Paraguai”"}},
      {"tipo":"text","dados":{"content":"José Louro (Rondon. Índios do Brasil. V1 1946) – Restaurada por: Mario Friedlander"}},
      {"tipo":"text","dados":{"content":"Foto 22 – Antigo mapa da localização do povo Balatiponé/Umutina."}},
      {"tipo":"text","dados":{"content":"Registro tirado de um livro."}},
      {"tipo":"text","dados":{"content":"Foto 23 – Mulher Balatiponé/Umutina"}},
      {"tipo":"text","dados":{"content":"José Louro (Rondon. Índios do Brasil. V1 1946) – Restaurada por: Mario Friedlander"}},
      {"tipo":"text","dados":{"content":"Foto 24 – Casa na aldeia Uapo, território Balatiponé/Umutina."}},
      {"tipo":"text","dados":{"content":"João Mário Adrião – Ano de 2018"}},
      {"tipo":"text","dados":{"content":"Foto 25 – Construção de Barracão na aldeia Águas Correntes, território Balatiponé/Umutina."}},
      {"tipo":"text","dados":{"content":"Hélio Monzilar – Ano de 2019"}},
      {"tipo":"text","dados":{"content":"Foto 26 – Barracão de palha de babaçu na aldeia Águas Correntes, território Balatiponé/Umutina"}},
      {"tipo":"text","dados":{"content":"Hélio Monzilar – Ano de 2019"}},
      {"tipo":"text","dados":{"content":"Foto 27 – Ponta de flecha usada para pesca e caça."}},
      {"tipo":"text","dados":{"content":"João Mário Adrião – Ano de 2016"}},
      {"tipo":"text","dados":{"content":"Foto 28 – Detalhe das penas enfeitando a flecha."}},
      {"tipo":"text","dados":{"content":"João Mário Adrião – Ano de 2016"}},
      {"tipo":"text","dados":{"content":"Foto 29 – Jogos indígenas na Aldeia Umutina, cabo de guerra."}},
      {"tipo":"text","dados":{"content":"João Mário Adrião – Ano de 2016"}},
      {"tipo":"text","dados":{"content":"Foto 30 – Criança Balatiponé/Umutina com seus trajes."}},
      {"tipo":"text","dados":{"content":"João Mário Adrião – Ano de 2016"}},
      {"tipo":"text","dados":{"content":"Foto 31 – Aula de campo com os alunos do 3 ano da Escola Jula Paré."}},
      {"tipo":"text","dados":{"content":"Eliane M. Boroponepá – Ano de 2010"}},
      {"tipo":"text","dados":{"content":"Foto 32 – Interior da Escola Municipal da aldeia Massepô."}},
      {"tipo":"text","dados":{"content":"Rosiney Amajunepá – Ano de 2019"}},
      {"tipo":"text","dados":{"content":"Foto 33 – Moradia na aldeia Bakalana, território Balatiponé/Umutina."}},
      {"tipo":"text","dados":{"content":"Itaiane M. I. Quezo – Ano de 2019"}},
      {"tipo":"text","dados":{"content":"Foto 34 – Margem do rio Paraguai, na aldeia Katamã, território indígena Balatiponé/Umutina."}},
      {"tipo":"text","dados":{"content":"Everton Corezomaé – Ano de 2019"}},
      {"tipo":"text","dados":{"content":"Foto 35 – Travessia do rio Paraguai – chegada na aldeia Umutina."}},
      {"tipo":"text","dados":{"content":"João Mário Adrião – Ano de 2017"}},
      {"tipo":"text","dados":{"content":"Foto 36 – Escola Municipal na aldeia Massepô, extensão da escola Jula Paré."}},
      {"tipo":"text","dados":{"content":"Rosiney Amajunepá – Ano de 2019"}},
      {"tipo":"text","dados":{"content":"Foto 37 – Mulheres Balatiponé/Umutina."}},
      {"tipo":"text","dados":{"content":"Sheyla Tahenna Amajunepá – Ano de 2016"}},
      {"tipo":"text","dados":{"content":"Foto 38 – Beira do rio Paraguai, aldeia Katamã."}},
      {"tipo":"text","dados":{"content":"Everton Corezomaé – Ano de 2019"}},
      {"tipo":"text","dados":{"content":"Foto 39 – Jogos indígenas, cabo de guerra infantil, na aldeia Umutina."}},
      {"tipo":"text","dados":{"content":"João Mário Adrião – Ano de 2016"}},
      {"tipo":"text","dados":{"content":"Foto 40 – Criança Balatiponé/Umutina."}},
      {"tipo":"text","dados":{"content":"João Mário Adrião – Ano de 2017"}},
      {"tipo":"text","dados":{"content":"Foto 41 – Plantação de banana, roça cultivada pelos alunos e Professores da Escola Jula Paré."}},
      {"tipo":"text","dados":{"content":"Márcio Monzilar Corezomaé – Ano de 2018"}},
      {"tipo":"text","dados":{"content":"Foto 42 – Jogos indígenas, tiro com arco e flecha, na Aldeia Umutina."}},
      {"tipo":"text","dados":{"content":"Márcio Monzilar Corezomaé – Ano de 2019"}},
      {"tipo":"text","dados":{"content":"Foto 43 – Aula de campo na aldeia Bakalana."}},
      {"tipo":"text","dados":{"content":"Márcio Monzilar Corezomaé – Ano de 2018"}},
      {"tipo":"text","dados":{"content":"Foto 44 – Jogos indígenas, corrida masculina, na aldeia Umutina."}},
      {"tipo":"text","dados":{"content":"Márcio Monzilar Corezomaé – Ano de 2018"}},
      {"tipo":"text","dados":{"content":"Foto 45 – Jovens guerreiros Balatipponé/Umutina durante festividade cultural."}},
      {"tipo":"text","dados":{"content":"Leocílio Boroponepá Corezomaé – Ano de 2018"}},
      {"tipo":"text","dados":{"content":"Foto 46 – Retirada dos barcos do trator para descer o rio Paraguai durante aula de campo da escola Jula Paré."}},
      {"tipo":"text","dados":{"content":"Eliane Monzilar Boroponepá – Ano de 2010"}},
      {"tipo":"text","dados":{"content":"Foto 47 – Jogos indígenas, cabo de guerra infantil feminino, na aldeia Umutina."}},
      {"tipo":"text","dados":{"content":"Márcio Monzilar Corezomaé – Ano de 2019"}},
      {"tipo":"text","dados":{"content":"Foto 48 – Visão central da aldeia Bakalana, território Balatiponé/Umutina."}},
      {"tipo":"text","dados":{"content":"Itaiane M. I. Quezo – Ano de 2019"}},
      {"tipo":"text","dados":{"content":"Foto 49 – Escola Municipal da aldeia Bakalana."}},
      {"tipo":"text","dados":{"content":"Itaiane M. I. Quezo – Ano de 2019"}},
      {"tipo":"text","dados":{"content":"Foto 50 – Jogos indígenas, cabo de guerra feminino, na aldeia Umutina."}},
      {"tipo":"text","dados":{"content":"Márcio Monzilar Corezomaé – Ano de 2019"}},
      {"tipo":"text","dados":{"content":"Foto 51 – Alunos da Escola Jula Paré."}},
      {"tipo":"text","dados":{"content":"Leocílio Boroponepá Corezomaé – Ano de 2019"}},
      {"tipo":"text","dados":{"content":"Foto 52 – Criança Balatiponé/Umutina adornado para apresentação cultural."}},
      {"tipo":"text","dados":{"content":"Jéssica Apodonepá – Ano de 2018"}},
      {"tipo":"text","dados":{"content":"Foto 53 – Vista central da aldeia Uapo, território Balatiponé/Umutina."}},
      {"tipo":"text","dados":{"content":"Jéssica Apodonepá – Ano de 2019"}},
      {"tipo":"text","dados":{"content":"Foto 54 – Plantação de mandioca na aldeia Uapo."}},
      {"tipo":"text","dados":{"content":"Jéssica Apodonepá – Ano de 2019"}},
      {"tipo":"text","dados":{"content":"Foto 55 – Vista panorâmica da Aldeia Uapo."}},
      {"tipo":"text","dados":{"content":"Anderson Portilho Silva – Ano de 2019"}},
      {"tipo":"text","dados":{"content":"Foto: 56 – Moradores da aldeia Uapo em residência tradicional, a Oca."}},
      {"tipo":"text","dados":{"content":"Jéssica Apodonepá – Ano de 2019"}},
      {"tipo":"text","dados":{"content":"Foto 57 – Vista lateral da Escola Jula Paré."}},
      {"tipo":"text","dados":{"content":"Laélcio Amajunepá – Ano de 2019"}},
      {"tipo":"text","dados":{"content":"Foto 58 – Preparo do beijú, alimento tradicional do Povo Balatiponé/Umutina."}},
      {"tipo":"text","dados":{"content":"Jairton Kupodonepá – Ano de 2019"}},
      {"tipo":"text","dados":{"content":"Foto 59 – Aluno da escola Julá Paré durante aula de Língua Materna."}},
      {"tipo":"text","dados":{"content":"Fotógrafo da Seduc – Ano de 2019"}},
      {"tipo":"text","dados":{"content":"Foto 60 – Jovem Balatiponé/Umutina durante jogos indígenas, tiro com arco e flecha."}},
      {"tipo":"text","dados":{"content":"João Mário Adrião – Ano de 2018"}},
      {"tipo":"text","dados":{"content":"Foto 61 – Criança Balatiponé/Umutina na pesca do timbó."}},
      {"tipo":"text","dados":{"content":"João Mário Adrião – Ano de 2016"}},
      {"tipo":"text","dados":{"content":"Foto 62 – Roça de toco cultivada pelos alunos e professores da escola Jula Paré."}},
      {"tipo":"text","dados":{"content":"Jairton Kupodonepá – Ano de 2019"}},
      {"tipo":"text","dados":{"content":"Foto 63 – Aula de campo na aldeia Cachoeirinha, território Balatiponé/Umutina."}},
      {"tipo":"text","dados":{"content":"Márcio Monzilar Corezomaé – Ano de 2018"}},
      {"tipo":"text","dados":{"content":"Foto 64 – Passeio escolar com os alunos e professores da escola Jula Paré."}},
      {"tipo":"text","dados":{"content":"Márcio Monzilar Corezomaé – Ano de 2019"}},
      {"tipo":"text","dados":{"content":"Foto 65 – Colheita de banana na roça de toco cultivada pelos alunos e professores da escola Jula Paré."}},
      {"tipo":"text","dados":{"content":"Laélcio Amajunepá – Ano de 2019"}},
      {"tipo":"text","dados":{"content":"Foto 66 – Criança Balatiponé/Umutina."}},
      {"tipo":"text","dados":{"content":"Leocílio Boroponepá Corezomaé – Ano de 2016"}},
      {"tipo":"text","dados":{"content":"Foto 67 – Aula de campo na aldeia Cachoeirinha, território Balatiponé/Umutina."}},
      {"tipo":"text","dados":{"content":"Leocílio Boroponepá Corezomaé – Ano de 2018"}},
      {"tipo":"text","dados":{"content":"Foto 68 – Crianças tomando banho de rio na futura aldeia Corezomaé, território Balatiponé/Umutina."}},
      {"tipo":"text","dados":{"content":"Márcio Monzilar Corezomaé – Ano de 2018"}},
      {"tipo":"text","dados":{"content":"Foto 69 – Família durante passeio na futura aldeia Corezomaé, território Balatiponé/Umutina."}},
      {"tipo":"text","dados":{"content":"Márcio Monzilar Corezomaé – Ano de 2018"}},
      {"tipo":"text","dados":{"content":"Foto 70 – Crianças Balatiponé/Umutina ás margens do rio Paraguai, na futura aldeia Corezomaé."}},
      {"tipo":"text","dados":{"content":"Márcio Monzilar Corezomaé – Ano de 2018"}},
      {"tipo":"text","dados":{"content":"Foto 71 – Senhor Benairdes, ensinando o trançado Balatiponé/Umutina para os alunos da escola Jula Paré durante a disciplina de Práticas Culturais."}},
      {"tipo":"text","dados":{"content":"Márcio Monzilar Corezomaé – Ano de 2019"}},
      {"tipo":"text","dados":{"content":"Foto 72 – Visita dos alunos à casa do ancião Virgílio Monzilar."}},
      {"tipo":"text","dados":{"content":"Marileide Monzilar – Ano de 2019"}},
      {"tipo":"text","dados":{"content":"Foto 73 – Trançado para a confecção de cestarias Balatiponé/Umutina."}},
      {"tipo":"text","dados":{"content":"Márcio Monzilar Corezomaé – Ano de 2019"}},
      {"tipo":"text","dados":{"content":"Foto 74 – Crianças Balatiponé/Umutina durante aula na escola Jula Paré"}},
      {"tipo":"text","dados":{"content":"Márcio Monzilar Corezomaé – Ano de 2019"}},
      {"tipo":"text","dados":{"content":"Foto 75 – Pequeno córrego na aldeia Cachoeirinha, território Balatiponé/Umutina."}},
      {"tipo":"text","dados":{"content":"Márcio Monzilar Corezomaé – Ano de 2018"}},
      {"tipo":"text","dados":{"content":"Foto 76 – Aula de campo na aldeia Bakalana, território Balatiponé/Umutina."}},
      {"tipo":"text","dados":{"content":"Márcio Monzilar Corezomaé – Ano de 2018"}},
      {"tipo":"text","dados":{"content":"Foto 77 – Vista Frontal da antiga escola Otaviano Calmon, antiga escola da aldeia Umutina."}},
      {"tipo":"text","dados":{"content":"Márcio Monzilar Corezomaé – Ano de 2019"}},
      {"tipo":"text","dados":{"content":"Foto 78 – Vista frontal da Casa Grande, antiga construção feita para abrigar o chefe de Posto e sua família."}},
      {"tipo":"text","dados":{"content":"Márcio Monzilar Corezomaé – Ano de 2019"}},
      {"tipo":"text","dados":{"content":"Foto 79 – Crianças Balatiponé/Umutina trajados para apresentação cultural na escola Jula Paré."}},
      {"tipo":"text","dados":{"content":"Márcio Monzilar Corezomaé – Ano de 2018"}},
      {"tipo":"text","dados":{"content":"Foto 80 – Criança Balatiponé/Umutina com seu Arco e Flecha."}},
      {"tipo":"text","dados":{"content":"João Mario Adrião – Ano de 2016"}},
      {"tipo":"text","dados":{"content":"Foto 81- Criança Balatiponé/Umutina com seu Arco e Flecha."}},
      {"tipo":"text","dados":{"content":"João Mario Adrião – Ano de 2016"}},
      {"tipo":"text","dados":{"content":"Foto 82 – Jovens Balatiponé/Umutina durante apresentação Cultural."}},
      {"tipo":"text","dados":{"content":"João Mario Adrião – Ano de 2016"}},
      {"tipo":"text","dados":{"content":"Foto 83- Criança Balatiponé/Umutina com seu Arco e Flecha."}},
      {"tipo":"text","dados":{"content":"João Mario Adrião – Ano de 2016"}},
      {"tipo":"text","dados":{"content":"Foto 84- Aula de campo na aldeia Cachoeirinha, território Balatiponé/Umutina."}},
      {"tipo":"text","dados":{"content":"Márcio Monzilar – Ano de 2018"}},
      {"tipo":"text","dados":{"content":"Foto 85- Jovens Balatiponé/Umutina durante apresentação cultural."}},
      {"tipo":"text","dados":{"content":"Márcio Monzilar Corezomaé – Ano de 2019"}},
      {"tipo":"text","dados":{"content":"Foto 86 – Jovens guerreiros Balatiponé/Umutina."}},
      {"tipo":"text","dados":{"content":"João Mario Adrião – Ano de 2016"}},
      {"tipo":"text","dados":{"content":"Foto 87- Casa na Aldeia Boropo, território Balatiponé/Umutina"}},
      {"tipo":"text","dados":{"content":"Eliane Monzilar Boroponepá – Ano de 2019"}},
      {"tipo":"text","dados":{"content":"Foto 88- Estrada que leva até a Aldeia Boropo."}},
      {"tipo":"text","dados":{"content":"Eliane Monzilar Boroponepá – Ano de 2019"}},
      {"tipo":"text","dados":{"content":"Foto 89- Criança da Aldeia Uapo, território Balatiponé/Umutina"}},
      {"tipo":"text","dados":{"content":"Jéssica Apodonepá – Ano de 2019"}},
      {"tipo":"text","dados":{"content":"Foto 90- Alunos da Escola Jula Paré, tirando muda de banana para novo plantio."}},
      {"tipo":"text","dados":{"content":"Márcio Monzilar Corezomaé – Ano de 2019"}},
      {"tipo":"text","dados":{"content":"Foto 91- Jogos indígenas na Aldeia Umutina, corrida infantil feminino."}},
      {"tipo":"text","dados":{"content":"Márcio Monzilar Corezomaé – Ano de 2019"}},
      {"tipo":"text","dados":{"content":"Foto 92- Criança Balatiponé/Umutina na pesca do timbó."}},
      {"tipo":"text","dados":{"content":"João Mario Adrião – Ano de 2018"}},
      {"tipo":"text","dados":{"content":"Foto 93- Moradia na Aldeia Boropo."}},
      {"tipo":"text","dados":{"content":"Edgar Monzilar – Ano de 2019"}},
      {"tipo":"text","dados":{"content":"Foto 94- Margens do Rio Paraguai, na Aldeia Barreiro Território Balatiponé/Umutina"}},
      {"tipo":"text","dados":{"content":"Márcio Monzilar Corezomaé – Ano de 2018"}},
      {"tipo":"text","dados":{"content":"Foto 95 – Margens do Rio Paraguai, na Aldeia Barreiro Território Balatiponé/Umutina"}},
      {"tipo":"text","dados":{"content":"Márcio Monzilar Corezomaé – Ano de 2018"}},
      {"tipo":"text","dados":{"content":"Foto 96 – Alunos da Escola Jula Paré, durante Oficina de Matemática"}},
      {"tipo":"text","dados":{"content":"Márcio Monzilar Corezomaé – Ano de 2018"}},
      {"tipo":"text","dados":{"content":"Foto 97- Aluna da Escola Jula Paré participando da Oficina de Ciências"}},
      {"tipo":"text","dados":{"content":"Osvaldo Monzilar Corezomaé – Ano de 2018"}},
      {"tipo":"text","dados":{"content":"Foto 98- Pintura Corporal masculina do povo Balatiponé/Umutina"}},
      {"tipo":"text","dados":{"content":"João Mario Adrião – Ano de 2016"}},
      {"tipo":"text","dados":{"content":"Foto 99- Fundos da antiga Escola Otaviano Calmon."}},
      {"tipo":"text","dados":{"content":"Márcio Monzilar Corezomaé – Ano de 2019"}},
      {"tipo":"text","dados":{"content":"Foto 100- Vista lateral da casa grande."}},
      {"tipo":"text","dados":{"content":"Márcio Monzilar Corezomaé – Ano de 2019"}},
      {"tipo":"text","dados":{"content":"Foto 101- Pintura na parede da Casa Grande"}},
      {"tipo":"text","dados":{"content":"Márcio Monzilar Corezomaé – Ano de 2019"}},
      {"tipo":"text","dados":{"content":"Foto 102- Pintura na parede da Casa Grande"}},
      {"tipo":"text","dados":{"content":"Márcio Monzilar Corezomaé – Ano de 2019"}},
      {"tipo":"text","dados":{"content":"Foto 103- Pintura na parede da Casa Grande"}},
      {"tipo":"text","dados":{"content":"Márcio Monzilar Corezomaé – Ano de 2019"}},
      {"tipo":"text","dados":{"content":"Foto 104- Pintura na parede da Casa Grande"}},
      {"tipo":"text","dados":{"content":"Márcio Monzilar Corezomaé – Ano de 2019"}},
      {"tipo":"text","dados":{"content":"Foto 104- Roça de toco na Aldeia Boropo."}},
      {"tipo":"text","dados":{"content":"Eliane Monzilar Boroponepá – Ano de 2019"}},
      {"tipo":"text","dados":{"content":"Foto 106- Criança da Aldeia Boropo colhendo batata doce."}},
      {"tipo":"text","dados":{"content":"Eliane Monzilar Boroponepá – Ano de 2019"}},
      {"tipo":"text","dados":{"content":"Foto 107- Rio Paraguai próximo a Aldeia Katamã"}},
      {"tipo":"text","dados":{"content":"Sheila Tahenna Amajunepá – Ano de 2019"}},
      {"tipo":"text","dados":{"content":"Foto 108- Criança Balatiponé/Umutina adornado para apresentação Cultural."}},
      {"tipo":"text","dados":{"content":"João Mario Adrião – Ano de 2016"}},
      {"tipo":"text","dados":{"content":"Foto 111- Pintura Corporal do Povo Balatiponé/Umutina."}},
      {"tipo":"text","dados":{"content":"João Mário Adrião – Ano de 2016"}},
      {"tipo":"text","dados":{"content":"Foto 112- Pescaria de timbó na baia grande, Aldeia Umutina."}},
      {"tipo":"text","dados":{"content":"João Mário Adrião – Ano de 2016"}},
      {"tipo":"text","dados":{"content":"Foto 113- Pintura Corporal masculina, do Povo Umutina."}},
      {"tipo":"text","dados":{"content":"João Mário Adrião – Ano de 2016"}},
      {"tipo":"text","dados":{"content":"*Fotos inseridas de Alessandra Carvalho para complementar o trabalho."}},
      {"tipo":"text","dados":{"content":"*Textos adaptados da Exposição Presencial na Casa Borges de 2019 e atualizados em 29 de setembro de 2019 pela equipe de Edição do projeto de Extensão da Universidade do Estado de Mato Grosso."}},
    ]
  },
  {
    titulo: 'BARRA DO BUGRES: NATUREZA, HISTÓRIA E CULTURA.',
    slug: 'barra-do-bugres',
    descricao_curta: 'Exposição que retrata a diversidade natural e cultural de Barra do Bugres.',
    imagem_capa: '/exposicoes/virtuais/cartaz171.jpg',
    publicado: true,
    ordem: 4,
    autor: 'Alessandra Ribeiro de Carvalho',
    secoes: [
      { tipo: 'image', dados: { src: '/exposicoes/barra-do-bugres/cartaz17.jpg', alt: 'Barra do Bugres', caption: 'Capa da exposição' } },
      { tipo: 'text', dados: { content: 'Exposição que retrata a diversidade natural e cultural de Barra do Bugres, com registros históricos e relatos locais.' } },
      { tipo: 'subtitle', dados: { content: 'PATRIMÔNIO NATURAL' } },
      { tipo: 'text', dados: { content: 'Barra do Bugres tem uma grande biodiversidade por localizar-se numa zona de transição entre a bacia hidrográfica Amazônica e Platina, com rios piscosos – como rio Paraguai, Sepotuba e Bugres – e entre a Planície Serrana Mato-grossense, com cavernas, formações rochosas, inscrições rupestres, fauna e flora exuberantes, em especial os animais silvestres e as aves.' } },
      { tipo: 'subtitle', dados: { content: 'PATRIMÔNIO HISTÓRICO E CULTURAL' } },
      { tipo: 'text', dados: { content: 'A cidade de Barra do Bugres possui um rico patrimônio histórico e cultural, com construções antigas, festas tradicionais, culinária regional e manifestações artísticas que refletem a diversidade étnica de sua população.' } },
    ]
  },
  {
    titulo: 'COMUNIDADES QUILOMBOLAS DE BARRA DO BUGRES: MEMÓRIAS, SABERES E FAZERES.',
    slug: 'quilombos',
    descricao_curta: 'Memórias, saberes e fazeres das comunidades quilombolas de Barra do Bugres.',
    imagem_capa: '/exposicoes/virtuais/foto22.jpg',
    publicado: true,
    ordem: 5,
    autor: 'Alessandra Ribeiro de Carvalho',
    secoes: [
      { tipo: 'image', dados: { src: '/exposicoes/quilombos/foto22.jpg', alt: 'Comunidades Quilombolas', caption: 'Capa da exposição' } },
      { tipo: 'text', dados: { content: 'As comunidades quilombolas de Barra do Bugres guardam memórias, saberes e fazeres que resistem ao tempo. Esta exposição apresenta aspectos da história, cultura e cotidiano desses grupos.' } },
      { tipo: 'subtitle', dados: { content: 'HISTÓRIA E LUTA PELA TERRA' } },
      { tipo: 'text', dados: { content: 'As comunidades quilombolas de Barra do Bugres são formadas por descendentes de africanos escravizados que construíram seus quilombos na região, resistindo à opressão e preservando suas tradições culturais ao longo de gerações.' } },
      { tipo: 'subtitle', dados: { content: 'CULTURA E TRADIÇÕES' } },
      { tipo: 'text', dados: { content: 'A cultura quilombola se manifesta através da música, dança, culinária, religiosidade e artesanato. As festas religiosas, a capoeira e o uso de plantas medicinais são algumas das tradições mantidas vivas por essas comunidades.' } },
    ]
  },
  {
    titulo: 'ESPECIAL MULHERES',
    slug: 'mulheres',
    descricao_curta: 'Homenagem às mulheres que contribuíram para a história e cultura local.',
    imagem_capa: '/exposicoes/virtuais/foto1.png',
    publicado: true,
    ordem: 6,
    secoes: [
      { tipo: 'image', dados: { src: '/exposicoes/mulheres/foto1.png', alt: 'Especial Mulheres', caption: 'Capa da exposição' } },
      { tipo: 'text', dados: { content: 'Esta exposição especial homenageia mulheres que contribuíram significativamente para a história, cultura e desenvolvimento da região de Barra do Bugres. Suas histórias de vida são testemunhos de força, resiliência e dedicação.' } },
      { tipo: 'subtitle', dados: { content: 'MULHERES QUE FIZERAM HISTÓRIA' } },
      { tipo: 'text', dados: { content: 'Cada retrato e biografia apresentados nesta exposição conta a história de uma mulher que, com seu trabalho e dedicação, deixou um legado importante para a comunidade.' } },
    ]
  },
]

// --- ARTISTAS ---

const ARTISTAS = [
  {
    nome: 'Luis Carlos Moura',
    slug: 'luis',
    foto_url: '/exposicoes/artistas/Luis.jpeg',
    publicado: true,
    ordem: 1,
    secoes: [
      { tipo: 'image', dados: { src: '/exposicoes/artistas/Luis.jpeg', alt: 'Luis Carlos Moura', caption: 'Retrato' } },
      { tipo: 'subtitle', dados: { content: 'Biografia' } },
      { tipo: 'text', dados: { content: 'Artista tangaraense, vive no mundo do silêncio, em que seus olhos são a sua audição e suas mãos são o seu dizer. Expressa sua arte em telas, desenhos e esculturas para mostrar as belezas da nossa terra. As cores vibrantes representam a energia que essa terra possui.' } },
      { tipo: 'text', dados: { content: 'A arte de desenhar teve início na juventude, forma de acalmar as angústias causadas pela falta da audição. Com o tempo, ampliou habilidades para pintura em tela e escultura em madeira. Os trabalhos são realizados no lar e expostos em redes sociais, com apoio da família, amigos e professores.' } },
      { tipo: 'subtitle', dados: { content: 'Obras' } },
      { tipo: 'image', dados: { src: '/exposicoes/artistas/Luis/foto1.jpeg', alt: 'Obra 1', caption: '' } },
      { tipo: 'image', dados: { src: '/exposicoes/artistas/Luis/foto4.jpg', alt: 'Obra 4', caption: '' } },
      { tipo: 'image', dados: { src: '/exposicoes/artistas/Luis/foto8.jpg', alt: 'Obra 8', caption: '' } },
      { tipo: 'image', dados: { src: '/exposicoes/artistas/Luis/foto14.jpg', alt: 'Obra 14', caption: '' } },
    ]
  },
  {
    nome: 'Francisco de Assis',
    slug: 'francisco',
    foto_url: '/exposicoes/artistas/Francisco.jpg',
    publicado: true,
    ordem: 2,
    secoes: [
      { tipo: 'image', dados: { src: '/exposicoes/artistas/Francisco.jpg', alt: 'Francisco de Assis', caption: 'Retrato' } },
      { tipo: 'subtitle', dados: { content: 'Biografia' } },
      { tipo: 'text', dados: { content: 'Natural de Condado (PB), reside em Cuiabá desde 2005. Arquiteto e urbanista, pós-graduado em Sistema Viário e Mobilidade Urbana e em Arquitetura e Arte Sacra. Atua com projetos, desenhos, pinturas e xilogravuras. Série iniciada em 2014 registra aspectos afetivos do sertão nordestino.' } },
      { tipo: 'subtitle', dados: { content: 'Obras' } },
      { tipo: 'image', dados: { src: '/exposicoes/artistas/Francisco/foto2.jpg', alt: 'Macambira – técnica mista sobre papel', caption: '' } },
      { tipo: 'image', dados: { src: '/exposicoes/artistas/Francisco/foto3.jpg', alt: 'Casas e Jatobás – acrílico sobre papel', caption: '' } },
      { tipo: 'image', dados: { src: '/exposicoes/artistas/Francisco/foto8.jpg', alt: 'Açude Condado – acrílico sobre papel', caption: '' } },
    ]
  },
  {
    nome: 'Claudyo Casares',
    slug: 'claudyo',
    foto_url: '/exposicoes/artistas/Claudyo.jpg',
    publicado: true,
    ordem: 3,
    secoes: [
      { tipo: 'image', dados: { src: '/exposicoes/artistas/Claudyo.jpg', alt: 'Claudyo Casares', caption: 'Retrato' } },
      { tipo: 'subtitle', dados: { content: 'Biografia' } },
      { tipo: 'text', dados: { content: 'Artista visual nascido em Barra do Bugres – MT. Suas obras exploram as tradições culturais mato-grossenses, a natureza do cerrado e o universo indígena, utilizando diversas técnicas como pintura em tela, aquarela e desenho.' } },
      { tipo: 'subtitle', dados: { content: 'Obras' } },
      { tipo: 'image', dados: { src: '/exposicoes/artistas/Claudyo/foto1.jpeg', alt: 'Obra 1', caption: '' } },
    ]
  },
  {
    nome: 'Carlos Valeriano',
    slug: 'carlos',
    foto_url: '/exposicoes/artistas/Carlos.jpeg',
    publicado: true,
    ordem: 4,
    secoes: [
      { tipo: 'image', dados: { src: '/exposicoes/artistas/Carlos.jpeg', alt: 'Carlos Valeriano', caption: 'Retrato' } },
      { tipo: 'subtitle', dados: { content: 'Biografia' } },
      { tipo: 'text', dados: { content: 'Artista plástico e professor de artes, Carlos Valeriano dedica-se à pintura e ao ensino de técnicas artísticas. Suas obras retratam paisagens e cenas do cotidiano mato-grossense.' } },
      { tipo: 'subtitle', dados: { content: 'Obras' } },
    ]
  },
  {
    nome: 'Luis Borges',
    slug: 'luisb',
    foto_url: '/exposicoes/artistas/Luisb.jpeg',
    publicado: true,
    ordem: 5,
    secoes: [
      { tipo: 'image', dados: { src: '/exposicoes/artistas/Luisb.jpeg', alt: 'Luis Borges', caption: 'Retrato' } },
      { tipo: 'subtitle', dados: { content: 'Biografia' } },
      { tipo: 'text', dados: { content: 'Luis Borges é artista visual radicado em Barra do Bugres. Suas criações refletem a vivência no interior de Mato Grosso, com forte influência da natureza local e das tradições ribeirinhas.' } },
      { tipo: 'subtitle', dados: { content: 'Obras' } },
    ]
  },
  {
    nome: 'Maninho',
    slug: 'maninho',
    foto_url: '/exposicoes/artistas/Maninho.jpeg',
    publicado: true,
    ordem: 6,
    secoes: [
      { tipo: 'image', dados: { src: '/exposicoes/artistas/Maninho.jpeg', alt: 'Maninho', caption: 'Retrato' } },
      { tipo: 'subtitle', dados: { content: 'Biografia' } },
      { tipo: 'text', dados: { content: 'Artista popular conhecido como Maninho, dedica-se à escultura e artesanato utilizando materiais naturais da região. Suas peças representam a fauna e flora do cerrado mato-grossense.' } },
      { tipo: 'subtitle', dados: { content: 'Obras' } },
    ]
  },
  {
    nome: 'Judite Guimarães',
    slug: 'judite',
    foto_url: '/exposicoes/artistas/Judite.jpeg',
    publicado: true,
    ordem: 7,
    secoes: [
      { tipo: 'image', dados: { src: '/exposicoes/artistas/Judite.jpeg', alt: 'Judite Guimarães', caption: 'Retrato' } },
      { tipo: 'subtitle', dados: { content: 'Obras' } },
    ]
  },
  {
    nome: 'João Vicente',
    slug: 'joao',
    foto_url: '/exposicoes/artistas/Joao.jpg',
    publicado: true,
    ordem: 8,
    secoes: [
      { tipo: 'image', dados: { src: '/exposicoes/artistas/Joao.jpg', alt: 'João Vicente', caption: 'Retrato' } },
      { tipo: 'subtitle', dados: { content: 'Biografia' } },
      { tipo: 'text', dados: { content: 'João Vicente é artista visual que trabalha com fotografia e pintura. Seus trabalhos documentam a paisagem e o cotidiano de Barra do Bugres e região.' } },
      { tipo: 'subtitle', dados: { content: 'Obras' } },
    ]
  },
]

async function main() {
  console.log('Iniciando seed de exposições virtuais...')

  let artistasExpoId = null

  for (const expo of EXPOSICOES) {
    const { secoes, ...expoData } = expo

    const { data: inserted, error } = await supabase
      .from('exposicoes_virtuais')
      .insert(expoData)
      .select('id, slug')
      .single()

    if (error) {
      console.error(`Erro ao inserir "${expo.titulo}":`, error.message)
      continue
    }

    console.log(`  ✓ Exposição "${expo.titulo}" (id: ${inserted.id})`)

    if (expo.slug === 'artistas') {
      artistasExpoId = inserted.id
    }

    if (secoes.length > 0) {
      const rows = secoes.map((s, i) => ({
        exposicao_id: inserted.id,
        tipo: s.tipo,
        dados: s.dados,
        ordem: i,
      }))

      const { error: secError } = await supabase
        .from('exposicoes_virtuais_secoes')
        .insert(rows)

      if (secError) {
        console.error(`  ✗ Erro nas seções de "${expo.titulo}":`, secError.message)
      } else {
        console.log(`    → ${rows.length} seções inseridas`)
      }
    }
  }

  // --- Artistas ---
  if (!artistasExpoId) {
    console.error('Exposição "artistas" não encontrada. Pulando artistas.')
    return
  }

  console.log('\nInserindo artistas...')

  for (const artista of ARTISTAS) {
    const { secoes, ...artistaData } = artista

    const { data: inserted, error } = await supabase
      .from('artistas_exposicao')
      .insert({ ...artistaData, exposicao_id: artistasExpoId })
      .select('id')
      .single()

    if (error) {
      console.error(`  Erro ao inserir artista "${artista.nome}":`, error.message)
      continue
    }

    console.log(`  ✓ Artista "${artista.nome}" (id: ${inserted.id})`)

    if (secoes.length > 0) {
      const rows = secoes.map((s, i) => ({
        artista_id: inserted.id,
        tipo: s.tipo,
        dados: s.dados,
        ordem: i,
      }))

      const { error: secError } = await supabase
        .from('artistas_exposicao_secoes')
        .insert(rows)

      if (secError) {
        console.error(`    ✗ Erro nas seções de "${artista.nome}":`, secError.message)
      } else {
        console.log(`    → ${rows.length} seções inseridas`)
      }
    }
  }

  console.log('\nSeed concluído com sucesso!')
}

main().catch((err) => {
  console.error('Erro fatal:', err)
  process.exit(1)
})
