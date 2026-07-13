import { useEffect, useMemo, useState } from 'react';
import Header from './components/Header.jsx';
import Dashboard from './components/Dashboard.jsx';
import VehicleForm from './components/VehicleForm.jsx';
import VehicleList from './components/VehicleList.jsx';
import VehicleDetail from './components/VehicleDetail.jsx';
import ReminderForm from './components/ReminderForm.jsx';
import ReminderList from './components/ReminderList.jsx';
import EmptyState from './components/EmptyState.jsx';
import { loadReminders, loadVehicles, saveReminders, saveVehicles } from './storage/storage.js';
import { calculateDashboard, getVehicleWithMostProfit } from './utils/helpers.js';
import { requestNotificationPermission, scheduleReminderNotification, cancelReminderNotification } from './utils/notifications.js';
import whatsappIcon from './assets/whatshap icono.png';

const VIEWS = {
  DASHBOARD: 'dashboard',
  VEHICLES: 'vehicles',
  REMINDERS: 'reminders'
};

function App() {
  const [view, setView] = useState(VIEWS.DASHBOARD);
  const [vehicles, setVehicles] = useState([]);
  const [selectedVehicleId, setSelectedVehicleId] = useState(null);
  const [reminders, setReminders] = useState([]);

  useEffect(() => {
    setVehicles(loadVehicles());
    setReminders(loadReminders());
  }, []);

  useEffect(() => {
    saveVehicles(vehicles);
  }, [vehicles]);

  useEffect(() => {
    saveReminders(reminders);
  }, [reminders]);

  const selectedVehicle = useMemo(
    () => vehicles.find((vehicle) => vehicle.id === selectedVehicleId) || null,
    [vehicles, selectedVehicleId]
  );

  const dashboard = useMemo(
    () => calculateDashboard(vehicles, reminders),
    [vehicles, reminders]
  );

  const handleVehicleSelected = (id) => {
    setSelectedVehicleId(id);
    setView(VIEWS.VEHICLES);
  };

  const handleVehicleSaved = (vehicle) => {
    setVehicles((current) => {
      const existing = current.find((item) => item.id === vehicle.id);
      if (existing) {
        return current.map((item) => (item.id === vehicle.id ? vehicle : item));
      }
      return [...current, vehicle];
    });
    setSelectedVehicleId(vehicle.id);
  };

  const handleVehicleDeleted = (id) => {
    setVehicles((current) => current.filter((vehicle) => vehicle.id !== id));
    if (selectedVehicleId === id) {
      setSelectedVehicleId(null);
    }
  };

  const handleReminderSaved = async (reminder) => {
    setReminders((current) => {
      const existing = current.find((item) => item.id === reminder.id);
      if (existing) {
        return current.map((item) => (item.id === reminder.id ? reminder : item));
      }
      return [...current, reminder];
    });

    const allowed = await requestNotificationPermission();
    if (allowed) {
      await scheduleReminderNotification(reminder);
    }
  };

  const handleReminderDeleted = async (id) => {
    await cancelReminderNotification(id);
    setReminders((current) => current.filter((item) => item.id !== id));
  };

  const renderView = () => {
    switch (view) {
      case VIEWS.VEHICLES:
        return (
          <section className="content-grid">
            <div className="panel">
              <div className="panel-header">
                <h2>Vehículos</h2>
                <p>Administra tus vehículos y sincroniza historial.</p>
              </div>
              <VehicleForm onSave={handleVehicleSaved} selectedVehicle={selectedVehicle} />
            </div>
            <div className="panel">
              <div className="panel-header">
                <h2>Lista de vehículos</h2>
              </div>
              {vehicles.length === 0 ? (
                <EmptyState label="No hay vehículos registrados." />
              ) : (
                <VehicleList
                  vehicles={vehicles}
                  onSelect={handleVehicleSelected}
                  onDelete={handleVehicleDeleted}
                  onEdit={setSelectedVehicleId}
                />
              )}
            </div>
            <div className="panel detail-panel">
              <VehicleDetail
                vehicle={selectedVehicle}
                onUpdate={handleVehicleSaved}
                onDelete={handleVehicleDeleted}
              />
            </div>
          </section>
        );
      case VIEWS.REMINDERS:
        return (
          <section className="content-grid">
            <div className="panel full-panel">
              <div className="panel-header">
                <h2>Recordatorios</h2>
              </div>
              <ReminderForm vehicles={vehicles} onSave={handleReminderSaved} reminder={null} />
              <ReminderList reminders={reminders} onDelete={handleReminderDeleted} />
            </div>
          </section>
        );
      default:
        return (
          <section className="content-grid">
            <Dashboard dashboard={dashboard} />
            <div className="panel full-panel">
              <div className="panel-header">
                <h2>Resumen de actividades</h2>
              </div>
              <div className="dashboard-widgets">
                <div className="stats-card">
                  <span>Total vehículos</span>
                  <strong>{dashboard.totalVehicles}</strong>
                </div>
                <div className="stats-card">
                  <span>Ingresos totales</span>
                  <strong>${dashboard.totalIncome}</strong>
                </div>
                <div className="stats-card">
                  <span>Gastos totales</span>
                  <strong>${dashboard.totalExpense}</strong>
                </div>
                <div className="stats-card">
                  <span>Ganancia total</span>
                  <strong>${dashboard.totalProfit}</strong>
                </div>
                <div className="stats-card">
                  <span>Recordatorios pendientes</span>
                  <strong>{dashboard.pendingReminders}</strong>
                </div>
                <div className="stats-card">
                  <span>Mayor ganancia</span>
                  <strong>{dashboard.vehicleWithMostProfit?.label || 'N/A'}</strong>
                </div>
              </div>
            </div>
          </section>
        );
    }
  };

  return (
    <div className="app-shell">
      <Header currentView={view} onViewChange={setView} />
      <main>{renderView()}</main>
      <a
        className="whatsapp-fab"
        href="https://wa.me/573219204366"
        target="_blank"
        rel="noreferrer noopener"
        aria-label="Contactar por WhatsApp"
      >
        <img className="whatsapp-icon" src={whatsappIcon} alt="WhatsApp" />
      </a>
    </div>
  );
}

export default App;
