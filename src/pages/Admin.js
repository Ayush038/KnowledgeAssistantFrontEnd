import { useState } from "react";
import AdminModal from "../components/adminDashboard/AdminModal";
import AdminDocuments from "../components/adminDocuments/AdminDocuments";
import Navbar from "../components/Navbar";
import AdminStats from "../components/adminDashboard/adminStats/AdminStats";
import AdminActions from "../components/adminDashboard/adminAction/AdminActions";
import AdminQueries from "../components/adminQueries/AdminQueries";
import AdminSessions from "../components/adminSessions/AdminSessions";
import AdminLLMUsage from "../components/adminUsage/AdminLLMUsage";

const Admin = () => {
  const [activeModal, setActiveModal] = useState(null);

  return (
    <div className="admin-page">
      <Navbar/>

      <div className="admin-content">
        <AdminStats/>

        <AdminActions onOpen={setActiveModal} />
      </div>

      <AdminModal
        open={activeModal === "documents"}
        onClose={() => setActiveModal(null)}
        title="Manage Documents"
      >
        <AdminDocuments />
      </AdminModal>
      <AdminModal
        open={activeModal === "queries"}
        onClose={() => setActiveModal(null)}
        title="All User Queries"
        >
        <AdminQueries />
    </AdminModal>
    <AdminModal
    open={activeModal === "sessions"}
    onClose={() => setActiveModal(null)}
    title="User Sessions"
    >
    <AdminSessions />
    </AdminModal>
    <AdminModal
    open={activeModal === "tokens"}
    onClose={() => setActiveModal(null)}
    title="LLM Usage & API Cost"
    >
    <AdminLLMUsage />
    </AdminModal>
    </div>
  );
};

export default Admin;
