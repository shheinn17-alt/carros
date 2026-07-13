const EmptyState = ({ label }) => (
  <div className="empty-state">
    <div className="empty-icon">🚗</div>
    <strong>{label}</strong>
    <p>Agrega tu primer vehículo para comenzar a llevar el control.</p>
  </div>
);

export default EmptyState;
