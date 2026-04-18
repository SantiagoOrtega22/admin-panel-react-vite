import { useState } from 'react'

const usuariosData = [
  { id: 1, nombre: 'Admin General', email: 'admin@adminpanel.com', rol: 'Administrador', departamento: 'TI', estado: 'Activo', ultimoAcceso: '18/04/2026 09:30', avatar: 'AG' },
  { id: 2, nombre: 'María González', email: 'm.gonzalez@adminpanel.com', rol: 'Editor', departamento: 'Ventas', estado: 'Activo', ultimoAcceso: '17/04/2026 14:15', avatar: 'MG' },
  { id: 3, nombre: 'Luis Moreno', email: 'l.moreno@adminpanel.com', rol: 'Visor', departamento: 'Logística', estado: 'Activo', ultimoAcceso: '16/04/2026 11:00', avatar: 'LM' },
  { id: 4, nombre: 'Carmen Reyes', email: 'c.reyes@adminpanel.com', rol: 'Editor', departamento: 'Marketing', estado: 'Inactivo', ultimoAcceso: '10/04/2026 08:45', avatar: 'CR' },
  { id: 5, nombre: 'Jorge Navarro', email: 'j.navarro@adminpanel.com', rol: 'Administrador', departamento: 'TI', estado: 'Activo', ultimoAcceso: '18/04/2026 07:00', avatar: 'JN' },
  { id: 6, nombre: 'Patricia Vega', email: 'p.vega@adminpanel.com', rol: 'Visor', departamento: 'Finanzas', estado: 'Pendiente', ultimoAcceso: 'Nunca', avatar: 'PV' },
]

const rolColors = {
  Administrador: 'badge-red',
  Editor: 'badge-blue',
  Visor: 'badge-green',
}

const estadoClasses = {
  Activo: 'badge-green',
  Inactivo: 'badge-red',
  Pendiente: 'badge-yellow',
}

const avatarColors = [
  'bg-blue-500',
  'bg-purple-500',
  'bg-green-500',
  'bg-yellow-500',
  'bg-red-500',
  'bg-pink-500',
]

export default function Usuarios() {
  const [search, setSearch] = useState('')
  const [showModal, setShowModal] = useState(false)

  const filtered = usuariosData.filter(
    (u) =>
      u.nombre.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      u.rol.toLowerCase().includes(search.toLowerCase()) ||
      u.departamento.toLowerCase().includes(search.toLowerCase()),
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Usuarios</h1>
          <p className="text-gray-500 mt-1">Gestión de usuarios del sistema</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="btn-primary flex items-center gap-2 self-start sm:self-auto"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Nuevo Usuario
        </button>
      </div>

      {/* Role distribution */}
      <div className="grid grid-cols-3 gap-4">
        {['Administrador', 'Editor', 'Visor'].map((rol) => (
          <div key={rol} className="card text-center">
            <p className="text-3xl font-bold text-gray-800">
              {usuariosData.filter((u) => u.rol === rol).length}
            </p>
            <p className="text-sm text-gray-500 mt-1">{rol}es</p>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="card p-0 overflow-hidden">
        <div className="p-4 border-b border-gray-200">
          <div className="relative max-w-sm">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Buscar usuario..."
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
                <th className="table-header">Usuario</th>
                <th className="table-header">Rol</th>
                <th className="table-header">Departamento</th>
                <th className="table-header">Estado</th>
                <th className="table-header">Último Acceso</th>
                <th className="table-header">Acciones</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {filtered.length > 0 ? (
                filtered.map((usuario, index) => (
                  <tr key={usuario.id} className="hover:bg-gray-50 transition-colors">
                    <td className="table-cell">
                      <div className="flex items-center gap-3">
                        <div className={`w-9 h-9 rounded-full ${avatarColors[index % avatarColors.length]} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}>
                          {usuario.avatar}
                        </div>
                        <div>
                          <div className="font-medium text-gray-900">{usuario.nombre}</div>
                          <div className="text-gray-400 text-xs">{usuario.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="table-cell">
                      <span className={rolColors[usuario.rol]}>{usuario.rol}</span>
                    </td>
                    <td className="table-cell">{usuario.departamento}</td>
                    <td className="table-cell">
                      <span className={estadoClasses[usuario.estado]}>{usuario.estado}</span>
                    </td>
                    <td className="table-cell text-gray-500">{usuario.ultimoAcceso}</td>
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
                  <td colSpan={6} className="px-6 py-8 text-center text-gray-400 text-sm">
                    No se encontraron usuarios con ese criterio.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="px-6 py-3 bg-gray-50 border-t border-gray-200 text-sm text-gray-500">
          Mostrando {filtered.length} de {usuariosData.length} usuarios
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Nuevo Usuario</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nombre completo</label>
                <input type="text" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Nombre del usuario" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input type="email" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="usuario@adminpanel.com" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Rol</label>
                <select className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="">Seleccionar rol</option>
                  <option>Administrador</option>
                  <option>Editor</option>
                  <option>Visor</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Departamento</label>
                <input type="text" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Ej: Ventas, TI, Finanzas..." />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Contraseña</label>
                <input type="password" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="••••••••" />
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
