const ReminderCard = ({ reminder, onDelete }) => {
  const dateTime = `${reminder.date} ${reminder.time}`;
  return (
    <article className="reminder-card">
      <div>
        <strong>{reminder.title}</strong>
        <p>{reminder.description || 'Sin descripción adicional.'}</p>
        <p className="reminder-meta">{reminder.type} · {dateTime} · {reminder.priority}</p>
      </div>
      <button className="button text danger" type="button" onClick={() => onDelete(reminder.id)}>
        Eliminar
      </button>
    </article>
  );
};

export default ReminderCard;
