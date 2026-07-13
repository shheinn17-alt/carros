import { useEffect, useState } from 'react';

const REMINDER_TYPES = ['Cambio de aceite', 'Cambio de llantas', 'SOAT', 'Tecnomecánica', 'Seguro', 'Personalizado'];
const PRIORITIES = ['Baja', 'Media', 'Alta'];

const ReminderForm = ({ vehicles, onSave, reminder }) => {
  const [form, setForm] = useState({
    title: '',
    description: '',
    date: new Date().toISOString().slice(0, 10),
    time: '09:00',
    priority: 'Media',
    vehicleId: vehicles?.[0]?.id || '',
    type: 'Cambio de aceite',
    completed: false
  });
  const [error, setError] = useState('');

  useEffect(() => {
    if (reminder) {
      setForm({ ...reminder });
    } else {
      setForm((current) => ({ ...current, vehicleId: current.vehicleId || vehicles?.[0]?.id || '' }));
    }
  }, [reminder, vehicles]);

  const handleChange = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const validate = () => {
    if (!form.title.trim() || !form.date || !form.time) {
      setError('Título, fecha y hora son obligatorios.');
      return false;
    }
    setError('');
    return true;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validate()) return;
    const nextReminder = {
      ...form,
      id: form.id || `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      createdAt: form.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    onSave(nextReminder);
    setForm({
      title: '',
      description: '',
      date: new Date().toISOString().slice(0, 10),
      time: '09:00',
      priority: 'Media',
      vehicleId: vehicles?.[0]?.id || '',
      type: 'Cambio de aceite',
      completed: false
    });
  };

  return (
    <form className="form-grid" onSubmit={handleSubmit}>
      <div className="field-group">
        <label>Tipo</label>
        <select value={form.type} onChange={(event) => handleChange('type', event.target.value)}>
          {REMINDER_TYPES.map((type) => (
            <option key={type} value={type}>{type}</option>
          ))}
        </select>
      </div>
      <div className="field-group">
        <label>Título</label>
        <input value={form.title} onChange={(event) => handleChange('title', event.target.value)} placeholder="Ej. Cambio de aceite" />
      </div>
      <div className="field-group full-width">
        <label>Descripción</label>
        <textarea value={form.description} onChange={(event) => handleChange('description', event.target.value)} rows="3" placeholder="Descripción del recordatorio." />
      </div>
      <div className="field-group">
        <label>Fecha</label>
        <input type="date" value={form.date} onChange={(event) => handleChange('date', event.target.value)} />
      </div>
      <div className="field-group">
        <label>Hora</label>
        <input type="time" value={form.time} onChange={(event) => handleChange('time', event.target.value)} />
      </div>
      <div className="field-group">
        <label>Prioridad</label>
        <select value={form.priority} onChange={(event) => handleChange('priority', event.target.value)}>
          {PRIORITIES.map((priority) => (
            <option key={priority} value={priority}>{priority}</option>
          ))}
        </select>
      </div>
      <div className="field-group">
        <label>Vehículo asociado</label>
        <select value={form.vehicleId} onChange={(event) => handleChange('vehicleId', event.target.value)}>
          <option value="">Sin vehículo</option>
          {vehicles.map((vehicle) => (
            <option key={vehicle.id} value={vehicle.id}>{vehicle.brand} {vehicle.model}</option>
          ))}
        </select>
      </div>
      {error && <div className="form-error">{error}</div>}
      <button className="button primary" type="submit">Guardar recordatorio</button>
    </form>
  );
};

export default ReminderForm;
