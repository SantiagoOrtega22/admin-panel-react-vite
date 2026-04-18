const stats = [
  {
    title: 'Total Clientes',
    value: '1,284',
    change: '+12%',
    positive: true,
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
          d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    color: 'bg-blue-500',
  },
  {
    title: 'Proveedores Activos',
    value: '48',
    change: '+3%',
    positive: true,
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
          d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    color: 'bg-green-500',
  },
  {
    title: 'Usuarios del Sistema',
    value: '23',
    change: '-2%',
    positive: false,
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
          d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    ),
    color: 'bg-purple-500',
  },
  {
    title: 'Ventas del Mes',
    value: '$84,520',
    change: '+8%',
    positive: true,
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
          d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    color: 'bg-yellow-500',
  },
]

const recentActivity = [
  { action: 'Nuevo cliente registrado', user: 'Ana García', time: 'Hace 5 min', type: 'cliente' },
  { action: 'Proveedor actualizado', user: 'Carlos López', time: 'Hace 23 min', type: 'proveedor' },
  { action: 'Usuario creado', user: 'Admin', time: 'Hace 1 h', type: 'usuario' },
  { action: 'Cliente eliminado', user: 'Laura Martínez', time: 'Hace 2 h', type: 'cliente' },
  { action: 'Nuevo proveedor registrado', user: 'Pedro Sánchez', time: 'Hace 3 h', type: 'proveedor' },
]

const typeColors = {
  cliente: 'badge-blue',
  proveedor: 'badge-green',
  usuario: 'badge-yellow',
}

export default function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 mt-1">Bienvenido al panel de administración</p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.title} className="card flex items-center gap-4">
            <div className={`${stat.color} p-3 rounded-xl text-white flex-shrink-0`}>
              {stat.icon}
            </div>
            <div>
              <p className="text-sm text-gray-500">{stat.title}</p>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              <p className={`text-xs font-medium mt-0.5 ${stat.positive ? 'text-green-600' : 'text-red-500'}`}>
                {stat.change} vs mes anterior
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Recent activity */}
      <div className="card">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Actividad Reciente</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr>
                <th className="table-header">Acción</th>
                <th className="table-header">Usuario</th>
                <th className="table-header">Tipo</th>
                <th className="table-header">Tiempo</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {recentActivity.map((item, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="table-cell font-medium">{item.action}</td>
                  <td className="table-cell">{item.user}</td>
                  <td className="table-cell">
                    <span className={typeColors[item.type]}>
                      {item.type}
                    </span>
                  </td>
                  <td className="table-cell text-gray-400">{item.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
