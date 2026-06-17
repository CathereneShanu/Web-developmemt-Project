const StatCard = ({ title, value, description, color }) => (
  <div className="card card-compact border-0 shadow-sm">
    <div className="card-body">
      <h6 className="text-uppercase text-muted mb-2">{title}</h6>
      <div className={`h2 mb-2 ${color || 'text-dark'}`}>{value}</div>
      <p className="text-muted mb-0">{description}</p>
    </div>
  </div>
);

export default StatCard;
