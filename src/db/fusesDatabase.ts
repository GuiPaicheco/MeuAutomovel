import { FuseItem } from '../domain/types';

export const FIESTA_FUSES: FuseItem[] = [
  // Compartimento do Motor
  { id: 'eng-1', number: 1, box_location: 'engine', rating_amps: 40, color_code: '#EAB308', circuit_name: 'Módulo de freio ABS/ESP (Bomba)', description: 'Protege a bomba hidráulica do sistema antitravamento de freios e controle de estabilidade.' },
  { id: 'eng-2', number: 2, box_location: 'engine', rating_amps: 30, color_code: '#22C55E', circuit_name: 'Válvula do módulo ABS/ESP', description: 'Protege as válvulas solenoides de controle do ABS/ESP.' },
  { id: 'eng-3', number: 3, box_location: 'engine', rating_amps: 60, color_code: '#3B82F6', circuit_name: 'Ventoinha do radiador (Alta velocidade)', description: 'Eletroventilador de arrefecimento do motor e condensador de ar-condicionado.' },
  { id: 'eng-4', number: 4, box_location: 'engine', rating_amps: 30, color_code: '#22C55E', circuit_name: 'Ventoinha do radiador (Baixa velocidade)', description: 'Primeiro estágio de acionamento do eletroventilador.' },
  { id: 'eng-5', number: 5, box_location: 'engine', rating_amps: 15, color_code: '#3B82F6', circuit_name: 'Bomba de combustível', description: 'Alimentação elétrica da bomba de combustível e sensor de nível no tanque.' },
  { id: 'eng-6', number: 6, box_location: 'engine', rating_amps: 20, color_code: '#EAB308', circuit_name: 'Módulo PCM / Injeção Eletrônica', description: 'Módulo de controle principal do motor (Powertrain Control Module).' },
  { id: 'eng-7', number: 7, box_location: 'engine', rating_amps: 15, color_code: '#3B82F6', circuit_name: 'Sistema de áudio (Rádio / SYNC)', description: 'Protege a central multimídia, rádio e conectividade Bluetooth SYNC.' },
  { id: 'eng-8', number: 8, box_location: 'engine', rating_amps: 10, color_code: '#EF4444', circuit_name: 'Bobinas de ignição e bicos injetores', description: 'Alimentação dos 4 bicos injetores e conjunto de bobinas de ignição.' },
  { id: 'eng-9', number: 9, box_location: 'engine', rating_amps: 15, color_code: '#3B82F6', circuit_name: 'Farol alto (Esquerdo e Direito)', description: 'Circuito dos faróis de longo alcance.' },
  { id: 'eng-10', number: 10, box_location: 'engine', rating_amps: 15, color_code: '#3B82F6', circuit_name: 'Farol de neblina dianteiro', description: 'Lâmpadas dos faróis auxiliares no para-choque dianteiro.' },
  { id: 'eng-11', number: 11, box_location: 'engine', rating_amps: 20, color_code: '#EAB308', circuit_name: 'Buzina do veículo', description: 'Acionamento da buzina no volante.' },
  { id: 'eng-12', number: 12, box_location: 'engine', rating_amps: 30, color_code: '#22C55E', circuit_name: 'Motor do limpador de para-brisa', description: 'Motorredutor dos braços do limpador dianteiro.' },
  { id: 'eng-13', number: 13, box_location: 'engine', rating_amps: 15, color_code: '#3B82F6', circuit_name: 'Compressor do Ar-Condicionado', description: 'Embreagem eletromagnética do compressor de A/C.' },
  { id: 'eng-14', number: 14, box_location: 'engine', rating_amps: 40, color_code: '#EAB308', circuit_name: 'Módulo da Transmissão TCM Powershift', description: 'Alimentação do módulo e atuadores elétricos do câmbio automático Powershift.' },
  { id: 'eng-15', number: 15, box_location: 'engine', rating_amps: 15, color_code: '#3B82F6', circuit_name: 'Sensores de oxigênio (Sondas Lambda)', description: 'Aquecedores das sondas lambda pré e pós catalisador.' },
  { id: 'eng-16', number: 16, box_location: 'engine', rating_amps: 10, color_code: '#EF4444', circuit_name: 'Luzes de ré e sensor de estacionamento', description: 'Interruptor de marcha a ré e aviso sonoro traseiro.' },
  { id: 'eng-17', number: 17, box_location: 'engine', rating_amps: 10, color_code: '#EF4444', circuit_name: 'Travamento elétrico das portas', description: 'Solenoides e travas elétricas centralizadas.' },
  { id: 'eng-18', number: 18, box_location: 'engine', rating_amps: 20, color_code: '#EAB308', circuit_name: 'Partida a frio / Aquecimento dos injetores', description: 'Sistema Ford Easy Start de aquecimento do etanol na partida.' },
  { id: 'eng-19', number: 19, box_location: 'engine', rating_amps: 30, color_code: '#22C55E', circuit_name: 'Desembaçador do vidro traseiro', description: 'Grade térmica de aquecimento do vidro traseiro.' },
  { id: 'eng-20', number: 20, box_location: 'engine', rating_amps: 15, color_code: '#3B82F6', circuit_name: 'Luzes de freio (Brake Light)', description: 'Interruptor do pedal de freio e lanternas traseiras de freio.' },
  { id: 'eng-21', number: 21, box_location: 'engine', rating_amps: 10, color_code: '#EF4444', circuit_name: 'Módulo de Carroceria (BCM)', description: 'Central eletrônica de conveniência interna.' },
  { id: 'eng-22', number: 22, box_location: 'engine', rating_amps: 20, color_code: '#EAB308', circuit_name: 'Tomada 12V / Acendedor de cigarros', description: 'Tomada de energia auxiliar do console central.' },
  { id: 'eng-23', number: 23, box_location: 'engine', rating_amps: 10, color_code: '#EF4444', circuit_name: 'Painel de instrumentos / Imobilizador PATS', description: 'Quadro de instrumentos e antena receptora da chave codificada.' },

  // Compartimento Interno (Atrás do Porta-Luvas)
  { id: 'cab-1', number: 1, box_location: 'cabin', rating_amps: 7.5, color_code: '#9333EA', circuit_name: 'Módulo de Airbag SRS', description: 'Módulo de controle e sensores de colisão dos airbags.' },
  { id: 'cab-2', number: 2, box_location: 'cabin', rating_amps: 10, color_code: '#EF4444', circuit_name: 'Iluminação interna / Luz de teto', description: 'Lâmpadas de cortesia do teto, porta-luvas e porta-malas.' },
  { id: 'cab-3', number: 3, box_location: 'cabin', rating_amps: 25, color_code: '#F97316', circuit_name: 'Vidros elétricos dianteiros', description: 'Motores dos elevadores de vidro dianteiros com sistema one-touch.' },
  { id: 'cab-4', number: 4, box_location: 'cabin', rating_amps: 25, color_code: '#F97316', circuit_name: 'Vidros elétricos traseiros', description: 'Motores dos elevadores de vidro traseiros das 5 portas.' },
  { id: 'cab-5', number: 5, box_location: 'cabin', rating_amps: 10, color_code: '#EF4444', circuit_name: 'Espelhos retrovisores elétricos', description: 'Motores de regulagem dos retrovisores externos.' },
  { id: 'cab-6', number: 6, box_location: 'cabin', rating_amps: 15, color_code: '#3B82F6', circuit_name: 'Limpador e lavador do vidro traseiro', description: 'Motor do limpador e bomba de água do vidro traseiro.' },
  { id: 'cab-7', number: 7, box_location: 'cabin', rating_amps: 20, color_code: '#EAB308', circuit_name: 'Ventilador interno do ar-condicionado', description: 'Ventoinha do painel para ventilação e climatização.' },
  { id: 'cab-8', number: 8, box_location: 'cabin', rating_amps: 5, color_code: '#EC4899', circuit_name: 'Conector de diagnóstico OBD-II', description: 'Alimentação do conector de rastreamento e scanner automotivo.' },
  { id: 'cab-9', number: 9, box_location: 'cabin', rating_amps: 15, color_code: '#3B82F6', circuit_name: 'Luzes de seta e pisca-alerta', description: 'Relé e lâmpadas dos indicadores de direção dianteiros, laterais e traseiros.' },

  // Bateria (Alta Corrente)
  { id: 'bat-1', number: 1, box_location: 'battery', rating_amps: 150, color_code: '#64748B', circuit_name: 'Alternador de carga', description: 'Cabo principal de recarga gerada pelo alternador do motor.' },
  { id: 'bat-2', number: 2, box_location: 'battery', rating_amps: 80, color_code: '#64748B', circuit_name: 'Direção Elétrica (EPAS)', description: 'Motor elétrico da coluna de assistência de direção hidráulica/elétrica.' },
  { id: 'bat-3', number: 3, box_location: 'battery', rating_amps: 60, color_code: '#64748B', circuit_name: 'Alimentação central do habitáculo', description: 'Barramento principal para a central elétrica interna.' },
];
