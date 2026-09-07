import React, { useState, useEffect } from 'react';
import { db } from './db/database';
import { 
  Vehicle, 
  VehicleType,
  MaintenanceItem, 
  MaintenanceLog, 
  FuelPrice, 
  Refuel, 
  Expense, 
  TireRecord, 
  DocumentRecord, 
  AppSettings 
} from './domain/types';
import { BottomNav, TabType } from './components/layout/BottomNav';
import { SplashView } from './views/SplashView';
import { DashboardView } from './views/DashboardView';
import { FuelView } from './views/FuelView';
import { MaintenanceView } from './views/MaintenanceView';
import { ManualView } from './views/ManualView';
import { MoreView } from './views/MoreView';
import { GarageModal } from './components/modals/GarageModal';
import { VehicleFormModal } from './components/modals/VehicleFormModal';
import { ThemeCustomizerModal } from './components/modals/ThemeCustomizerModal';
import { ThemeManager } from './domain/themeManager';

export function App() {
  const [hasStarted, setHasStarted] = useState(() => {
    return localStorage.getItem('meufiesta_has_started') === 'true' || localStorage.getItem('meuautomovel_has_started') === 'true';
  });

  const [currentTab, setCurrentTab] = useState<TabType>('inicio');
  
  // Theme initialization
  useEffect(() => {
    ThemeManager.init();
  }, []);
  
  // Multi-vehicle state
  const [vehicles, setVehicles] = useState<Vehicle[]>(() => db.getVehicles());
  const [activeVehicleId, setActiveVehicleId] = useState<string>(() => db.getActiveVehicleId());
  const [activeVehicle, setActiveVehicle] = useState<Vehicle>(() => db.getActiveVehicle());

  // Database live state for active vehicle
  const [maintenanceItems, setMaintenanceItems] = useState<MaintenanceItem[]>(() => db.getMaintenanceItems());
  const [maintenanceLogs, setMaintenanceLogs] = useState<MaintenanceLog[]>(() => db.getMaintenanceLogs());
  const [fuelPrices, setFuelPrices] = useState<FuelPrice[]>(() => db.getFuelPrices());
  const [refuels, setRefuels] = useState<Refuel[]>(() => db.getRefuels());
  const [expenses, setExpenses] = useState<Expense[]>(() => db.getExpenses());
  const [tires, setTires] = useState<TireRecord[]>(() => db.getTires());
  const [documents, setDocuments] = useState<DocumentRecord[]>(() => db.getDocuments());
  const [settings, setSettings] = useState<AppSettings>(() => db.getSettings());

  // Modals state for garage, vehicle form and theme customizer
  const [isGarageOpen, setIsGarageOpen] = useState(false);
  const [isVehicleFormOpen, setIsVehicleFormOpen] = useState(false);
  const [isThemeModalOpen, setIsThemeModalOpen] = useState(false);
  const [vehicleFormInitial, setVehicleFormInitial] = useState<Vehicle | null>(null);
  const [vehicleFormDefaultType, setVehicleFormDefaultType] = useState<VehicleType>('carro');

  // Deep linking item state for maintenance view
  const [selectedMaintenanceItem, setSelectedMaintenanceItem] = useState<MaintenanceItem | null>(null);

  const handleStartApp = () => {
    localStorage.setItem('meuautomovel_has_started', 'true');
    localStorage.setItem('meufiesta_has_started', 'true');
    setHasStarted(true);
  };

  // Reload all states scoped to active vehicle
  const refreshActiveVehicleData = (vehId: string) => {
    const list = db.getVehicles();
    setVehicles([...list]);
    const current = list.find(v => v.id === vehId) || list[0];
    setActiveVehicleId(current.id);
    setActiveVehicle({ ...current });
    setMaintenanceItems(db.getMaintenanceItems(current.id));
    setMaintenanceLogs(db.getMaintenanceLogs(current.id));
    setFuelPrices(db.getFuelPrices());
    setRefuels(db.getRefuels(current.id));
    setExpenses(db.getExpenses(current.id));
    setTires(db.getTires(current.id));
    setDocuments(db.getDocuments(current.id));
    setSettings(db.getSettings());
  };

  // Switch Active Vehicle
  const handleSelectActiveVehicle = (id: string) => {
    db.setActiveVehicleId(id);
    refreshActiveVehicleData(id);
  };

  // Open Add Vehicle Form
  const handleOpenAddVehicle = (type: VehicleType = 'carro') => {
    setVehicleFormInitial(null);
    setVehicleFormDefaultType(type);
    setIsVehicleFormOpen(true);
  };

  // Open Edit Vehicle Form
  const handleOpenEditVehicle = (veh: Vehicle) => {
    setVehicleFormInitial(veh);
    setVehicleFormDefaultType(veh.type || 'carro');
    setIsVehicleFormOpen(true);
  };

  // Save Vehicle (New or Edit)
  const handleSaveVehicle = (
    vehData: Omit<Vehicle, 'id' | 'created_at' | 'updated_at'>, 
    isEdit?: boolean, 
    vehId?: string
  ) => {
    if (isEdit && vehId) {
      const existing = vehicles.find(v => v.id === vehId);
      if (existing) {
        const updated: Vehicle = {
          ...existing,
          ...vehData,
          updated_at: new Date().toISOString()
        };
        db.saveVehicle(updated);
        refreshActiveVehicleData(vehId);
      }
    } else {
      const created = db.addVehicle(vehData, true);
      refreshActiveVehicleData(created.id);
    }
  };

  // Delete Vehicle
  const handleDeleteVehicle = (id: string) => {
    const success = db.deleteVehicle(id);
    if (success) {
      const nextActiveId = db.getActiveVehicleId();
      refreshActiveVehicleData(nextActiveId);
    }
  };

  // State update handlers
  const handleUpdateVehicle = (updated: Vehicle) => {
    db.saveVehicle(updated);
    refreshActiveVehicleData(updated.id);
  };

  const handleUpdateSettings = (updated: AppSettings) => {
    db.saveSettings(updated);
    setSettings({ ...updated });
  };

  const handleUpdatePrices = (prices: FuelPrice[]) => {
    db.updateFuelPrices(prices);
    setFuelPrices([...prices]);
  };

  const handleAddRefuel = (newRefuelData: Omit<Refuel, 'id' | 'created_at'>) => {
    db.addRefuel(newRefuelData);
    refreshActiveVehicleData(activeVehicleId);
  };

  const handleAddMaintenanceLog = (newLogData: Omit<MaintenanceLog, 'id' | 'created_at'>) => {
    db.addMaintenanceLog(newLogData);
    refreshActiveVehicleData(activeVehicleId);
  };

  const handleAddExpense = (expenseData: Omit<Expense, 'id' | 'created_at'>) => {
    db.addExpense(expenseData);
    refreshActiveVehicleData(activeVehicleId);
  };

  const handleAddDocument = (docData: Omit<DocumentRecord, 'id' | 'created_at'>) => {
    db.addDocument(docData);
    refreshActiveVehicleData(activeVehicleId);
  };

  const handleDeleteDocument = (id: string) => {
    db.deleteDocument(id);
    setDocuments(db.getDocuments(activeVehicleId));
  };

  const handleRestoreBackup = (payload: any) => {
    db.restoreFromPayload(payload);
    const activeId = db.getActiveVehicleId();
    refreshActiveVehicleData(activeId);
  };

  const handleWipeData = () => {
    db.seedInitialData();
    refreshActiveVehicleData(db.getActiveVehicleId());
  };

  const handleNavigateFromDashboard = (tab: TabType) => {
    setSelectedMaintenanceItem(null);
    setCurrentTab(tab);
  };

  const handleSelectMaintenanceFromDashboard = (item: MaintenanceItem) => {
    setSelectedMaintenanceItem(item);
    setCurrentTab('manutencoes');
  };

  if (!hasStarted) {
    return <SplashView onStart={handleStartApp} />;
  }

  return (
    <div className="min-h-screen bg-[var(--color-bg-main,#10002B)] text-slate-100 flex flex-col font-sans">
      {/* Active Tab Views */}
      <main className="flex-1">
        {currentTab === 'inicio' && (
          <DashboardView
            vehicle={activeVehicle}
            maintenanceItems={maintenanceItems}
            tires={tires}
            fuelPrices={fuelPrices}
            refuels={refuels}
            settings={settings}
            onNavigateTab={handleNavigateFromDashboard}
            onSelectMaintenance={handleSelectMaintenanceFromDashboard}
            onOpenGarage={() => setIsGarageOpen(true)}
            onOpenAddVehicle={() => handleOpenAddVehicle('carro')}
          />
        )}

        {currentTab === 'combustivel' && (
          <FuelView
            vehicle={activeVehicle}
            fuelPrices={fuelPrices}
            refuels={refuels}
            settings={settings}
            onUpdatePrices={handleUpdatePrices}
            onAddRefuel={handleAddRefuel}
            onOpenGarage={() => setIsGarageOpen(true)}
          />
        )}

        {currentTab === 'manutencoes' && (
          <MaintenanceView
            vehicle={activeVehicle}
            maintenanceItems={maintenanceItems}
            maintenanceLogs={maintenanceLogs}
            settings={settings}
            selectedItem={selectedMaintenanceItem}
            onSelectItem={setSelectedMaintenanceItem}
            onAddMaintenanceLog={handleAddMaintenanceLog}
            onOpenGarage={() => setIsGarageOpen(true)}
          />
        )}

        {currentTab === 'manual' && (
          <ManualView />
        )}

        {currentTab === 'mais' && (
          <MoreView
            vehicle={activeVehicle}
            documents={documents}
            expenses={expenses}
            tires={tires}
            settings={settings}
            refuels={refuels}
            maintenanceLogs={maintenanceLogs}
            maintenanceItems={maintenanceItems}
            onUpdateVehicle={handleUpdateVehicle}
            onUpdateSettings={handleUpdateSettings}
            onAddExpense={handleAddExpense}
            onAddDocument={handleAddDocument}
            onDeleteDocument={handleDeleteDocument}
            onRestoreBackup={handleRestoreBackup}
            onWipeData={handleWipeData}
            onOpenGarage={() => setIsGarageOpen(true)}
            onOpenEditVehicle={handleOpenEditVehicle}
            onOpenAddVehicle={handleOpenAddVehicle}
            onOpenThemeCustomizer={() => setIsThemeModalOpen(true)}
          />
        )}
      </main>

      {/* Persistent Bottom Navigation */}
      <BottomNav
        activeTab={currentTab}
        onChangeTab={(tab) => {
          setSelectedMaintenanceItem(null);
          setCurrentTab(tab);
        }}
        alertsCount={1}
      />

      {/* Global Garage Management Modal */}
      <GarageModal
        isOpen={isGarageOpen}
        onClose={() => setIsGarageOpen(false)}
        vehicles={vehicles}
        activeVehicleId={activeVehicleId}
        onSelectVehicle={handleSelectActiveVehicle}
        onOpenAddVehicle={handleOpenAddVehicle}
        onOpenEditVehicle={handleOpenEditVehicle}
        onDeleteVehicle={handleDeleteVehicle}
      />

      {/* Global Vehicle Add/Edit Form Modal */}
      <VehicleFormModal
        isOpen={isVehicleFormOpen}
        onClose={() => setIsVehicleFormOpen(false)}
        onSave={handleSaveVehicle}
        initialVehicle={vehicleFormInitial}
        defaultType={vehicleFormDefaultType}
      />

      {/* Global Theme & Color Customizer Modal */}
      <ThemeCustomizerModal
        isOpen={isThemeModalOpen}
        onClose={() => setIsThemeModalOpen(false)}
      />
    </div>
  );
}

export default App;
