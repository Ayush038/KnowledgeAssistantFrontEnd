import axios from "axios";

const API_BASE = process.env.REACT_APP_API_BASE_URL;

export const searchDocuments = async (query, top_k = 3) => {
  const res = await axios.post(
    `${API_BASE}/document/search`,
    {
      query,
      top_k,
    }
  );

  return res.data;
};
