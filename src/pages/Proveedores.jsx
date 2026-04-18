import { useState } from 'react'

const proveedoresData = [
  { id: 1, empresa: 'Distribuciones Norte S.L.', contacto: 'Roberto Gómez', email: 'rgomez@distnorte.com', telefono: '+34 911 234 567', categoria: 'Electrónica', estado: 'Activo', calificacion: 5 },
  { id: 2, empresa: 'Suministros del Sur', contacto: 'Elena Vargas', email: 'evargas@sumsur.com', telefono: '+34 954 345 678', categoria: 'Oficina', estado: 'Activo', calificacion: 4 },
  { id: 3, empresa: 'Materiales Ibéricos', contacto: 'Fernando Castro', email: 'fcastro@mativericos.com', telefono: '+34 932 456 789', categoria: 'Construcción', estado: 'Inactivo', calificacion: 3 },
  { id: 4, empresa: 'Tech Solutions S.A.', contacto: 'Sofía Herrera', email: 'sherrera@techsol.com', telefono: '+34 912 567 890', categoria: 'Electrónica', estado: 'Activo', calificacion: 5 },
  { id: 5, empresa: 'Alimentos Premium', contacto: 'Antonio Ramos', email: 'aramos@aliprem.com', telefono: '+34 963 678 901', categoria: 'Alimentación', estado: 'Activo', calificacion: 4 },
  { id: 6, empresa: 'Moda y Estilo', contacto: 'Lucía Mendoza', email: 'lmendoza@modaestilo.com', telefono: '+34 944 789 012', categoria: 'Textil', estado: 'Pendiente', calificacion: 0 },
]

const estadoClasses = {
  Activo: 'badge-green',
  Inactivo: 'badge-red',
  Pendiente: 'badge-yellow',
}

const categoriaColors = {
  Electrónica: 'badge-blue',
  Oficina: 'badge-yellow',
  Construcción: 'badge-red',
  Alimentación: 'badge-green',
  Textil: 'bg-purple-100 text-purple-800 badge',
}

function StarRating({ value }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className={`w-4 h-4 ${star <= value ? 'text-yellow-400' : 'text-gray-300'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

export default function Proveedores() {
  const [search, setSearch] = useState('')
  const [showModal, setShowModal] = useState(false)

  const filtered = proveedoresData.filter(
    (p) =>
      p.empresa.toLowerCase().includes(search.toLowerCase()) ||
      p.contacto.toLowerCase().includes(search.toLowerCase()) ||
      p.categoria.toLowerCase().includes(search.toLowerCase()),
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Proveedores</h1>
          <p className="text-gray-500 mt-1">Gestión de proveedores registrados</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="btn-primary flex items-center gap-2 self-start sm:self-auto"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Nuevo Proveedor
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="card text-center">
          <p className="text-3xl font-bold text-blue-600">{proveedoresData.length}</p>
          <p className="text-sm text-gray-500 mt-1">Total</p>
        </div>
        <div className="card text-center">
          <p className="text-3xl font-bold text-green-600">
            {proveedoresData.filter((p) => p.estado === 'Activo').length}
          </p>
          <p className="text-sm text-gray-500 mt-1">Activos</p>
        </div>
        <div className="card text-center">
          <p className="text-3xl font-bold text-red-500">
            {proveedoresData.filter((p) => p.estado === 'Inactivo').length}
          </p>
          <p className="text-sm text-gray-500 mt-1">Inactivos</p>
        </div>
        <div className="card text-center">
          <p className="text-3xl font-bold text-yellow-500">
            {proveedoresData.filter((p) => p.estado === 'Pendiente').length}
          </p>
          <p className="text-sm text-gray-500 mt-1">Pendientes</p>
        </div>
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
              placeholder="Buscar proveedor..."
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
                <th className="table-header">Empresa</th>
                <th className="table-header">Contacto</th>
                <th className="table-header">Email</th>
                <th className="table-header">Categoría</th>
                <th className="table-header">Calificación</th>
                <th className="table-header">Estado</th>
                <th className="table-header">Acciones</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {filtered.length > 0 ? (
                filtered.map((prov) => (
                  <tr key={prov.id} className="hover:bg-gray-50 transition-colors">
                    <td className="table-cell text-gray-400">#{prov.id}</td>
                    <td className="table-cell font-medium text-gray-900">{prov.empresa}</td>
                    <td className="table-cell">
                      <div>
                        <div className="font-medium text-gray-900">{prov.contacto}</div>
                        <div className="text-gray-400 text-xs">{prov.telefono}</div>
                      </div>
                    </td>
                    <td className="table-cell">{prov.email}</td>
                    <td className="table-cell">
                      <span className={categoriaColors[prov.categoria] || 'badge bg-gray-100 text-gray-700'}>
                        {prov.categoria}
                      </span>
                    </td>
                    <td className="table-cell">
                      {prov.calificacion > 0
                        ? <StarRating value={prov.calificacion} />
                        : <span className="text-gray-400 text-xs">Sin calificar</span>
                      }
                    </td>
                    <td className="table-cell">
                      <span className={estadoClasses[prov.estado]}>{prov.estado}</span>
                    </td>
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
                    No se encontraron proveedores con ese criterio.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="px-6 py-3 bg-gray-50 border-t border-gray-200 text-sm text-gray-500">
          Mostrando {filtered.length} de {proveedoresData.length} proveedores
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Nuevo Proveedor</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Empresa</label>
                <input type="text" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Nombre de la empresa" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Persona de contacto</label>
                <input type="text" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Nombre del contacto" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input type="email" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="contacto@empresa.com" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Categoría</label>
                <select className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="">Seleccionar categoría</option>
                  <option>Electrónica</option>
                  <option>Oficina</option>
                  <option>Construcción</option>
                  <option>Alimentación</option>
                  <option>Textil</option>
                </select>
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
