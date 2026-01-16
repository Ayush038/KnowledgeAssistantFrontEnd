import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import {
  getAdminSessions,
  getAdminUsers,
} from "../../services/adminService";

const PAGE_SIZE = 1;

const AdminSessions = () => {
  const { token } = useAuth();

  const [users, setUsers] = useState([]);
  const [sessions, setSessions] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [userFilter, setUserFilter] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) return;

    const fetchUsers = async () => {
      try {
        const res = await getAdminUsers(token);
        setUsers(res.users || []);
      } catch (err) {
        console.error("Failed to load users", err);
      }
    };

    fetchUsers();
  }, [token]);

  // Fetch sessions
  useEffect(() => {
    if (!token) return;

    const fetchSessions = async () => {
      setLoading(true);
      try {
        const res = await getAdminSessions(token, {
          page,
          limit: PAGE_SIZE,
          user_id: userFilter || undefined,
        });

        setSessions(res.sessions || []);
        setTotal(res.total || 0);
      } catch (err) {
        console.error("Failed to load sessions", err);
      } finally {
        setLoading(false);
      }
    };

    fetchSessions();
  }, [token, page, userFilter]);

  if (loading) return <div>Loading sessions…</div>;

  const session = sessions[0];

  return (
    <div className="admin-sessions">
      {/* Filters — ALWAYS visible */}
      <div className="sessions-filters">
        <select
          value={userFilter}
          onChange={(e) => {
            setUserFilter(e.target.value);
            setPage(1);
          }}
        >
          <option value="">All Users</option>
          {users.map((u) => (
            <option key={u._id} value={u._id}>
              {u.username}
            </option>
          ))}
        </select>
      </div>

      {/* Content */}
      {!session ? (
        <div className="empty-state">No sessions found</div>
      ) : (
        <>
          <div className="session-card">
            <div className="session-card-header">
              <div>
                <strong>{session.username}</strong>
              </div>
              <div>
                {new Date(session.created_at).toLocaleString()}
              </div>
            </div>

            <div className="session-messages">
              {session.messages.map((msg, idx) => (
                <div key={idx} className={`message ${msg.role}`}>
                  <div className="message-role">
                    {msg.role === "user" ? "User" : "Agent"}
                  </div>
                  <div className="message-content">
                    {msg.content}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Pagination */}
          <div className="documents-pagination">
            <button
              disabled={page === 1}
              onClick={() => setPage((p) => p - 1)}
            >
              Prev
            </button>

            <span>
              Page {page} of {Math.ceil(total / PAGE_SIZE)}
            </span>

            <button
              disabled={page >= Math.ceil(total / PAGE_SIZE)}
              onClick={() => setPage((p) => p + 1)}
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default AdminSessions;
