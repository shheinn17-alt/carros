import React from 'react';
import ReminderCard from './ReminderCard.jsx';

const ReminderList = ({ reminders, onDelete }) => {
  return (
    <div className="reminder-list">
      {reminders.length === 0 ? (
        <p className="subtle">No hay recordatorios programados.</p>
      ) : (
        reminders.map((reminder) => (
          <ReminderCard key={reminder.id} reminder={reminder} onDelete={onDelete} />
        ))
      )}
    </div>
  );
};

export default ReminderList;
