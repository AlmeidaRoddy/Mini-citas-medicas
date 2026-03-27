# Sistema de Gestión de Citas Médicas

Aplicación Full Stack para gestionar citas médicas con backend en Node.js/Express y frontend en React.

## 🚀 Características

- CRUD completo de citas médicas
- Cambio de estado (pendiente, confirmada, cancelada)
- Validación de datos en backend con Express Validator
- Base de datos SQLite
- Interfaz responsiva y moderna
- Estados de carga y notificaciones toast

## 🛠️ Tecnologías

### Backend
- Node.js + Express
- TypeScript
- SQLite (better-sqlite3)
- Express Validator

### Frontend
- React 18
- TypeScript
- Vite
- Axios
- React Router v6

## 📁 Estructura del Proyecto

```
├── backend/
│   ├── src/
│   │   ├── models/       # Modelo de base de datos
│   │   ├── routes/        # Rutas de la API
│   │   ├── services/      # Lógica de negocio
│   │   ├── types/         # Tipos TypeScript
│   │   ├── utils/         # Validadores
│   │   └── index.ts       # Punto de entrada
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/    # Componentes React
│   │   ├── screens/       # Pantallas
│   │   ├── services/      # Servicios API
│   │   ├── types/         # Tipos TypeScript
│   │   └── main.tsx       # Punto de entrada
│   └── package.json
│
└── README.md
```

## 📋 Base de Datos

### Tabla: appointments

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | INTEGER | ID único (auto incremental) |
| patientName | TEXT | Nombre del paciente |
| doctorName | TEXT | Nombre del doctor |
| appointmentDate | TEXT | Fecha de la cita (ISO) |
| reason | TEXT | Motivo de la consulta |
| status | TEXT | Estado: pendiente, confirmada, cancelada |
| createdAt | TEXT | Fecha de creación (ISO) |

## ⚡ Instalación y Ejecución

### Prerrequisitos
- Node.js 18+
- npm o yarn

### Instalación

```bash
# Instalar dependencias del backend
cd backend
npm install

# Instalar dependencias del frontend
cd ../frontend
npm install
```

### Ejecución

```bash
# Terminal 1 - Backend (puerto 3001)
cd backend
npm run dev

# Terminal 2 - Frontend (puerto 5173)
cd frontend
npm run dev
```

### Acceso a la aplicación

- Frontend: http://localhost:5173
- Backend API: http://localhost:3001/api/appointments

## 📝 API Endpoints

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | /api/appointments | Listar todas las citas |
| GET | /api/appointments/:id | Obtener una cita |
| POST | /api/appointments | Crear una cita |
| PUT | /api/appointments/:id | Actualizar una cita |
| PATCH | /api/appointments/:id/status | Actualizar estado |
| DELETE | /api/appointments/:id | Eliminar una cita |

### Validación POST /appointments

```json
{
  "patientName": "string (min 2 caracteres)",
  "doctorName": "string (min 2 caracteres)",
  "appointmentDate": "string (fecha ISO)",
  "reason": "string (min 5 caracteres)",
  "status": "pendiente | confirmada | cancelada (opcional)"
}
```

## 🧪 Pruebas

```bash
# Backend tests
cd backend
npm test
```

## 📄 Licencia

MIT
