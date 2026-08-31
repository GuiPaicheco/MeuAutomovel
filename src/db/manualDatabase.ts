import { ManualSection } from '../domain/types';

export const FIESTA_MANUAL_SECTIONS: ManualSection[] = [
  {
    id: 'visao-geral',
    title: 'Visão Geral',
    slug: 'visao-geral',
    icon: 'Car',
    description: 'Conheça as dimensões, comandos, capacidades e recursos do seu New Fiesta Hatch.',
    page_range: 'Págs. 10 - 32',
    official_source_status: 'available',
    content: 'O Ford Fiesta 2014 Hatch 5 portas SE 1.6 TiVCT Flex alia motorização moderna de 16 válvulas com duplo comando variável (125/128 cv) e transmissão Powershift de dupla embreagem de 6 velocidades. Capacidade do tanque de combustível: 51,6 litros.',
    subsections: [
      {
        id: 'abertura-portas',
        title: 'Chaves e Travamento Central',
        page: 14,
        text: 'O controle remoto permite travar e destravar todas as 5 portas e a tampa do porta-malas. Pressione uma vez para destravar a porta do motorista e duas vezes em 3 segundos para destravar todas as portas.',
        warnings: ['Nunca deixe crianças desacompanhadas no interior do veículo.']
      },
      {
        id: 'capacidades-fluidos',
        title: 'Capacidades e Fluidos Oficiais',
        page: 28,
        text: 'Tanque de combustível: 51,6 Litros. Cárter do motor com filtro: 4,05 Litros (Óleo Motorcraft SAE 5W-20 ou 5W-30 com especificação WSS-M2C948-B / WSS-M2C913-C). Sistema de arrefecimento: 5,8 Litros (Aditivo orgânico 50% diluído).',
        warnings: ['Utilize sempre fluidos com as especificações exigidas pela montadora.']
      }
    ]
  },
  {
    id: 'painel-instrumentos',
    title: 'Painel de Instrumentos',
    slug: 'painel-instrumentos',
    icon: 'Gauge',
    description: 'Mostradores, computador de bordo, hodômetros e alertas sonoros do quadro de instrumentos.',
    page_range: 'Págs. 33 - 54',
    official_source_status: 'available',
    content: 'O quadro de instrumentos integra velocímetro analógico, tacômetro (conta-giros), indicador de nível de combustível com aviso de reserva aos 10%, mostrador digital multifunção com consumo médio, instantâneo, autonomia e velocidade média.',
    subsections: [
      {
        id: 'computador-bordo',
        title: 'Operação do Computador de Bordo',
        page: 38,
        text: 'Pressione o botão na ponta da alavanca de seta para alternar entre: Hodômetro parcial (Trip A/B), Autonomia restante (km), Consumo médio (km/L), Consumo instantâneo e Velocidade média. Para zerar uma métrica, mantenha o botão pressionado por 2 segundos.',
      },
      {
        id: 'indicador-marchas',
        title: 'Indicador de Marchas e Modo Sport',
        page: 44,
        text: 'No modo D (Drive), o painel exibe "D". Ao mover a alavanca para "S" (Sport), o painel exibe "S" e responde com trocas mais rápidas. Usando os botões laterais +/- na alavanca, assume o modo manual SelectShift (S1 a S6).',
      }
    ]
  },
  {
    id: 'manutencao-preventiva',
    title: 'Manutenção & Cuidados',
    slug: 'manutencao-preventiva',
    icon: 'Wrench',
    description: 'Planos de revisão periódica, trocas de filtros, fluidos, velas e verificações mecânicas.',
    page_range: 'Págs. 140 - 185',
    official_source_status: 'available',
    content: 'Revisões a cada 10.000 km ou 12 meses (o que ocorrer primeiro). Em condições de uso severo (trânsito pesado urbano, trajetos curtos abaixo de 8 km, estradas de terra), os intervalos de troca de óleo e filtros caem para 5.000 km ou 6 meses.',
    subsections: [
      {
        id: 'plano-oleo',
        title: 'Troca de Óleo e Filtro',
        page: 145,
        text: 'Substitua o óleo do motor e o elemento filtrante a cada 10.000 km ou 12 meses (Uso normal) ou 5.000 km / 6 meses (Uso severo). A verificação da vareta de óleo deve ser feita com motor nivelado e desligado há pelo menos 10 minutos.',
        warnings: ['Não opere o motor se o nível estiver abaixo da marca MÍN ou acima da marca MÁX.']
      },
      {
        id: 'filtro-ar-motor',
        title: 'Filtro de Ar e Filtro de Combustível',
        page: 152,
        text: 'Substitua o filtro de combustível externo a cada 10.000 km (ou a cada troca de óleo). Substitua o filtro de ar do motor a cada 20.000 km (ou 10.000 km em poeira).',
      },
      {
        id: 'velas-ignicao',
        title: 'Velas de Ignição',
        page: 160,
        text: 'Substitua o jogo de 4 velas de ignição a cada 40.000 km ou 3 anos. Utilize velas originais com folga recomendada entre eletrodos.',
      },
      {
        id: 'fluido-freio',
        title: 'Fluido de Freio DOT 4 LV',
        page: 165,
        text: 'Substitua o fluido de freio a cada 2 anos (24 meses) ou 40.000 km, independentemente da quilometragem, devido à absorção natural de umidade (higroscopia).',
        warnings: ['O fluido de freio é corrosivo para a pintura e tóxico. Lave imediatamente com água em caso de respingo.']
      }
    ]
  },
  {
    id: 'pneus-rodas',
    title: 'Pneus e Rodas',
    slug: 'pneus-rodas',
    icon: 'CircleDot',
    description: 'Tabela de calibragem oficial para o Fiesta 5P Automático, rodízio e especificações.',
    page_range: 'Págs. 190 - 208',
    official_source_status: 'available',
    content: 'Tabela de pressão de ar dos pneus para Ford Fiesta Hatch 5 portas 1.6 Automático (pneus 195/50 R16 ou 195/55 R15): Carga normal (até 3 pessoas): Dianteiros 31 PSI / Traseiros 26 PSI. Carga total (5 pessoas + bagagem): Dianteiros 35 PSI / Traseiros 41 PSI. Estepe: 41 PSI.',
    subsections: [
      {
        id: 'calibragem-tabela',
        title: 'Tabela de Calibragem Oficial',
        page: 195,
        text: 'Calibre os pneus semanalmente sempre com os pneus frios (antes de rodar 3 km). Carga normal: 31 PSI (Diant) / 26 PSI (Tras). Carga máxima: 35 PSI (Diant) / 41 PSI (Tras). Estepe: 41 PSI.',
      },
      {
        id: 'rodizio-pneus',
        title: 'Rodízio Periódico',
        page: 202,
        text: 'Realize o rodízio de pneus a cada 10.000 km em padrão paralelo (dianteiro esquerdo para traseiro esquerdo, etc.) para manter desgaste uniforme.',
      }
    ]
  },
  {
    id: 'fusiveis-reles',
    title: 'Fusíveis e Relés',
    slug: 'fusiveis-reles',
    icon: 'Zap',
    description: 'Localização das caixas de fusíveis (motor, interna e bateria) e tabelas de amperagem.',
    page_range: 'Págs. 120 - 139',
    official_source_status: 'available',
    content: 'A central do compartimento do motor fica ao lado da bateria. A central do compartimento dos passageiros fica atrás do porta-luvas. Nunca substitua um fusível por outro de amperagem maior ou arame.',
    subsections: [
      {
        id: 'acesso-porta-luvas',
        title: 'Como acessar a caixa interna de fusíveis',
        page: 124,
        text: 'Abra o porta-luvas, aperte as duas travas laterais para dentro e abaixe o compartimento completamente para ter acesso ao painel de fusíveis interno.',
      }
    ]
  },
  {
    id: 'emergencias',
    title: 'Emergências',
    slug: 'emergencias',
    icon: 'AlertTriangle',
    description: 'Procedimentos para pane elétrica, superaquecimento, troca de pneu furado e reboque.',
    page_range: 'Págs. 100 - 119',
    official_source_status: 'available',
    content: 'Em caso de pneu furado, posicione o macaco somente nos pontos reforçados com entalhe sob a soleira. Em caso de reboque, veículos com transmissão automática Powershift NÃO devem ser rebocados com as rodas dianteiras no chão por mais de 20 km ou acima de 50 km/h (preferencialmente usar guincho plataforma).',
    subsections: [
      {
        id: 'partida-auxiliar',
        title: 'Partida Auxiliar (Chupeta)',
        page: 110,
        text: 'Conecte o cabo positivo (+) no terminal positivo da bateria descarregada e depois no positivo da bateria doadora. Conecte o cabo negativo (-) no polo negativo da bateria doadora e a outra ponta em um ponto metálico não pintado do bloco do motor do Fiesta (evite ligar diretamente no polo negativo da bateria descarregada para evitar faíscas perto de gases da bateria).',
      }
    ]
  }
];
