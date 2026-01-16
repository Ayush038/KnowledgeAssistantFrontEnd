import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import {
  getAdminLLMUsageSummary,
  getAdminLLMUsageByUser,
} from "../../services/adminService";

const StatCard = ({ label, value }) => (
  <div className="admin-stat-card">
    <div className="admin-stat-label">{label}</div>
    <div className="admin-stat-value">{value}</div>
  </div>
);

const AdminLLMUsage = () => {
  const { token } = useAuth();

  const [summary, setSummary] = useState(null);
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState("");
  const [loading, setLoading] = useState(true);

  // Fetch global LLM usage summary
  useEffect(() => {
    if (!token) return;

    const fetchSummary = async () => {
      try {
        const res = await getAdminLLMUsageSummary(token);
        setSummary(res);
      } catch (err) {
        console.error("Failed to load LLM usage summary", err);
      } finally {
        setLoading(false);
      }
    };

    fetchSummary();
  }, [token]);

  // Fetch per-user LLM usage
  useEffect(() => {
    if (!token) return;

    const fetchUsers = async () => {
      try {
        const res = await getAdminLLMUsageByUser(token);
        setUsers(res);
      } catch (err) {
        console.error("Failed to load per-user LLM usage", err);
      }
    };

    fetchUsers();
  }, [token]);

  const selectedUserData = selectedUser
    ? users.find((u) => u.user_id === selectedUser)
    : null;

  if (loading) return <div>Loading LLM usage…</div>;
  if (!summary) return <div>No usage data available</div>;

  return (
    <div className="admin-usage-wrapper">
      {/* User Filter */}
      <div className="admin-usage-filter" style={{ marginBottom: "12px" }}>
        <select
          value={selectedUser}
          onChange={(e) => setSelectedUser(e.target.value)}
        >
          <option value="">All Users</option>
          {users.map((u) => (
            <option key={u.user_id} value={u.user_id}>
              {u.username}
            </option>
          ))}
        </select>
      </div>

      {/* Stats */}
      <div className="admin-usage-grid">
        {!selectedUser && (
          <>
            <StatCard
              label="Total Tokens Used"
              value={summary.total_tokens.toLocaleString()}
            />
            <StatCard
              label="Total API Cost"
              value={`$${summary.total_cost.toFixed(4)}`}
            />
            <StatCard
              label="Total LLM Requests"
              value={summary.total_requests}
            />
            <StatCard
              label="Active LLM Users"
              value={summary.active_users}
            />
          </>
        )}

        {selectedUser && selectedUserData && (
          <>
            <StatCard label="User" value={selectedUserData.username} />
            <StatCard
              label="Tokens Used"
              value={selectedUserData.total_tokens.toLocaleString()}
            />
            <StatCard
              label="API Cost"
              value={`$${selectedUserData.total_cost.toFixed(4)}`}
            />
            <StatCard
              label="Last Used"
              value={new Date(
                selectedUserData.last_used
              ).toLocaleString()}
            />
          </>
        )}
      </div>
    </div>
  );
};

export default AdminLLMUsage;