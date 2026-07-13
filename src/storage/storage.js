const VEHICLES_KEY = 'garage-pro-vehicles';
const REMINDERS_KEY = 'garage-pro-reminders';
const SETTINGS_KEY = 'garage-pro-settings';

const loadJson = (key) => {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch (error) {
    console.error('Error cargando datos:', error);
    return [];
  }
};

const saveJson = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};

export const loadVehicles = () => loadJson(VEHICLES_KEY);
export const saveVehicles = (vehicles) => saveJson(VEHICLES_KEY, vehicles);
export const updateVehicle = (vehicle) => {
  const vehicles = loadVehicles();
  const next = vehicles.map((item) => (item.id === vehicle.id ? vehicle : item));
  saveVehicles(next);
};
export const deleteVehicle = (id) => {
  const vehicles = loadVehicles().filter((item) => item.id !== id);
  saveVehicles(vehicles);
};

export const loadReminders = () => loadJson(REMINDERS_KEY);
export const saveReminders = (reminders) => saveJson(REMINDERS_KEY, reminders);
export const deleteReminder = (id) => {
  const reminders = loadReminders().filter((item) => item.id !== id);
  saveReminders(reminders);
};

export const loadSettings = () => {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    return raw ? JSON.parse(raw) : { theme: 'dark' };
  } catch (error) {
    console.error('Error cargando settings:', error);
    return { theme: 'dark' };
  }
};

export const saveSettings = (settings) => saveJson(SETTINGS_KEY, settings);
