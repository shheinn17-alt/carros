import { useMemo, useState } from 'react';
import { calculateTotals } from '../utils/helpers.js';

const MOVEMENT_TYPES = [
  { label: 'Ingreso', value: 'income' },
  { label: 'Gasto', value: 'expense' },
  { label: 'Cambio de aceite', value: 'expense' },
  { label: 'Cambio de llantas', value: 'expense' },
  { label: 'SOAT', value: 'expense' },
  { label: 'Tecnomecánica', value: 'expense' },
  { label: 'Seguro', value: 'expense' },
  { label: 'Otros', value: 'expense' }
];

const VehicleDetail = ({ vehicle, onUpdate, onDelete }) => {
  const [movement, setMovement] = useState({ description: '', value: '', category: 'Ingreso', type: 'income', date: new Date().toISOString().slice(0, 10) });

  const totals = useMemo(() => calculateTotals(vehicle?.movements || []), [vehicle]);
  const profit = totals.income - totals.expense;

  const handleMovementChange = (field, value) => {
    setMovement((current) => ({ ...current, [field]: value }));
  };

  const handleAddMovement = (event) => {
    event.preventDefault();
    if (!vehicle) return;
    const value = Number(movement.value);
    if (!movement.description.trim() || !value || !movement.date) return;
    const next = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      description: movement.description,
      value,
      category: movement.category,
      type: movement.type,
      date: movement.date
    };
    const updatedVehicle = {
      ...vehicle,
      movements: [...(vehicle.movements || []), next]
    };
    onUpdate(updatedVehicle);
    setMovement({ description: '', value: '', category: 'Ingreso', type: 'income', date: new Date().toISOString().slice(0, 10) });
  };

  const handleRemoveMovement = (movementId) => {
    if (!vehicle) return;
    const updatedVehicle = {
      ...vehicle,
      movements: (vehicle.movements || []).filter((item) => item.id !== movementId)
    };
    onUpdate(updatedVehicle);
  };

  if (!vehicle) {
    return (
      <div className="panel empty-panel">
        <div className="empty-message">
          <strong>Seleccione un vehículo</strong>
          <p>El detalle y los movimientos se verán aquí.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="panel">
      <div className="panel-header">
        <h2>Detalle del vehículo</h2>
        <button className="button danger" type="button" onClick={() => onDelete(vehicle.id)}>
          Eliminar vehículo
        </button>
      </div>
      <div className="vehicle-detail-card">
        {vehicle.photo ? <img src={vehicle.photo} alt={`${vehicle.brand} ${vehicle.model}`} /> : <div className="vehicle-image-placeholder">Sin foto</div>}
        <div className="vehicle-detail-info">
          <h3>{vehicle.brand} {vehicle.model}</h3>
          <p><strong>Placa:</strong> {vehicle.plate}</p>
          <p><strong>Color:</strong> {vehicle.color}</p>
          <p><strong>Kilometraje:</strong> {vehicle.mileage} km</p>
          <p><strong>Combustible:</strong> {vehicle.fuelType}</p>
          <p><strong>Observaciones:</strong> {vehicle.notes || 'Sin observaciones'}</p>
          <div className="summary-row">
            <div>
              <span>Ingresos</span>
              <strong>${totals.income}</strong>
            </div>
            <div>
              <span>Gastos</span>
              <strong>${totals.expense}</strong>
            </div>
            <div>
              <span>Ganancia</span>
              <strong>${profit}</strong>
            </div>
          </div>
        </div>
      </div>
      <form className="form-grid" onSubmit={handleAddMovement}>
        <div className="field-group full-width">
          <label>Descripción</label>
          <input value={movement.description} onChange={(event) => handleMovementChange('description', event.target.value)} placeholder="Ej. Servicio de taller" />
        </div>
        <div className="field-group">
          <label>Valor</label>
          <input type="number" value={movement.value} onChange={(event) => handleMovementChange('value', event.target.value)} placeholder="0" />
        </div>
        <div className="field-group">
          <label>Categoría</label>
          <select value={movement.category} onChange={(event) => handleMovementChange('category', event.target.value)}>
            {MOVEMENT_TYPES.map((option) => (
              <option key={option.label} value={option.label}>{option.label}</option>
            ))}
          </select>
        </div>
        <div className="field-group">
          <label>Fecha</label>
          <input type="date" value={movement.date} onChange={(event) => handleMovementChange('date', event.target.value)} />
        </div>
        <div className="field-group full-width actions-row">
          <button className="button primary" type="submit">Agregar movimiento</button>
        </div>
      </form>
      <div className="movement-list">
        <h3>Historial</h3>
        {(vehicle.movements || []).length === 0 ? (
          <p className="subtle">No hay movimientos registrados.</p>
        ) : (
          vehicle.movements.map((item) => (
            <div key={item.id} className="movement-item">
              <div>
                <strong>{item.description}</strong>
                <p>{item.category} · {item.date}</p>
              </div>
              <div className="movement-actions">
                <span className={item.type === 'income' ? 'movement-value income' : 'movement-value expense'}>
                  {item.type === 'income' ? '+' : '-'}${item.value}
                </span>
                <button type="button" className="button text" onClick={() => handleRemoveMovement(item.id)}>
                  Eliminar
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default VehicleDetail;
