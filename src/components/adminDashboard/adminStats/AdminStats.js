import { useEffect, useState } from "react";
import StatCard from "./StatCard";
import { getAdminUsage } from "../../../services/adminService";
import { useAuth } from "../../../context/AuthContext";

const AdminStats = () => {
  const { token } = useAuth();
  const [stats, setStats] = useState([]);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!token) return;

    const fetchStats = async () => {
      try {
        const data = await getAdminUsage(token);

        setStats([
          { label: "Total Users", value: data.total_users },
          { label: "Total Documents", value: data.total_documents },
          { label: "Total Chat Sessions", value: data.total_chat_sessions },
          { label: "User Queries", value: data.total_user_queries },
        ]);
      } catch (err) {
        console.error("Failed to load admin stats", err);
        setError(true);
      }
    };

    fetchStats();
  }, [token]);

  if (error) {
    return <div className="admin-stats-error">Failed to load stats</div>;
  }

  if (!stats.length) {
    return <div className="admin-stats-loading">Loading stats…</div>;
  }

  return (
    <div className="admin-stats">
      {stats.map((s) => (
        <StatCard key={s.label} {...s} />
      ))}
    </div>
  );
};

export default AdminStats;