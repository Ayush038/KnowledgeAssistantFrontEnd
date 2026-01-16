const AdminActionCard = ({
  title,
  description,
  action = "View",
  onClick,
}) => {
  return (
    <div className="admin-action-card">
      <div className="card-body">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>

      <button
        className="card-btn"
        onClick={onClick}
      >
        {action}
      </button>
    </div>
  );
};

export default AdminActionCard;
