export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <section className="rounded-xl bg-white/5 border border-white/10 p-6">
        <h2 className="text-xl font-semibold mb-4">360° Client View</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-lg bg-surface/60 border border-white/10 p-4">
            <div className="text-4xl font-bold">36</div>
            <div className="text-sm text-muted">Total Clients</div>
          </div>
          <div className="rounded-lg bg-surface/60 border border-white/10 p-4">
            <div className="text-4xl font-bold">$4,000</div>
            <div className="text-sm text-muted">Average CPC</div>
          </div>
          <div className="rounded-lg bg-surface/60 border border-white/10 p-4">
            <div className="text-4xl font-bold">3.2%</div>
            <div className="text-sm text-muted">Conversion Rate</div>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="rounded-xl bg-white/5 border border-white/10 p-4">
          <h3 className="font-medium mb-3">SEO Performance</h3>
          <div className="h-28 rounded bg-surface/60 flex items-center justify-center text-muted">
            Chart Placeholder
          </div>
        </div>
        <div className="rounded-xl bg-white/5 border border-white/10 p-4">
          <h3 className="font-medium mb-3">Google Ads Performance</h3>
          <div className="h-28 rounded bg-surface/60 flex items-center justify-center text-muted">
            Chart Placeholder
          </div>
        </div>
        <div className="rounded-xl bg-white/5 border border-white/10 p-4">
          <h3 className="font-medium mb-3">Social Media Performance</h3>
          <div className="h-28 rounded bg-surface/60 flex items-center justify-center text-muted">
            Chart Placeholder
          </div>
        </div>
      </section>
    </div>
  );
}