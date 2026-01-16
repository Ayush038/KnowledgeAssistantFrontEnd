import { useEffect, useMemo, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import {
  getAdminDocuments,
  toggleAdminDocument,
} from "../../services/adminService";

const PAGE_SIZE = 6;

const AdminDocuments = () => {
  const { token } = useAuth();

  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);

  const [userFilter, setUserFilter] = useState("");
  const [nameFilter, setNameFilter] = useState("");

  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    if (!token) return;

    const fetchDocs = async () => {
      try {
        const data = await getAdminDocuments(token);
        setDocuments(data);
      } catch (err) {
        console.error("Failed to fetch admin documents", err);
      } finally {
        setLoading(false);
      }
    };

    fetchDocs();
  }, [token]);

  const users = useMemo(() => {
    const set = new Set(documents.map((d) => d.uploaded_by));
    return Array.from(set);
  }, [documents]);

  const filteredDocuments = useMemo(() => {
    return documents.filter((doc) => {
      const matchUser = userFilter
        ? doc.uploaded_by === userFilter
        : true;

      const matchName = nameFilter
        ? doc.original_filename
            .toLowerCase()
            .includes(nameFilter.toLowerCase())
        : true;

      return matchUser && matchName;
    });
  }, [documents, userFilter, nameFilter]);

  const totalPages = Math.ceil(filteredDocuments.length / PAGE_SIZE);

  const paginatedDocuments = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return filteredDocuments.slice(start, start + PAGE_SIZE);
  }, [filteredDocuments, currentPage]);

  const handleToggle = async (docId) => {
    const prev = documents;

    setDocuments((docs) =>
      docs.map((d) =>
        d._id === docId ? { ...d, is_active: !d.is_active } : d
      )
    );

    try {
      await toggleAdminDocument(token, docId);
    } catch (err) {
      console.error("Toggle failed, reverting", err);
      setDocuments(prev);
    }
  };

  if (loading) {
    return <div>Loading documents…</div>;
  }

  return (
    <div className="admin-documents">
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

        <input
          type="text"
          placeholder="Search by document name"
          value={nameFilter}
          onChange={(e) => {
            setNameFilter(e.target.value);
            setCurrentPage(1);
          }}
        />
      </div>

      <div className="documents-table-card">
        <table>
          <thead>
            <tr>
              <th>Document</th>
              <th>Uploaded By</th>
              <th>Created At</th>
              <th>Chunks</th>
              <th>Status</th>
              <th>Active</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {paginatedDocuments.map((doc) => (
              <tr key={doc._id}>
                <td>{doc.original_filename}</td>
                <td>{doc.uploaded_by}</td>
                <td>
                  {new Date(doc.created_at).toLocaleDateString()}
                </td>
                <td>{doc.chunk_count}</td>
                <td>{doc.status}</td>
                <td>{doc.is_active ? "Yes" : "No"}</td>
                <td>
                  <button onClick={() => handleToggle(doc._id)}>
                    {doc.is_active ? "Disable" : "Enable"}
                  </button>
                </td>
              </tr>
            ))}

            {!paginatedDocuments.length && (
              <tr>
                <td colSpan="7">No documents found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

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

export default AdminDocuments;
