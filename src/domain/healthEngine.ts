import { HealthCategory, HealthStatus, MaintenanceItem, TireRecord, VehicleAlert } from './types';

export interface HealthCardItem {
  id: HealthCategory;
  name: string;
  status: HealthStatus;
  details: string;
  icon: string;
  badge_color: 'green' | 'amber' | 'red';
}

export function evaluateVehicleHealth(
  maintenanceItems: MaintenanceItem[],
  tires: TireRecord[] = [],
  alerts: VehicleAlert[] = []
): HealthCardItem[] {
  // Helper to get status from a list of maintenance items
  const getItemStatus = (names: string[]): HealthStatus => {
    const matched = maintenanceItems.filter(item => 
      names.some(n => item.name.toLowerCase().includes(n.toLowerCase()))
    );
    if (matched.some(m => m.status === 'atrasada')) return 'URGENTE';
    if (matched.some(m => m.status === 'atencao' || m.progress_percent >= 80)) return 'ATENÇÃO';
    return 'OK';
  };

  // 1. Motor
  const motorStatus = getItemStatus(['filtro de ar', 'velas', 'correia']);

  // 2. Óleo
  const oleoStatus = getItemStatus(['óleo do motor', 'filtro de óleo']);

  // 3. Arrefecimento
  const arrefecimentoStatus = getItemStatus(['arrefecimento', 'aditivo']);

  // 4. Freios
  const freiosStatus = getItemStatus(['fluido de freio', 'pastilha']);

  // 5. Pneus
  let pneusStatus: HealthStatus = getItemStatus(['calibração', 'alinhamento']);
  if (tires.some(t => t.tread_depth_mm < 2.0)) {
    pneusStatus = 'URGENTE';
  } else if (tires.some(t => t.tread_depth_mm <= 3.0 || t.last_psi_measured < 26)) {
    pneusStatus = 'ATENÇÃO';
  }

  // 6. Bateria
  const bateriaStatus = getItemStatus(['bateria', 'sistema elétrico']);

  // 7. Transmissão (Ford Powershift / Manual)
  const transmissaoStatus = getItemStatus(['transmissão', 'câmbio', 'fluido da transmissão']);

  // 8. Iluminação
  const iluminacaoStatus = getItemStatus(['lâmpada', 'farol', 'iluminação']);

  const getBadgeColor = (status: HealthStatus): 'green' | 'amber' | 'red' => {
    switch (status) {
      case 'OK': return 'green';
      case 'ATENÇÃO': return 'amber';
      case 'URGENTE': return 'red';
    }
  };

  return [
    { id: 'motor', name: 'Motor', status: motorStatus, details: motorStatus === 'OK' ? 'Funcionamento perfeito' : 'Revisão sugerida', icon: 'Cpu', badge_color: getBadgeColor(motorStatus) },
    { id: 'oleo', name: 'Óleo', status: oleoStatus, details: oleoStatus === 'OK' ? 'Nível e validade OK' : 'Revisão em 1.440 km', icon: 'Droplet', badge_color: getBadgeColor(oleoStatus) },
    { id: 'arrefecimento', name: 'Arrefecimento', status: arrefecimentoStatus, details: arrefecimentoStatus === 'OK' ? 'Nível e aditivo OK' : 'Completar reservatório', icon: 'Thermometer', badge_color: getBadgeColor(arrefecimentoStatus) },
    { id: 'freios', name: 'Freios', status: freiosStatus, details: freiosStatus === 'OK' ? 'Pastilhas e fluido OK' : 'Verificar espessura', icon: 'Disc', badge_color: getBadgeColor(freiosStatus) },
    { id: 'pneus', name: 'Pneus', status: pneusStatus, details: pneusStatus === 'OK' ? 'Calibragem e sulcos OK' : 'Conferir calibragem', icon: 'CircleDot', badge_color: getBadgeColor(pneusStatus) },
    { id: 'bateria', name: 'Bateria', status: bateriaStatus, details: bateriaStatus === 'OK' ? 'Carga e terminais OK' : 'Verificar voltagem', icon: 'Zap', badge_color: getBadgeColor(bateriaStatus) },
    { id: 'transmissao', name: 'Transmissão', status: transmissaoStatus, details: transmissaoStatus === 'OK' ? 'Powershift operando suave' : 'Verificar embreagem', icon: 'Gauge', badge_color: getBadgeColor(transmissaoStatus) },
    { id: 'iluminacao', name: 'Iluminação', status: iluminacaoStatus, details: iluminacaoStatus === 'OK' ? 'Faróis e lanternas 100%' : 'Lâmpada pendente', icon: 'Sun', badge_color: getBadgeColor(iluminacaoStatus) },
  ];
}
