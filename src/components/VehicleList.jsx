import React from 'react';

const VehicleList = ({ vehicles, onSelect, onDelete, onEdit }) => {
  return (
    <div className="list-grid">
      {vehicles.map((vehicle) => (
        <article key={vehicle.id} className="vehicle-card" onClick={() => onSelect(vehicle.id)}>
          <div className="vehicle-card-image">
            {vehicle.photo ? <img src={vehicle.photo} alt={`${vehicle.brand} ${vehicle.model}`} /> : <div className="vehicle-image-placeholder">Sin foto</div>}
          </div>
          <div className="vehicle-card-body">
            <h3>{vehicle.brand} {vehicle.model}</h3>
            <p>{vehicle.plate} · {vehicle.year}</p>
            <p>Kilometraje: {vehicle.mileage || 0} km</p>
          </div>
          <div className="vehicle-card-actions">
            <button type="button" className="button secondary" onClick={(event) => { event.stopPropagation(); onEdit(vehicle.id); }}>
              Editar
            </button>
            <button type="button" className="button danger" onClick={(event) => { event.stopPropagation(); onDelete(vehicle.id); }}>
              Eliminar
            </button>
          </div>
        </article>
      ))}
    </div>
  );
};

export default VehicleList;
