import { useEffect, useState } from "react";
import ExpenseForm from "./components/ExpenseForm";
import Filters from "./components/Filters";
import ExpenseList from "./components/ExpenseList";
import Summary from "./components/Summary";
import { fetchExpenses, createExpense, deleteExpense } from "./services/api";

export default function App() {
  const [expenses, setExpenses] = useState([]);
  const [month, setMonth] = useState(() =>
    new Date().toISOString().slice(0, 7),
  ); // YYYY-MM
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function load() {
    try {
      setError("");
      setLoading(true);
      const res = await fetchExpenses({ month, category });
      setExpenses(res.data);
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err.message ||
          "Failed to load expenses",
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [month, category]);

  async function handleCreate(payload) {
    try {
      setSubmitting(true);
      setError("");
      const res = await createExpense(payload);
      setExpenses((prev) => [res.data, ...prev]);
    } catch (err) {
      const apiMsg = err?.response?.data?.message;
      const apiErrors = err?.response?.data?.errors;
      if (apiErrors?.length) setError(`${apiMsg}: ${apiErrors.join(", ")}`);
      else setError(apiMsg || err.message || "Failed to create expense");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(id) {
    try {
      setError("");
      await deleteExpense(id);
      setExpenses((prev) => prev.filter((e) => e._id !== id));
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err.message ||
          "Failed to delete expense",
      );
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <div className="mx-auto max-w-2xl px-4 py-10">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              Expense Tracker
            </h1>
          </div>

          <button
            onClick={load}
            className="rounded-lg border bg-white px-3 py-2 text-sm font-medium hover:bg-gray-50"
          >
            Refresh
          </button>
        </div>

        {error ? (
          <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
            {error}
          </div>
        ) : null}

        <div className="mt-6 space-y-4">
          <Summary expenses={expenses} />
          <Filters
            month={month}
            category={category}
            onChange={({ month, category }) => {
              setMonth(month);
              setCategory(category);
            }}
          />
          <ExpenseForm onCreate={handleCreate} submitting={submitting} />
        </div>

        <div className="mt-6">
          <h2 className="text-sm font-semibold text-gray-800">Expenses</h2>

          {loading ? (
            <div className="mt-3 rounded-xl border bg-white p-5 text-sm text-gray-600">
              Loading expenses...
            </div>
          ) : expenses.length === 0 ? (
            <div className="mt-3 rounded-xl border bg-white p-5 text-sm text-gray-600">
              No expenses found for this filter.
            </div>
          ) : (
            <div className="mt-3">
              <ExpenseList expenses={expenses} onDelete={handleDelete} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
