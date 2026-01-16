import axios from "axios";

const API_BASE = process.env.REACT_APP_API_BASE_URL;

export const getAdminUsage = async (token) => {
  const res = await axios.get(`${API_BASE}/admin/usage`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return res.data.stats;
};

export const getAdminDocuments = async (token) => {
  const res = await axios.get(`${API_BASE}/admin/documents`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data.documents;
};

export const toggleAdminDocument = async (token, documentId) => {
  const res = await axios.patch(
    `${API_BASE}/admin/documents/${documentId}/toggle`,
    {},
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );
  return res.data;
};

export const getAdminQueries = async (token) => {
  const res = await axios.get(`${API_BASE}/admin/queries`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data.queries;
};

export const getAdminSessions = async (
  token,
  { page = 1, limit = 1, user_id }
) => {
  const res = await axios.get(`${API_BASE}/admin/conversations`, {
    headers: { Authorization: `Bearer ${token}` },
    params: {
      page,
      limit,
      user_id,
    },
  });

  return res.data;
};

export const getAdminUsers = async (token) => {
  const res = await axios.get(`${API_BASE}/admin/users`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

export const getAdminLLMUsageSummary = async (token) => {
  const res = await axios.get(
    `${API_BASE}/admin/llm-usage/summary`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return res.data.summary;
};

export const getAdminLLMUsageByUser = async (token) => {
  const res = await axios.get(
    `${API_BASE}/admin/llm-usage/users`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return res.data.users;
};