import { MaintenanceItem, MaintenanceStatus } from './types';

export interface MaintenanceStatusResult {
  remaining_km: number;
  remaining_days: number;
  remaining_months: number;
  progress_percent: number;
  status: MaintenanceStatus;
  status_label: string;
  status_badge_color: 'green' | 'amber' | 'red' | 'blue';
  due_summary_text: string;
}

export function computeMaintenanceStatus(
  item: MaintenanceItem,
  currentKm: number,
  currentDate: Date = new Date(),
  isSevereUsage: boolean = false
): MaintenanceStatusResult {
  const intervalKm = isSevereUsage ? item.severe_interval_km : item.interval_km;
  const intervalMonths = isSevereUsage ? item.severe_interval_months : item.interval_months;

  const lastKm = item.last_odometer || 0;
  const kmDrivenSinceLast = Math.max(0, currentKm - lastKm);
  const remainingKm = intervalKm - kmDrivenSinceLast;

  // Calculate dates
  const lastDate = item.last_date ? new Date(item.last_date) : new Date();
  const nextDate = new Date(lastDate);
  nextDate.setMonth(nextDate.getMonth() + intervalMonths);

  const diffTime = nextDate.getTime() - currentDate.getTime();
  const remainingDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  const remainingMonths = Math.max(0, Math.ceil(remainingDays / 30));

  // Progress percentage (whichever is further progressed)
  const kmProgress = Math.min(100, Math.max(0, (kmDrivenSinceLast / intervalKm) * 100));
  
  const totalDaysInInterval = intervalMonths * 30;
  const daysPassed = totalDaysInInterval - remainingDays;
  const timeProgress = Math.min(100, Math.max(0, (daysPassed / totalDaysInInterval) * 100));

  const progressPercent = Math.round(Math.max(kmProgress, timeProgress));

  let status: MaintenanceStatus = 'em_dia';
  let status_label = 'EM DIA';
  let status_badge_color: 'green' | 'amber' | 'red' | 'blue' = 'green';

  if (remainingKm <= 0 || remainingDays <= 0) {
    status = 'atrasada';
    status_label = 'ATRASADA';
    status_badge_color = 'red';
  } else if (remainingKm <= 500 || remainingDays <= 15) {
    status = 'atencao';
    status_label = 'ATENÇÃO';
    status_badge_color = 'amber';
  } else if (remainingKm <= 1500 || remainingDays <= 45) {
    status = 'proxima';
    status_label = 'PRÓXIMA';
    status_badge_color = 'blue';
  } else {
    status = 'em_dia';
    status_label = 'EM DIA';
    status_badge_color = 'green';
  }

  let due_summary_text = '';
  if (status === 'atrasada') {
    const overdueKm = Math.abs(remainingKm);
    const overdueDays = Math.abs(remainingDays);
    due_summary_text = `Vencida há ${overdueKm > 0 ? `${overdueKm.toLocaleString('pt-BR')} km` : `${overdueDays} dias`}`;
  } else {
    const kmFormatted = remainingKm.toLocaleString('pt-BR');
    const monthsText = remainingMonths === 1 ? '1 mês' : `${remainingMonths} meses`;
    due_summary_text = `Em ${kmFormatted} km ou ${monthsText}`;
  }

  return {
    remaining_km: remainingKm,
    remaining_days: remainingDays,
    remaining_months: remainingMonths,
    progress_percent: progressPercent,
    status,
    status_label,
    status_badge_color,
    due_summary_text
  };
}

export function updateAllMaintenanceItems(
  items: MaintenanceItem[],
  currentKm: number,
  isSevereUsage: boolean = false
): MaintenanceItem[] {
  return items.map(item => {
    const result = computeMaintenanceStatus(item, currentKm, new Date(), isSevereUsage);
    const intervalKm = isSevereUsage ? item.severe_interval_km : item.interval_km;
    const intervalMonths = isSevereUsage ? item.severe_interval_months : item.interval_months;
    
    const lastDate = item.last_date ? new Date(item.last_date) : new Date();
    const nextDate = new Date(lastDate);
    nextDate.setMonth(nextDate.getMonth() + intervalMonths);

    return {
      ...item,
      next_odometer: (item.last_odometer || 0) + intervalKm,
      next_date: nextDate.toISOString().split('T')[0],
      progress_percent: result.progress_percent,
      status: result.status
    };
  });
}
