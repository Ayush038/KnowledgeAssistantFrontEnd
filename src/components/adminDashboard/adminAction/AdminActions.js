import AdminActionCard from "./AdminActionCard";

const actions = [
  {
    key: "documents",
    title: "Document Management",
    description: "Manage all available documents",
    action: "Manage",
  },
  {
    key: "queries",
    title: "All User Queries",
    description: "Review all user submitted queries",
    action: "View",
  },
  {
    key: "sessions",
    title: "All User Sessions",
    description: "Browse through user sessions",
    action: "Inspect",
  },
  {
    key: "tokens",
    title: "Token Usage",
    description: "Monitor token usage and consumption",
    action: "Monitor",
  },
];

const AdminActions = ({ onOpen }) => {
  return (
    <div className="admin-actions">
      {actions.map((action) => (
        <AdminActionCard
          key={action.key}
          {...action}
          onClick={() => onOpen(action.key)}
        />
      ))}
    </div>
  );
};

export default AdminActions;
