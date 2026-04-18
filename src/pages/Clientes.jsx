import { useState } from 'react'

const clientesData = [
    { id: 1, nombre: 'Ana García', email: 'ana.garcia@email.com', telefono: '+57 3112345678', ciudad: 'Bogotá', estado: 'Activo', compras: 32 },
  { id: 2, nombre: 'Carlos López', email: 'carlos.lopez@email.com', telefono: '+57 3209456789', ciudad: 'Medellín', estado: 'Activo', compras: 18 },
  { id: 3, nombre: 'Laura Martínez', email: 'laura.martinez@email.com', telefono: '+57 3152567890', ciudad: 'Cali', estado: 'Inactivo', compras: 5 },
  { id: 4, nombre: 'Pedro Sánchez', email: 'pedro.sanchez@email.com', telefono: '+57 3165678901', ciudad: 'Barranquilla', estado: 'Activo', compras: 47 },
  { id: 5, nombre: 'María Fernández', email: 'maria.fernandez@email.com', telefono: '+57 3124789012', ciudad: 'Cartagena', estado: 'Activo', compras: 23 },
  { id: 6, nombre: 'Juan Torres', email: 'juan.torres@email.com', telefono: '+57 3187890123', ciudad: 'Bucaramanga', estado: 'Pendiente', compras: 0 },
  { id: 7, nombre: 'Isabel Ruiz', email: 'isabel.ruiz@email.com', telefono: '+57 3102901234', ciudad: 'Santa Marta', estado: 'Activo', compras: 11 },
  { id: 8, nombre: 'Miguel Díaz', email: 'miguel.diaz@email.com', telefono: '+57 3219012345', ciudad: 'Manizales', estado: 'Inactivo', compras: 3 },
]

const estadoClasses = {
  Activo: 'badge-green',
  Inactivo: 'badge-red',
  Pendiente: 'badge-yellow',
}

export default function Clientes() {
  const [search, setSearch] = useState('')
  const [showModal, setShowModal] = useState(false)

  const filtered = clientesData.filter(
    (c) =>
      c.nombre.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase()) ||
      c.ciudad.toLowerCase().includes(search.toLowerCase()),
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Clientes</h1>
          <p className="text-gray-500 mt-1">Gestión de clientes registrados</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="btn-primary flex items-center gap-2 self-start sm:self-auto"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Nuevo Cliente
        </button>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-4">
        <div className="card text-center">
          <p className="text-3xl font-bold text-blue-600">{clientesData.length}</p>
          <p className="text-sm text-gray-500 mt-1">Total</p>
        </div>
        <div className="card text-center">
          <p className="text-3xl font-bold text-green-600">
            {clientesData.filter((c) => c.estado === 'Activo').length}
          </p>
          <p className="text-sm text-gray-500 mt-1">Activos</p>
        </div>
        <div className="card text-center">
          <p className="text-3xl font-bold text-red-500">
            {clientesData.filter((c) => c.estado === 'Inactivo').length}
          </p>
          <p className="text-sm text-gray-500 mt-1">Inactivos</p>
        </div>
      </div>

      {/* Table card */}
      <div className="card p-0 overflow-hidden">
        {/* Search bar */}
        <div className="p-4 border-b border-gray-200">
          <div className="relative max-w-sm">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Buscar cliente..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 pr-4 py-2 w-full border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="table-header">ID</th>
                <th className="table-header">Nombre</th>
                <th className="table-header">Email</th>
                <th className="table-header">Teléfono</th>
                <th className="table-header">Ciudad</th>
                <th className="table-header">Estado</th>
                <th className="table-header">Compras</th>
                <th className="table-header">Acciones</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {filtered.length > 0 ? (
                filtered.map((cliente) => (
                  <tr key={cliente.id} className="hover:bg-gray-50 transition-colors">
                    <td className="table-cell text-gray-400">#{cliente.id}</td>
                    <td className="table-cell font-medium text-gray-900">{cliente.nombre}</td>
                    <td className="table-cell">{cliente.email}</td>
                    <td className="table-cell">{cliente.telefono}</td>
                    <td className="table-cell">{cliente.ciudad}</td>
                    <td className="table-cell">
                      <span className={estadoClasses[cliente.estado]}>{cliente.estado}</span>
                    </td>
                    <td className="table-cell">{cliente.compras}</td>
                    <td className="table-cell">
                      <div className="flex items-center gap-2">
                        <button className="text-blue-600 hover:text-blue-800 text-xs font-medium">Editar</button>
                        <button className="text-red-500 hover:text-red-700 text-xs font-medium">Eliminar</button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={8} className="px-6 py-8 text-center text-gray-400 text-sm">
                    No se encontraron clientes con ese criterio.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="px-6 py-3 bg-gray-50 border-t border-gray-200 text-sm text-gray-500">
          Mostrando {filtered.length} de {clientesData.length} clientes
        </div>
      </div>

      {/* Simple modal placeholder */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Nuevo Cliente</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nombre completo</label>
                <input type="text" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Ej: Juan Pérez" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input type="email" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="juan@email.com" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Teléfono</label>
                <input type="tel" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="+34 600 000 000" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Ciudad</label>
                <input type="text" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Madrid" />
              </div>
            </div>
            <div className="flex justify-end gap-3 mt-6">
              <button onClick={() => setShowModal(false)} className="btn-secondary">Cancelar</button>
              <button onClick={() => setShowModal(false)} className="btn-primary">Guardar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
