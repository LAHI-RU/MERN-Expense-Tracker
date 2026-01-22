const categories = ["", "food", "travel", "bills", "shopping", "other"];

export default function Filters({ month, category, onChange }) {
  return (
    <div className="rounded-xl border bg-white p-4 shadow-sm">
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className="text-xs font-medium text-gray-700">Month (YYYY-MM)</label>
          <input
            value={month}
            onChange={(e) => onChange({ month: e.target.value, category })}
            type="month"
            className="mt-1 w-full rounded-lg border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-gray-900/10"
          />
        </div>

        <div>
          <label className="text-xs font-medium text-gray-700">Category</label>
          <select
            value={category}
            onChange={(e) => onChange({ month, category: e.target.value })}
            className="mt-1 w-full rounded-lg border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-gray-900/10"
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c === "" ? "All" : c}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
