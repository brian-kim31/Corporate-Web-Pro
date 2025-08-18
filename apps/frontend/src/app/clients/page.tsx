export default function ClientsPage() {
  const mockClients = [
    { id: 1, name: 'Acme Corp', status: 'active', services: 4, lastActive: '2 hours ago' },
    { id: 2, name: 'TechStart Inc', status: 'active', services: 3, lastActive: '1 day ago' },
    { id: 3, name: 'Global Solutions', status: 'pending', services: 1, lastActive: '3 days ago' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Client Management</h2>
        <button className="px-4 py-2 bg-accent text-black rounded font-medium hover:bg-accent/90">
          Add New Client
        </button>
      </div>

      <div className="bg-surface/60 border border-white/10 rounded-xl overflow-hidden">
        <table className="w-full">
          <thead className="bg-white/5">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted uppercase tracking-wider">Client</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted uppercase tracking-wider">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted uppercase tracking-wider">Services</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted uppercase tracking-wider">Last Active</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {mockClients.map((client) => (
              <tr key={client.id} className="hover:bg-white/5">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium">{client.name}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                    client.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {client.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-muted">
                  {client.services} services
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-muted">
                  {client.lastActive}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <button className="text-accent hover:text-accent/80 mr-3">View</button>
                  <button className="text-accent hover:text-accent/80">Edit</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}