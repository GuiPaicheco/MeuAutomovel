import { DashboardLight } from '../domain/types';

export const FIESTA_DASHBOARD_LIGHTS: DashboardLight[] = [
  {
    id: 'oil-pressure',
    name: 'Pressão do Óleo do Motor',
    symbol_svg: 'Droplets',
    color: 'red',
    severity: 'URGENTE',
    meaning: 'Indica pressão de óleo perigosamente baixa no motor. Falta de lubrificação pode causar travamento e perda total do motor em poucos segundos.',
    action_recommended: 'Desligue o motor IMEDIATAMENTE em local seguro. Não tente dar a partida. Verifique o nível na vareta e complete se necessário.',
    can_continue_driving: false,
    when_to_stop: 'Pare o veículo imediatamente. Não continue rodando com esta luz acesa sob nenhuma hipótese.',
    manual_page: 34
  },
  {
    id: 'engine-temp',
    name: 'Superaquecimento do Motor / Líquido de Arrefecimento',
    symbol_svg: 'Thermometer',
    color: 'red',
    severity: 'URGENTE',
    meaning: 'A temperatura do líquido de arrefecimento ultrapassou o limite seguro de operação (risco de queima da junta do cabeçote ou empenamento).',
    action_recommended: 'Pare o carro com segurança, desligue o motor e aguarde esfriar por pelo menos 30 minutos antes de abrir o capô.',
    can_continue_driving: false,
    when_to_stop: 'Pare imediatamente. NUNCA abra a tampa do reservatório com o motor aquecido (risco de queimaduras graves por vapor).',
    manual_page: 35
  },
  {
    id: 'battery-charge',
    name: 'Sistema de Carga da Bateria / Alternador',
    symbol_svg: 'BatteryWarning',
    color: 'red',
    severity: 'URGENTE',
    meaning: 'O alternador não está gerando carga para alimentar o sistema elétrico e a bateria está sendo esgotada.',
    action_recommended: 'Desligue consumidores elétricos desnecessários (ar-condicionado, som, faróis de neblina) e dirija-se à autoelétrica mais próxima antes que a bateria se esgote por completo.',
    can_continue_driving: false,
    when_to_stop: 'O veículo pode desligar repentinamente quando a bateria descarregar. Pare em local seguro.',
    manual_page: 36
  },
  {
    id: 'brake-system',
    name: 'Sistema de Freio / Freio de Mão',
    symbol_svg: 'Disc',
    color: 'red',
    severity: 'URGENTE',
    meaning: 'Freio de estacionamento puxado ou nível de fluido de freio criticamente baixo no reservatório do cilindro mestre.',
    action_recommended: 'Se o freio de mão estiver totalmente solto e a luz permanecer acesa, verifique o nível do reservatório de fluido de freio DOT 4 LV.',
    can_continue_driving: false,
    when_to_stop: 'Se o pedal de freio apresentar curso longo, moleza ou baixa eficiência, pare e chame guincho.',
    manual_page: 37
  },
  {
    id: 'engine-check',
    name: 'Injeção Eletrônica / Luz da Injeção (Check Engine)',
    symbol_svg: 'AlertOctagon',
    color: 'amber',
    severity: 'ATENÇÃO',
    meaning: 'O módulo PCM detectou falha em um sensor, atuador, sonda lambda, catalisador ou sistema de emissões/combustível.',
    action_recommended: 'Se a luz estiver acesa fixa, você pode continuar dirigindo com cautela e agendar diagnóstico com scanner OBD-II. Se a luz estiver PISCANDO, reduza a aceleração imediatamente para não danificar o catalisador.',
    can_continue_driving: true,
    when_to_stop: 'Pare se a luz piscar intensamente acompanhada de engasgos fortes, perda severa de potência ou cheiro forte de queimado.',
    manual_page: 38
  },
  {
    id: 'transmission-warning',
    name: 'Transmissão Powershift em Alta Temperatura / Atenção',
    symbol_svg: 'Gauge',
    color: 'amber',
    severity: 'ATENÇÃO',
    meaning: 'A embreagem dupla da transmissão automática Powershift atingiu temperatura elevada (comum em engarrafamentos prolongados em subidas íngremes).',
    action_recommended: 'Coloque o câmbio em P ou N e deixe o motor em marcha lenta por alguns minutos para resfriamento dos atuadores.',
    can_continue_driving: true,
    when_to_stop: 'Se a mensagem "Transmission Malfunction" aparecer no mostrador, pare e aguarde esfriar.',
    manual_page: 42
  },
  {
    id: 'abs-system',
    name: 'Sistema Antitravamento de Freios (ABS)',
    symbol_svg: 'ShieldAlert',
    color: 'amber',
    severity: 'ATENÇÃO',
    meaning: 'O sistema antibloqueio de frenagem ABS foi desativado por falha em algum sensor de roda. Os freios convencionais continuam operando normalmente.',
    action_recommended: 'Dirija com maior distância de frenagem, especialmente em piso molhado, e faça o diagnóstico dos sensores de roda.',
    can_continue_driving: true,
    when_to_stop: 'Não é obrigatório parar imediatamente, mas evite frenagens bruscas de emergência.',
    manual_page: 39
  },
  {
    id: 'stability-control',
    name: 'Controle de Estabilidade e Tração (AdvanceTrac / ESP)',
    symbol_svg: 'Activity',
    color: 'amber',
    severity: 'INFORMATIVO',
    meaning: 'Piscando: o sistema está atuando ativamente para estabilizar o carro em curva ou piso escorregadio. Acesa fixa: sistema desativado ou com falha.',
    action_recommended: 'Mantenha as mãos firmes no volante e suavize a aceleração se estiver em piso escorregadio.',
    can_continue_driving: true,
    when_to_stop: 'Não impede o deslocamento seguro.',
    manual_page: 41
  },
  {
    id: 'fuel-reserve',
    name: 'Reserva de Combustível',
    symbol_svg: 'Fuel',
    color: 'amber',
    severity: 'ATENÇÃO',
    meaning: 'O nível de combustível atingiu aproximadamente 10% da capacidade total do tanque (~5 litros restantes).',
    action_recommended: 'Abasteça assim que possível. Evite rodar constantemente na reserva para proteger a bomba de combustível contra superaquecimento.',
    can_continue_driving: true,
    when_to_stop: 'Abasteça antes da autonomia zerar.',
    manual_page: 40
  },
  {
    id: 'headlights-high',
    name: 'Farol Alto Acionado',
    symbol_svg: 'Sun',
    color: 'blue',
    severity: 'INFORMATIVO',
    meaning: 'Faróis de longo alcance (luz alta) estão ativados.',
    action_recommended: 'Passe para luz baixa ao cruzar com outros veículos no sentido oposto ou ao seguir atrás de outro carro.',
    can_continue_driving: true,
    when_to_stop: 'Informativo regular de condução.',
    manual_page: 45
  }
];
