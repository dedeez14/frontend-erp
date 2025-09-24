export default function Page() {
  return (
    <div className="space-y-6">
      <section>
        <h1 className="text-xl font-semibold">Welcome back 👋</h1>
        <p className="text-sm text-gray-600">
          Ringkasan performa perusahaan hari ini.
        </p>
      </section>

      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {["Revenue", "Expenses", "AR", "AP"].map((kpi) => (
          <div key={kpi} className="rounded-xl border bg-white p-4">
            <div className="text-sm text-gray-500">{kpi}</div>
            <div className="mt-2 text-2xl font-bold">IDR 0</div>
            <div className="mt-1 text-xs text-emerald-600">+0% vs last week</div>
          </div>
        ))}
      </section>

      <section className="grid gap-3 lg:grid-cols-3">
        <div className="rounded-xl border bg-white p-4 lg:col-span-2">
          <div className="mb-3 text-sm font-medium">Sales Overview</div>
          <div className="h-64 rounded-md border border-dashed" />
        </div>
        <div className="rounded-xl border bg-white p-4">
          <div className="mb-3 text-sm font-medium">Recent Activity</div>
          <ul className="space-y-2 text-sm">
            <li>• User A created invoice INV-001</li>
            <li>• Stock transfer TRF-008</li>
            <li>• Payment received PMT-019</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
