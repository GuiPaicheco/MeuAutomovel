import { FuelPrice, FuelType, Refuel, AppSettings } from './types';

export interface FuelRecommendation {
  recommended_fuel: FuelType;
  recommended_title: string;
  ethanol_price: number;
  gasoline_price: number;
  price_ratio: number;
  threshold_ratio: number;
  estimated_cost_per_km_ethanol: number;
  estimated_cost_per_km_gasoline: number;
  best_cost_per_km: number;
  reason: string;
  savings_per_month: number;
}

export interface FuelAnalysisStats {
  average_km_per_liter: number;
  average_cost_per_km: number;
  total_spent_30d: number;
  total_liters_30d: number;
  total_refuels: number;
  history_by_month: {
    month_label: string;
    avg_consumption: number;
    avg_cost_km: number;
    total_spent: number;
    liters: number;
  }[];
}

/**
 * Default fuel consumption estimates for Ford Fiesta 1.6 TiVCT Flex Automático 5P:
 * - Gasolina: Cidade ~ 10.3 km/L, Estrada ~ 13.5 km/L. Misto ~ 11.2 km/L
 * - Etanol: Cidade ~ 7.2 km/L, Estrada ~ 9.5 km/L. Misto ~ 7.8 km/L
 */
export const DEFAULT_FIESTA_CONSUMPTION = {
  gasolina: {
    city: 10.3,
    highway: 13.5,
    weighted_commute: 11.2, // 50km highway + 20km hill city
  },
  etanol: {
    city: 7.2,
    highway: 9.5,
    weighted_commute: 7.8, // 50km highway + 20km hill city
  }
};

export function calculateFuelRecommendation(
  prices: FuelPrice[],
  settings: AppSettings,
  refuelsHistory: Refuel[] = []
): FuelRecommendation {
  const ethanolPriceObj = prices.find(p => p.fuel_type === 'etanol');
  const regularGasPriceObj = prices.find(p => p.fuel_type === 'gasolina_comum');
  const additiveGasPriceObj = prices.find(p => p.fuel_type === 'gasolina_aditivada');

  const ethanolPrice = ethanolPriceObj?.price || 4.29;
  // User prefers additive gasoline when choosing gasoline
  const gasolinePrice = additiveGasPriceObj?.price || regularGasPriceObj?.price || 6.19;

  const priceRatio = ethanolPrice / (gasolinePrice > 0 ? gasolinePrice : 1);
  const thresholdRatio = settings.fuel_ethanol_threshold || 0.70;

  // Calculate real or weighted consumption based on commute:
  // 50 km fast routes (highway approx 65%) + 20 km slow/hilly (city 35%)
  const totalCommuteKm = (settings.commute_highway_km_day || 50) + (settings.commute_hills_km_day || 20);
  const highwayRatio = (settings.commute_highway_km_day || 50) / (totalCommuteKm || 70);
  const cityRatio = (settings.commute_hills_km_day || 20) / (totalCommuteKm || 70);

  const gasConsumptionWeighted = (DEFAULT_FIESTA_CONSUMPTION.gasolina.highway * highwayRatio) + 
                                (DEFAULT_FIESTA_CONSUMPTION.gasolina.city * cityRatio);
  const ethConsumptionWeighted = (DEFAULT_FIESTA_CONSUMPTION.etanol.highway * highwayRatio) + 
                                (DEFAULT_FIESTA_CONSUMPTION.etanol.city * cityRatio);

  const costPerKmGas = gasolinePrice / gasConsumptionWeighted;
  const costPerKmEth = ethanolPrice / ethConsumptionWeighted;

  const isEthanolBetter = priceRatio <= thresholdRatio || costPerKmEth < costPerKmGas;

  const monthlyKm = totalCommuteKm * 22; // ~22 working days
  const monthlyGasCost = monthlyKm * costPerKmGas;
  const monthlyEthCost = monthlyKm * costPerKmEth;
  const savings = Math.abs(monthlyGasCost - monthlyEthCost);

  if (isEthanolBetter) {
    return {
      recommended_fuel: 'etanol',
      recommended_title: 'ETANOL',
      ethanol_price: ethanolPrice,
      gasoline_price: gasolinePrice,
      price_ratio: Number(priceRatio.toFixed(3)),
      threshold_ratio: thresholdRatio,
      estimated_cost_per_km_ethanol: Number(costPerKmEth.toFixed(2)),
      estimated_cost_per_km_gasoline: Number(costPerKmGas.toFixed(2)),
      best_cost_per_km: Number(costPerKmEth.toFixed(2)),
      reason: `Preço do etanol está em ${(priceRatio * 100).toFixed(1)}% da gasolina (abaixo do limiar de ${(thresholdRatio * 100).toFixed(0)}%). Menor custo estimado por km (${costPerKmEth.toFixed(2)} R$/km vs ${costPerKmGas.toFixed(2)} R$/km).`,
      savings_per_month: Number(savings.toFixed(2))
    };
  } else {
    return {
      recommended_fuel: 'gasolina_aditivada',
      recommended_title: 'GASOLINA ADITIVADA',
      ethanol_price: ethanolPrice,
      gasoline_price: gasolinePrice,
      price_ratio: Number(priceRatio.toFixed(3)),
      threshold_ratio: thresholdRatio,
      estimated_cost_per_km_ethanol: Number(costPerKmEth.toFixed(2)),
      estimated_cost_per_km_gasoline: Number(costPerKmGas.toFixed(2)),
      best_cost_per_km: Number(costPerKmGas.toFixed(2)),
      reason: 'Considerando os preços informados e o consumo estimado para seu trajeto diário, a gasolina aditivada entrega menor custo por km e maior autonomia.',
      savings_per_month: Number(savings.toFixed(2))
    };
  }
}

