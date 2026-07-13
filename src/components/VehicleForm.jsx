import { useEffect, useState } from 'react';

const defaultVehicle = {
  brand: '',
  model: '',
  year: '',
  plate: '',
  color: '',
  mileage: '',
  fuelType: '',
  notes: '',
  photo: '',
  movements: []
};

const FUEL_OPTIONS = ['Gasolina', 'Diésel', 'Eléctrico', 'Híbrido', 'Gasolina y Gas', 'Gasolina y GLP', 'GLP'];

const VehicleForm = ({ onSave, selectedVehicle }) => {
  const [vehicle, setVehicle] = useState(defaultVehicle);
  const [error, setError] = useState('');

  useEffect(() => {
    if (selectedVehicle) {
      setVehicle(selectedVehicle);
    } else {
      setVehicle(defaultVehicle);
    }
  }, [selectedVehicle]);

  const onChange = (field, value) => {
    setVehicle((current) => ({ ...current, [field]: value }));
  };

  const handlePhoto = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const base64 = reader.result;
      setVehicle((current) => ({ ...current, photo: base64 }));
    };
    reader.readAsDataURL(file);
  };

  const validate = () => {
    if (!vehicle.brand.trim() || !vehicle.model.trim() || !vehicle.plate.trim() || !vehicle.year.trim()) {
      setError('Marca, Modelo, Año y Placa son obligatorios.');
      return false;
    }
    if (!vehicle.fuelType.trim()) {
      setError('Seleccione un tipo de combustible.');
      return false;
    }
    setError('');
    return true;
  };

  const handleSave = (event) => {
    event.preventDefault();
    if (!validate()) return;
    const now = new Date().toISOString();
    const savedVehicle = {
      ...vehicle,
      id: vehicle.id || `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      year: vehicle.year,
      mileage: Number(vehicle.mileage) || 0,
      createdAt: vehicle.createdAt || now,
      updatedAt: now
    };
    onSave(savedVehicle);
    setVehicle({ ...defaultVehicle, photo: savedVehicle.photo });
  };

  return (
    <form className="form-grid" onSubmit={handleSave}>
      <div className="field-group">
        <label>Marca</label>
        <input value={vehicle.brand} onChange={(event) => onChange('brand', event.target.value)} placeholder="Ej. Toyota" />
      </div>
      <div className="field-group">
        <label>Modelo</label>
        <input value={vehicle.model} onChange={(event) => onChange('model', event.target.value)} placeholder="Ej. Corolla" />
      </div>
      <div className="field-group">
        <label>Año</label>
        <input type="number" value={vehicle.year} onChange={(event) => onChange('year', event.target.value)} placeholder="Ej. 2024" />
      </div>
      <div className="field-group">
        <label>Placa</label>
        <input value={vehicle.plate} onChange={(event) => onChange('plate', event.target.value)} placeholder="Ej. ABC123" />
      </div>
      <div className="field-group">
        <label>Color</label>
        <input value={vehicle.color} onChange={(event) => onChange('color', event.target.value)} placeholder="Ej. Azul" />
      </div>
      <div className="field-group">
        <label>Kilometraje</label>
        <input type="number" value={vehicle.mileage} onChange={(event) => onChange('mileage', event.target.value)} placeholder="Ej. 54000" />
      </div>
      <div className="field-group">
        <label>Tipo de combustible</label>
        <select value={vehicle.fuelType} onChange={(event) => onChange('fuelType', event.target.value)}>
          <option value="">Seleccionar</option>
          {FUEL_OPTIONS.map((fuel) => (
            <option key={fuel} value={fuel}>
              {fuel}
            </option>
          ))}
        </select>
      </div>
      <div className="field-group full-width">
        <label>Observaciones</label>
        <textarea value={vehicle.notes} onChange={(event) => onChange('notes', event.target.value)} rows="4" placeholder="Detalle notas importantes..." />
      </div>
      <div className="field-group full-width">
        <label>Foto</label>
        <input type="file" accept="image/*" onChange={handlePhoto} />
        {vehicle.photo && <img className="preview-photo" src={vehicle.photo} alt="Foto vehículo" />}
      </div>
      {error && <div className="form-error">{error}</div>}
      <button className="button primary" type="submit">Guardar vehículo</button>
    </form>
  );
};

export default VehicleForm;
