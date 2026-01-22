export default function ExpenseList({ expenses, onDelete }) {
  return (
    <ul className="space-y-3">
      {expenses.map((e) => (
        <li key={e._id} className="rounded-xl border bg-white p-4 shadow-sm">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-base font-semibold">Rs. {e.amount}</span>
                <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-700">
                  {e.category}
                </span>
              </div>
              <p className="mt-1 text-sm text-gray-600">
                {new Date(e.date).toLocaleDateString()}
                {e.note ? ` • ${e.note}` : ""}
              </p>
            </div>

            <button
              onClick={() => onDelete(e._id)}
              className="shrink-0 rounded-lg border px-3 py-1.5 text-xs font-medium hover:bg-gray-50"
            >
              Delete
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
