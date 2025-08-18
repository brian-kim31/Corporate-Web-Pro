export default function ReportsPage() {
  const mockReports = [
    { id: 1, name: 'Monthly Performance Report', date: 'Dec 2024', status: 'generated', type: 'PDF' },
    { id: 2, name: 'Weekly SEO Update', date: 'Week 50', status: 'scheduled', type: 'Excel' },
    { id: 3, name: 'Q4 Marketing Summary', date: 'Q4 2024', status: 'generating', type: 'PDF' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Reports</h2>
        <button className="px-4 py-2 bg-accent text-black rounded font-medium hover:bg-accent/90">
          Generate New Report
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-surface/60 border border-white/10 rounded-lg p-4">
          <div className="text-2xl font-bold">24</div>
          <div className="text-sm text-muted">Total Reports</div>
        </div>
        <div className="bg-surface/60 border border-white/10 rounded-lg p-4">
          <div className="text-2xl font-bold">8</div>
          <div className="text-sm text-muted">This Month</div>
        </div>
        <div className="bg-surface/60 border border-white/10 rounded-lg p-4">
          <div className="text-2xl font-bold">3</div>
          <div className="text-sm text-muted">Scheduled</div>
        </div>
      </div>

      <div className="bg-surface/60 border border-white/10 rounded-xl overflow-hidden">
        <table className="w-full">
          <thead className="bg-white/5">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted uppercase tracking-wider">Report Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted uppercase tracking-wider">Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted uppercase tracking-wider">Type</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted uppercase tracking-wider">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {mockReports.map((report) => (
              <tr key={report.id} className="hover:bg-white/5">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium">{report.name}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-muted">
                  {report.date}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-muted">
                  {report.type}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                    report.status === 'generated' ? 'bg-green-100 text-green-800' :
                    report.status === 'scheduled' ? 'bg-blue-100 text-blue-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {report.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <button className="text-accent hover:text-accent/80 mr-3">Download</button>
                  <button className="text-accent hover:text-accent/80">Share</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}