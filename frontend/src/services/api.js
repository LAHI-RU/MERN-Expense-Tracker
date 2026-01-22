import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { "Content-Type": "application/json" }
});

// ---- Expenses ----
export async function fetchExpenses({ month, category }) {
  const params = {};
  if (month) params.month = month;
  if (category) params.category = category;

  const res = await api.get("/api/expenses", { params });
  return res.data; // { success, message, data }
}

export async function createExpense(payload) {
  const res = await api.post("/api/expenses", payload);
  return res.data;
}

export async function deleteExpense(id) {
  const res = await api.delete(`/api/expenses/${id}`);
  return res.data;
}
