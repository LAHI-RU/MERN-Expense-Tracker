import { useState } from "react";

const categories = ["food", "travel", "bills", "shopping", "other"];

export default function ExpenseForm({ onCreate, submitting }) {
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("food");
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [note, setNote] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    // convert amount to number
    await onCreate({
      amount: Number(amount),
      category,
      date,
      note
    });

    setAmount("");
    setNote("");
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-xl border bg-white p-5 shadow-sm">
      <h2 className="text-sm font-semibold">Add Expense</h2>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div>
          <label className="text-xs font-medium text-gray-700">Amount *</label>
          <input
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            type="number"
            step="0.01"
            min="0"
            placeholder="e.g., 1200"
            className="mt-1 w-full rounded-lg border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-gray-900/10"
            required
          />
        </div>

        <div>
          <label className="text-xs font-medium text-gray-700">Category *</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="mt-1 w-full rounded-lg border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-gray-900/10"
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="text-xs font-medium text-gray-700">Date *</label>
          <input
            value={date}
            onChange={(e) => setDate(e.target.value)}
            type="date"
            className="mt-1 w-full rounded-lg border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-gray-900/10"
            required
          />
        </div>

        <div>
          <label className="text-xs font-medium text-gray-700">Note</label>
          <input
            value={note}
            onChange={(e) => setNote(e.target.value)}
            type="text"
            placeholder="Optional..."
            className="mt-1 w-full rounded-lg border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-gray-900/10"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="mt-4 rounded-lg bg-black px-4 py-2 text-sm font-medium text-white hover:opacity-90 disabled:opacity-50"
      >
        {submitting ? "Adding..." : "Add Expense"}
      </button>

      <p className="mt-2 text-xs text-gray-500">
        Amount must be greater than 0. Category must be valid.
      </p>
    </form>
  );
}