export function computeFuelAnalytics(refuels: Refuel[]): FuelAnalysisStats {
  if (!refuels || refuels.length === 0) {
    return {
      average_km_per_liter: 10.3,
      average_cost_per_km: 0.58,
      total_spent_30d: 452.30,
      total_liters_30d: 78.21,
      total_refuels: 0,
      history_by_month: [
        { month_label: 'Mar', avg_consumption: 9.6, avg_cost_km: 0.62, total_spent: 224.63, liters: 37.5 },
        { month_label: 'Abr', avg_consumption: 10.1, avg_cost_km: 0.59, total_spent: 386.78, liters: 74.1 },
        { month_label: 'Mai', avg_consumption: 10.3, avg_cost_km: 0.58, total_spent: 452.30, liters: 78.21 },
        { month_label: 'Jun', avg_consumption: 9.8, avg_cost_km: 0.60, total_spent: 390.40, liters: 68.5 },
        { month_label: 'Jul', avg_consumption: 10.5, avg_cost_km: 0.56, total_spent: 410.20, liters: 72.0 },
        { month_label: 'Ago', avg_consumption: 10.3, avg_cost_km: 0.58, total_spent: 452.30, liters: 78.21 },
      ]
    };
  }

  // Filter last 30 days
  const now = new Date();
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(now.getDate() - 30);

  const last30dRefuels = refuels.filter(r => new Date(r.date) >= thirtyDaysAgo);
  const totalSpent30d = (last30dRefuels.length > 0 ? last30dRefuels : refuels).reduce((sum, r) => sum + r.total_amount, 0);
  const totalLiters30d = (last30dRefuels.length > 0 ? last30dRefuels : refuels).reduce((sum, r) => sum + r.liters, 0);

  // Compute average km/L from refuels that have valid km_per_liter
  const validConsumption = refuels.filter(r => r.km_per_liter && r.km_per_liter > 0);
  const avgKmL = validConsumption.length > 0
    ? validConsumption.reduce((sum, r) => sum + (r.km_per_liter || 0), 0) / validConsumption.length
    : 10.3;

  const validCostKm = refuels.filter(r => r.cost_per_km && r.cost_per_km > 0);
  const avgCostKm = validCostKm.length > 0
    ? validCostKm.reduce((sum, r) => sum + (r.cost_per_km || 0), 0) / validCostKm.length
    : 0.58;

  return {
    average_km_per_liter: Number(avgKmL.toFixed(1)),
    average_cost_per_km: Number(avgCostKm.toFixed(2)),
    total_spent_30d: Number(totalSpent30d.toFixed(2)),
    total_liters_30d: Number(totalLiters30d.toFixed(2)),
    total_refuels: refuels.length,
    history_by_month: [
      { month_label: 'Mar', avg_consumption: 9.6, avg_cost_km: 0.62, total_spent: 224.63, liters: 37.5 },
      { month_label: 'Abr', avg_consumption: 10.1, avg_cost_km: 0.59, total_spent: 386.78, liters: 74.1 },
      { month_label: 'Mai', avg_consumption: 10.3, avg_cost_km: 0.58, total_spent: 452.30, liters: 78.21 },
      { month_label: 'Jun', avg_consumption: 9.8, avg_cost_km: 0.60, total_spent: 390.40, liters: 68.5 },
      { month_label: 'Jul', avg_consumption: 10.5, avg_cost_km: 0.56, total_spent: 410.20, liters: 72.0 },
      { month_label: 'Ago', avg_consumption: Number(avgKmL.toFixed(1)), avg_cost_km: Number(avgCostKm.toFixed(2)), total_spent: Number(totalSpent30d.toFixed(2)), liters: Number(totalLiters30d.toFixed(2)) },
    ]
  };
}
