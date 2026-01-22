export default function Summary({ expenses }) {
  const total = expenses.reduce((sum, e) => sum + (Number(e.amount) || 0), 0);
  const count = expenses.length;

  const byCategory = expenses.reduce((acc, e) => {
    acc[e.category] = (acc[e.category] || 0) + (Number(e.amount) || 0);
    return acc;
  }, {});

  const categories = Object.keys(byCategory).sort();

  return (
    <div className="grid gap-3 sm:grid-cols-3">
      <div className="rounded-xl border bg-white p-4 shadow-sm">
        <p className="text-xs text-gray-600">Total</p>
        <p className="mt-1 text-lg font-semibold">Rs. {total.toFixed(2)}</p>
      </div>

      <div className="rounded-xl border bg-white p-4 shadow-sm">
        <p className="text-xs text-gray-600">Count</p>
        <p className="mt-1 text-lg font-semibold">{count}</p>
      </div>

      <div className="rounded-xl border bg-white p-4 shadow-sm">
        <p className="text-xs text-gray-600">By category</p>
        <div className="mt-2 space-y-1">
          {categories.length === 0 ? (
            <p className="text-sm text-gray-600">No data</p>
          ) : (
            categories.map((c) => (
              <div key={c} className="flex items-center justify-between text-sm">
                <span className="text-gray-700">{c}</span>
                <span className="font-medium">Rs. {byCategory[c].toFixed(2)}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
