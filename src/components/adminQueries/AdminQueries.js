import { useEffect, useMemo, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { getAdminQueries } from "../../services/adminService";

const PAGE_SIZE = 6;

const AdminQueries = () => {
  const { token } = useAuth();

  const [queries, setQueries] = useState([]);
  const [loading, setLoading] = useState(true);

  const [userFilter, setUserFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    if (!token) return;

    const fetchQueries = async () => {
      try {
        const res = await getAdminQueries(token);
        setQueries(res);
      } catch (err) {
        console.error("Failed to load queries", err);
      } finally {
        setLoading(false);
      }
    };

    fetchQueries();
  }, [token]);

  const users = useMemo(() => {
    return Array.from(new Set(queries.map((q) => q.user)));
  }, [queries]);

  const filteredQueries = useMemo(() => {
    return userFilter
      ? queries.filter((q) => q.user === userFilter)
      : queries;
  }, [queries, userFilter]);

  const totalPages = Math.ceil(filteredQueries.length / PAGE_SIZE);

  const paginatedQueries = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return filteredQueries.slice(start, start + PAGE_SIZE);
  }, [filteredQueries, currentPage]);

  if (loading) return <div>Loading queries…</div>;

  return (
    <div className="admin-documents">
      {/* Filters */}
      <div className="documents-filters">
        <select
          value={userFilter}
          onChange={(e) => {
            setUserFilter(e.target.value);
            setCurrentPage(1);
          }}
        >
          <option value="">All Users</option>
          {users.map((u) => (
            <option key={u} value={u}>
              {u}
            </option>
          ))}
        </select>
      </div>

      {/* Table */}
      <div className="documents-table-card">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>User</th>
              <th>Query</th>
              <th>Created At</th>
            </tr>
          </thead>

          <tbody>
            {paginatedQueries.map((q, index) => (
              <tr key={index}>
                <td>
                  {(currentPage - 1) * PAGE_SIZE + index + 1}
                </td>
                <td>{q.user}</td>
                <td>{q.content}</td>
                <td>
                  {new Date(q.created_at).toLocaleString()}
                </td>
              </tr>
            ))}

            {!paginatedQueries.length && (
              <tr>
                <td colSpan="4">No queries found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="documents-pagination">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => p - 1)}
          >
            Prev
          </button>

          <span>
            Page {currentPage} of {totalPages}
          </span>

          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((p) => p + 1)}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default AdminQueries;
