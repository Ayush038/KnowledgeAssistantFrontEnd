import axios from "axios";

const API_BASE = process.env.REACT_APP_API_BASE_URL;

export const createChatSession = async (title = null) => {
  const res = await axios.post(`${API_BASE}/chat/session`, { title });
  return res.data;
};

export const updateChatSession = async (sessionId, title) => {
  const res = await axios.patch(
    `${API_BASE}/chat/session/${sessionId}`,
    { title }
  );
  return res.data;
};

export const getChatSessions = async () => {
  const res = await axios.get(`${API_BASE}/chat/sessions`);
  return res.data;
};

export const getChatHistory = async (sessionId) => {
  const res = await axios.get(
    `${API_BASE}/chat/history/${sessionId}`
  );
  return res.data;
};

export const askQuestion = async (payload) => {
  const res = await axios.post(
    `${API_BASE}/document/ask`,
    payload
  );
  return res.data;
};
