import { LocalNotifications } from '@capacitor/local-notifications';

export const requestNotificationPermission = async () => {
  try {
    const permission = await LocalNotifications.requestPermissions();
    return permission.display === 'granted';
  } catch (error) {
    console.error('Error solicitando permisos de notificación:', error);
    return false;
  }
};

export const scheduleReminderNotification = async (reminder) => {
  try {
    const schedule = new Date(`${reminder.date}T${reminder.time}:00`);
    if (schedule <= new Date()) {
      return;
    }
    await LocalNotifications.schedule({
      notifications: [
        {
          id: Number(reminder.id.replace(/\D/g, '').slice(-9)) || Date.now(),
          title: reminder.title,
          body: reminder.description || 'Recordatorio programado',
          schedule: { at: schedule },
          extra: { reminderId: reminder.id }
        }
      ]
    });
  } catch (error) {
    console.error('Error programando recordatorio:', error);
  }
};

export const cancelReminderNotification = async (reminderId) => {
  try {
    const id = Number(reminderId.replace(/\D/g, '').slice(-9)) || null;
    if (id) {
      await LocalNotifications.cancel({ notifications: [{ id }] });
    }
  } catch (error) {
    console.error('Error cancelando notificación:', error);
  }
};
