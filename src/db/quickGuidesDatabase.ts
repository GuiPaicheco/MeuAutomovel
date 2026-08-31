import { QuickGuide } from '../domain/types';

export const FIESTA_QUICK_GUIDES: QuickGuide[] = [
  {
    id: 'check-oil',
    title: 'Como verificar o nível de óleo',
    category: 'Manutenção',
    thumbnail_desc: 'Passo a passo para verificar corretamente na vareta.',
    icon: 'Droplet',
    tools_needed: ['Pano limpo ou papel toalha', 'Luvas de proteção'],
    location: 'Vareta com puxador amarelo na parte frontal do motor 1.6 TiVCT',
    steps: [
      'Estacione o carro em piso totalmente plano e nivelado.',
      'Desligue o motor e aguarde pelo menos 10 minutos para o óleo escorrer para o cárter.',
      'Abra o capô e localize a vareta medidora de óleo (puxador amarelo).',
      'Puxe a vareta e limpe toda a ponta com o pano limpo.',
      'Insira a vareta totalmente de volta no tubo até o fim e retire-a novamente.',
      'O nível de óleo deve estar entre as marcas MÍN e MÁX (ideal na metade superior).',
      'Se estiver perto ou abaixo do MÍN, adicione óleo com especificação SAE 5W-20 ou 5W-30 WSS-M2C948-B / WSS-M2C913-C aos poucos (cerca de 500 ml de cada vez) pelo bocal da tampa.'
    ],
    precautions: [
      'Nunca adicione óleo acima da marca MÁX (risco de sobrepressão e queima de óleo).',
      'Não toque no coletor de escape ou em peças quentes do motor.'
    ],
    when_not_to_do: [
      'Nunca meça com o motor ligado ou em aclives/declives acentuados.'
    ],
    manual_reference: 'Págs. 145-148 do Manual'
  },
  {
    id: 'coolant-check',
    title: 'Como completar o líquido de arrefecimento',
    category: 'Manutenção',
    thumbnail_desc: 'Procedimento e cuidados importantes com o reservatório.',
    icon: 'Thermometer',
    tools_needed: ['Líquido aditivo orgânico pronto para uso (ou 50% aditivo / 50% água desmineralizada)', 'Funil limpo', 'Pano'],
    location: 'Reservatório translúcido no lado esquerdo do compartimento do motor',
    steps: [
      'Certifique-se de que o motor esteja COMPLETAMENTE FRIO (mínimo 1 hora desligado).',
      'Verifique o nível visualmente pelas marcas laterais MIN e MAX do reservatório plástico.',
      'Com um pano cobrindo a tampa para proteção, gire a tampa lentamente no sentido anti-horário até o primeiro estágio para liberar eventual pressão residual.',
      'Retire a tampa totalmente e adicione a mistura correta de aditivo até a marca MAX.',
      'Recoloque a tampa e aperte firmemente até travar.'
    ],
    precautions: [
      'PERIGO DE QUEIMADURA: NUNCA abra a tampa do reservatório com o motor aquecido.',
      'Nunca utilize água pura da torneira (o cloro e minerais causam corrosão interna e calcificação).'
    ],
    when_not_to_do: [
      'Se o líquido estiver baixando com frequência, há vazamento no sistema (mangueiras, carcaça da válvula termostática ou radiador). Procure um mecânico.'
    ],
    manual_reference: 'Págs. 150-153 do Manual'
  },
  {
    id: 'change-headlight-bulb',
    title: 'Como trocar a lâmpada do farol',
    category: 'Manutenção',
    thumbnail_desc: 'Guia completo para troca de lâmpada H7/H1 sem danificar travas.',
    icon: 'Sun',
    tools_needed: ['Chave Torx T30', 'Lâmpada nova H7 (Luz baixa) ou H1 (Luz alta)', 'Luvas limpas'],
    location: 'Conjunto óptico dianteiro do Fiesta',
    steps: [
      'Desligue a ignição e todos os interruptores de faróis.',
      'Abra o capô e remova os 2 parafusos Torx T30 superiores que fixam o farol.',
      'Puxe delicadamente o bloco óptico para a frente para desencaixar a trava plástica inferior.',
      'Desconecte o plugue elétrico principal do farol.',
      'Remova a tampa de borracha de vedação traseira da lâmpada.',
      'Solte a presilha metálica de fixação e retire a lâmpada queimada.',
      'Insira a nova lâmpada sem tocar com as mãos no vidro de quartzo (a gordura dos dedos queima a lâmpada).',
      'Prenda a presilha, recoloque a borracha de vedação e reinstale o conjunto óptico.'
    ],
    precautions: [
      'Nunca segure o vidro da lâmpada halógena diretamente com os dedos.'
    ],
    when_not_to_do: [
      'Não utilize lâmpadas de potência superior a 55W (podem derreter o soquete e a fiação original).'
    ],
    manual_reference: 'Págs. 170-175 do Manual'
  },
  {
    id: 'change-air-filter',
    title: 'Como trocar o filtro de ar do motor',
    category: 'Manutenção',
    thumbnail_desc: 'Quando e como substituir o elemento filtrante.',
    icon: 'Wind',
    tools_needed: ['Chave Philips ou canhão 7mm', 'Elemento filtrante novo original', 'Pano seco'],
    location: 'Caixa de ar retangular localizada atrás da bateria',
    steps: [
      'Desligue o motor.',
      'Solte os 4 parafusos de retenção da tampa da caixa do filtro de ar.',
      'Levante a tampa com cuidado para não desconectar o duto de admissão.',
      'Retire o elemento filtrante usado e limpe o fundo da caixa com o pano seco (removendo poeira e folhas).',
      'Posicione o novo filtro de ar com a vedação de borracha perfeitamente encaixada na borda.',
      'Recoloque a tampa e aperte os parafusos de forma cruzada e uniforme.'
    ],
    precautions: [
      'Não utilize ar comprimido para "limpar" filtro velho, pois isso rompe os microporos do papel.'
    ],
    when_not_to_do: [
      'Nunca ligue o motor com o filtro de ar desmontado.'
    ],
    manual_reference: 'Pág. 152 do Manual'
  },
  {
    id: 'change-tire',
    title: 'Como trocar um pneu com segurança',
    category: 'Emergências',
    thumbnail_desc: 'Passo a passo seguro para substituição em emergência.',
    icon: 'CircleDot',
    tools_needed: ['Macaco original', 'Chave de roda 19mm', 'Triângulo de sinalização', 'Estepe calibrado'],
    location: 'Ferramentas e estepe acomodados sob o assoalho do porta-malas',
    steps: [
      'Estacione em piso plano, firme e longe do tráfego. Puxe o freio de mão com força e coloque o câmbio em "P".',
      'Ligue o pisca-alerta e posicione o triângulo a pelo menos 30 metros atrás do veículo.',
      'Pegue o estepe, o macaco e a chave de roda no porta-malas.',
      'Com o carro ainda no chão, afrouxe levemente os 4 parafusos da roda (1/2 volta) em sentido anti-horário.',
      'Posicione o macaco no entalhe reforçado sob a soleira correspondente à roda furada.',
      'Gire o macaco até que o pneu desencoste cerca de 3 cm do solo.',
      'Remova os parafusos, substitua a roda pelo estepe e rosqueie os parafusos manualmente.',
      'Abaixe o carro até o chão e dê o aperto final cruzado com a chave de roda.',
      'Guarde a roda danificada e ferramentas e calibre o estepe na primeira oportunidade (41 PSI).'
    ],
    precautions: [
      'NUNCA fique com nenhuma parte do corpo sob o veículo sustentado apenas pelo macaco.'
    ],
    when_not_to_do: [
      'Nunca realize a troca em pista inclinada ou em solo mole/arenoso sem base sólida.'
    ],
    manual_reference: 'Págs. 195-201 do Manual'
  },
  {
    id: 'reset-key',
    title: 'Como resetar e programar a chave / MyKey',
    category: 'Dicas',
    thumbnail_desc: 'Reprogramando controle remoto e configurando limites MyKey.',
    icon: 'Key',
    tools_needed: ['Chaves originais do veículo (Chave Mestre / Chave Reserva)'],
    location: 'Cilindro de ignição e tela do menu SYNC / Computador de bordo',
    steps: [
      'Para programar um novo telecomando: Insira a chave na ignição e gire da posição 0 para a posição II por 4 vezes em até 6 segundos.',
      'Retorne a chave para a posição 0. Um bipe sonoro confirmará que o modo de aprendizado foi ativado.',
      'Pressione qualquer botão no controle remoto novo em até 20 segundos. Um novo bipe confirmará o pareamento.',
      'Para gerenciar o MyKey (limite de velocidade em 130 km/h, bloqueio de rádio sem cinto): Acesse o menu "Configurações > MyKey" no display do painel usando os botões do volante com a Chave Administradora inserida.'
    ],
    precautions: [
      'Mantenha sempre pelo menos uma Chave Mestre (Admin) configurada para não perder o acesso às configurações avançadas.'
    ],
    when_not_to_do: [
      'Não tente programar se a bateria do veículo estiver com carga baixa.'
    ],
    manual_reference: 'Págs. 20-27 do Manual'
  }
];
