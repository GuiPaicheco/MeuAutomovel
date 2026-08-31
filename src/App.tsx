import React, { useState, useEffect } from 'react';
import { db } from './db/database';
import { 
  Vehicle, 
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

export function App() {
  const [hasStarted, setHasStarted] = useState(() => {
    return localStorage.getItem('meufiesta_has_started') === 'true';
  });

  const [currentTab, setCurrentTab] = useState<TabType>('inicio');
  
  // Database live state
  const [vehicle, setVehicle] = useState<Vehicle>(() => db.getVehicle());
  const [maintenanceItems, setMaintenanceItems] = useState<MaintenanceItem[]>(() => db.getMaintenanceItems());
  const [maintenanceLogs, setMaintenanceLogs] = useState<MaintenanceLog[]>(() => db.getMaintenanceLogs());
  const [fuelPrices, setFuelPrices] = useState<FuelPrice[]>(() => db.getFuelPrices());
  const [refuels, setRefuels] = useState<Refuel[]>(() => db.getRefuels());
  const [expenses, setExpenses] = useState<Expense[]>(() => db.getExpenses());
  const [tires, setTires] = useState<TireRecord[]>(() => db.getTires());
  const [documents, setDocuments] = useState<DocumentRecord[]>(() => db.getDocuments());
  const [settings, setSettings] = useState<AppSettings>(() => db.getSettings());

  // Deep linking item state for maintenance view
  const [selectedMaintenanceItem, setSelectedMaintenanceItem] = useState<MaintenanceItem | null>(null);

  const handleStartApp = () => {
    localStorage.setItem('meufiesta_has_started', 'true');
    setHasStarted(true);
  };

  // State update handlers
  const handleUpdateVehicle = (updated: Vehicle) => {
    db.saveVehicle(updated);
    setVehicle({ ...updated });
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
    const created = db.addRefuel(newRefuelData);
    setRefuels(db.getRefuels());
    setVehicle(db.getVehicle());
  };

  const handleAddMaintenanceLog = (newLogData: Omit<MaintenanceLog, 'id' | 'created_at'>) => {
    db.addMaintenanceLog(newLogData);
    setMaintenanceLogs(db.getMaintenanceLogs());
    setMaintenanceItems(db.getMaintenanceItems());
  };

  const handleAddExpense = (expenseData: Omit<Expense, 'id' | 'created_at'>) => {
    db.addExpense(expenseData);
    setExpenses(db.getExpenses());
  };

  const handleAddDocument = (docData: Omit<DocumentRecord, 'id' | 'created_at'>) => {
    db.addDocument(docData);
    setDocuments(db.getDocuments());
  };

  const handleDeleteDocument = (id: string) => {
    db.deleteDocument(id);
    setDocuments(db.getDocuments());
  };

  const handleRestoreBackup = (payload: any) => {
    db.restoreFromPayload(payload);
    setVehicle(db.getVehicle());
    setMaintenanceItems(db.getMaintenanceItems());
    setMaintenanceLogs(db.getMaintenanceLogs());
    setFuelPrices(db.getFuelPrices());
    setRefuels(db.getRefuels());
    setExpenses(db.getExpenses());
    setTires(db.getTires());
    setDocuments(db.getDocuments());
    setSettings(db.getSettings());
  };

  const handleWipeData = () => {
    db.wipeAllData();
  };

  const handleNavigateFromDashboard = (tab: TabType) => {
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
    <div className="min-h-screen bg-[#070B11] text-slate-100 flex flex-col font-sans">
      {/* Active Tab Views */}
      <main className="flex-1">
        {currentTab === 'inicio' && (
          <DashboardView
            vehicle={vehicle}
            maintenanceItems={maintenanceItems}
            tires={tires}
            fuelPrices={fuelPrices}
            refuels={refuels}
            settings={settings}
            onNavigateTab={handleNavigateFromDashboard}
            onSelectMaintenance={handleSelectMaintenanceFromDashboard}
          />
        )}

        {currentTab === 'combustivel' && (
          <FuelView
            vehicle={vehicle}
            fuelPrices={fuelPrices}
            refuels={refuels}
            settings={settings}
            onUpdatePrices={handleUpdatePrices}
            onAddRefuel={handleAddRefuel}
          />
        )}

        {currentTab === 'manutencoes' && (
          <MaintenanceView
            vehicle={vehicle}
            maintenanceItems={maintenanceItems}
            maintenanceLogs={maintenanceLogs}
            settings={settings}
            selectedItem={selectedMaintenanceItem}
            onSelectItem={setSelectedMaintenanceItem}
            onAddMaintenanceLog={handleAddMaintenanceLog}
          />
        )}

        {currentTab === 'manual' && (
          <ManualView />
        )}

        {currentTab === 'mais' && (
          <MoreView
            vehicle={vehicle}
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
    </div>
  );
}

export default App;
