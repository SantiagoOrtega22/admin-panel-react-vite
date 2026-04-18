import { useNavigate } from 'react-router-dom'

export default function Logout() {
  const navigate = useNavigate()

  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="card max-w-md w-full text-center space-y-6">
        {/* Icon */}
        <div className="flex justify-center">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
            <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
          </div>
        </div>

        <div>
          <h1 className="text-2xl font-bold text-gray-900">Cerrar Sesión</h1>
          <p className="text-gray-500 mt-2">
            ¿Estás seguro de que deseas cerrar tu sesión? Perderás el acceso al panel hasta que vuelvas a iniciar sesión.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={() => navigate('/dashboard')}
            className="btn-secondary"
          >
            Cancelar
          </button>
          <button
            onClick={() => {
              // In a real app, clear auth tokens/session here
              alert('Sesión cerrada. En una aplicación real, aquí se limpiarían los tokens de autenticación.')
              navigate('/dashboard')
            }}
            className="btn-danger"
          >
            Sí, cerrar sesión
          </button>
        </div>

        <p className="text-xs text-gray-400">
          Serás redirigido al dashboard de demostración al confirmar.
        </p>
      </div>
    </div>
  )
}
