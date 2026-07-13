import React from 'react';

const Dashboard = ({ dashboard }) => {
  return (
    <div className="dashboard-panel panel">
      <div className="panel-header">
        <h2>Dashboard</h2>
        <p>Visión general del estado de tus vehículos.</p>
      </div>
      <div className="dashboard-grid">
        <div className="card accent">
          <span>Total vehículos</span>
          <strong>{dashboard.totalVehicles}</strong>
        </div>
        <div className="card success">
          <span>Ingresos</span>
          <strong>${dashboard.totalIncome}</strong>
        </div>
        <div className="card danger">
          <span>Gastos</span>
          <strong>${dashboard.totalExpense}</strong>
        </div>
        <div className="card info">
          <span>Ganancia</span>
          <strong>${dashboard.totalProfit}</strong>
        </div>
        <div className="card warning">
          <span>Recordatorios</span>
          <strong>{dashboard.pendingReminders}</strong>
        </div>
        <div className="card neutral">
          <span>Mayor ganancia</span>
          <strong>{dashboard.vehicleWithMostProfit?.label || 'N/A'}</strong>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
