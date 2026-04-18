# Panel Administrativo Web – React + Vite

Panel administrativo moderno construido con **React**, **Vite** y **Tailwind CSS**, con navegación mediante **react-router-dom**.

---

## 📸 Características

- **Dashboard** con estadísticas y actividad reciente
- **Clientes** – tabla con búsqueda, badges de estado y modal para nuevo registro
- **Proveedores** – tabla con calificación por estrellas, categorías y modal
- **Usuarios** – tabla con avatares, roles y departamentos
- **Logout** – pantalla de confirmación de cierre de sesión
- Sidebar fijo en escritorio + Navbar responsive con menú hamburguesa para móviles
- Estilos profesionales con Tailwind CSS
- Navegación sin recarga usando `NavLink`

---

## 🛠️ Tecnologías

| Tecnología | Versión |
|---|---|
| React | 18 |
| Vite | 5 |
| Tailwind CSS | 3 |
| react-router-dom | 6 |

---

## 🚀 Instalación y uso

### Requisitos previos

- **Node.js** ≥ 18
- **npm** ≥ 9

### Pasos

```bash
# 1. Clonar el repositorio
git clone https://github.com/SantiagoOrtega22/admin-panel-react-vite.git
cd admin-panel-react-vite

# 2. Instalar dependencias
npm install

# 3. Iniciar el servidor de desarrollo
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`.

### Scripts disponibles

| Script | Descripción |
|---|---|
| `npm run dev` | Inicia el servidor de desarrollo con HMR |
| `npm run build` | Genera la build de producción en `/dist` |
| `npm run preview` | Sirve la build de producción localmente |
| `npm run lint` | Ejecuta ESLint sobre el código fuente |

---

## 📁 Estructura del proyecto

```
admin-panel-react-vite/
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── package.json
└── src/
    ├── main.jsx          # Punto de entrada
    ├── App.jsx           # Configuración de rutas
    ├── index.css         # Estilos globales + utilidades Tailwind
    ├── assets/
    ├── components/
    │   ├── Layout.jsx    # Estructura principal (Sidebar + Outlet)
    │   ├── Navbar.jsx    # Barra de navegación móvil
    │   └── Sidebar.jsx   # Menú lateral escritorio
    └── pages/
        ├── Dashboard.jsx     # Estadísticas y actividad reciente
        ├── Clientes.jsx      # Tabla de clientes con búsqueda
        ├── Proveedores.jsx   # Tabla de proveedores con estrellas
        ├── Usuarios.jsx      # Tabla de usuarios con avatares
        └── Logout.jsx        # Confirmación de cierre de sesión
```

---

## 🗺️ Rutas

| Ruta | Componente | Descripción |
|---|---|---|
| `/` | → redirect | Redirige a `/dashboard` |
| `/dashboard` | `Dashboard` | Vista general con métricas |
| `/clientes` | `Clientes` | Gestión de clientes |
| `/proveedores` | `Proveedores` | Gestión de proveedores |
| `/usuarios` | `Usuarios` | Gestión de usuarios del sistema |
| `/logout` | `Logout` | Pantalla de cierre de sesión |

---

## 📝 Notas de aprendizaje

- **`BrowserRouter`** envuelve toda la app en `main.jsx` mediante el componente `App`.
- **`Routes` + `Route`** definen el árbol de rutas con un layout compartido (`Layout`).
- **`NavLink`** aplica automáticamente la clase activa (`isActive`) al enlace de la ruta actual.
- **`Outlet`** en `Layout.jsx` es el punto donde se renderizan las páginas hijas.
- **Tailwind CSS** se configura en `tailwind.config.js` y se activa en `index.css` con las directivas `@tailwind`.


## Capturas
<img width="1920" height="962" alt="image" src="https://github.com/user-attachments/assets/2939b573-08c1-445e-8818-b104eaf8d91d" />
--
<img width="1920" height="962" alt="image" src="https://github.com/user-attachments/assets/eac36167-1cb8-42de-b0e6-16924195ce66" />
--
<img width="1920" height="962" alt="image" src="https://github.com/user-attachments/assets/e203970d-8aff-4cf4-8e0b-63856e79881d" />
--
<img width="1920" height="962" alt="image" src="https://github.com/user-attachments/assets/3f80f453-f216-4d95-b43e-1913c62da7b0" />
--
<img width="1920" height="962" alt="image" src="https://github.com/user-attachments/assets/bf9b09c0-0f69-49f7-b317-0628d2b36fdd" />
---




