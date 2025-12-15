# Sistema de Gestión de Libros - Aplicación Web Full Stack

Una aplicación web completa para gestionar tu colección personal de libros, con autenticación de usuarios y operaciones CRUD.

## Características

- **Autenticación de Usuarios**: Registro, login y manejo de sesiones
- **Panel Privado**: Dashboard personalizado por usuario
- **Gestión CRUD de Libros**: Crear, leer, actualizar y eliminar libros
- **Base de Datos SQLite**: Almacenamiento persistente de datos
- **Interfaz Responsive**: Diseño moderno con Bootstrap 5
- **Frontend Dinámico**: JavaScript vanilla con Fetch API
- **Backend con Node.js/Express**: Arquitectura modular y escalable
- **Validación de Formularios**: Client-side y server-side
- **Manejo de Sesiones**: Seguridad con express-session
- **Hash de Contraseñas**: Seguridad con bcryptjs

## Estructura del Proyecto

```
sistema-gestion-libros/
├── package.json
├── server.js
├── database/
│   ├── database.js
│   └── database.db
├── models/
│   ├── user.js
│   └── book.js
├── controllers/
│   ├── authController.js
│   └── bookController.js
├── routes/
│   ├── authRoutes.js
│   └── bookRoutes.js
├── middleware/
│   └── authMiddleware.js
├── public/
│   ├── css/
│   │   └── style.css
│   └── js/
│       ├── auth.js
│       ├── dashboard.js
│       └── book-form.js
└── views/
    ├── login.html
    ├── register.html
    ├── dashboard.html
    └── book-form.html
```

## Prerrequisitos

- Node.js (v14 o superior)
- npm (v6 o superior)

## Instalación

1. **Clonar el repositorio**
```bash
git clone https://github.com/tu-usuario/sistema-gestion-libros.git
cd sistema-gestion-libros
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Inicializar la base de datos** (se crea automáticamente al iniciar el servidor)

4. **Configurar variables de entorno** (opcional)
Crear un archivo `.env` en la raíz:
```
SESSION_SECRET=tu_secreto_aqui
PORT=3000
```

## Ejecución

**Modo desarrollo** (con recarga automática):
```bash
npm run dev
```

**Modo producción**:
```bash
npm start
```

La aplicación estará disponible en: `http://localhost:3000`

## Uso

### 1. Registro de Usuario
- Acceder a `http://localhost:3000/register`
- Completar el formulario con nombre, email y contraseña
- El sistema creará una cuenta y redirigirá al dashboard

### 2. Inicio de Sesión
- Acceder a `http://localhost:3000/login`
- Ingresar email y contraseña
- Acceder al panel privado

### 3. Gestión de Libros
- **Agregar Libro**: Click en "Agregar Nuevo Libro" en el dashboard
- **Ver Libros**: Lista completa en el dashboard
- **Editar Libro**: Click en "Editar" en cualquier libro
- **Eliminar Libro**: Click en "Eliminar" (con confirmación)

### 4. Campos del Libro
- **Título** (requerido): Título del libro
- **Autor** (requerido): Nombre del autor
- **Año**: Año de publicación
- **Género**: Género literario
- **ISBN**: Número identificador
- **Leído**: Checkbox para marcar como leído

## API Endpoints

### Autenticación
- `POST /auth/register` - Registrar nuevo usuario
- `POST /auth/login` - Iniciar sesión
- `POST /auth/logout` - Cerrar sesión
- `GET /auth/me` - Obtener usuario actual

### Libros (requiere autenticación)
- `GET /api/books` - Obtener todos los libros del usuario
- `GET /api/books/:id` - Obtener libro específico
- `POST /api/books` - Crear nuevo libro
- `PUT /api/books/:id` - Actualizar libro existente
- `DELETE /api/books/:id` - Eliminar libro

## Seguridad

- **Hash de contraseñas**: bcrypt con salt rounds 10
- **Sesiones seguras**: Configuración apropiada de cookies
- **Protección de rutas**: Middleware de autenticación
- **Validación de datos**: Tanto en cliente como en servidor
- **SQL Injection protection**: Prepared statements con SQLite

## Tecnologías Utilizadas

### Backend
- **Node.js**: Entorno de ejecución JavaScript
- **Express**: Framework web para Node.js
- **SQLite3**: Base de datos relacional ligera
- **express-session**: Manejo de sesiones HTTP
- **bcryptjs**: Hash de contraseñas

### Frontend
- **HTML5**: Estructura semántica
- **CSS3/Bootstrap 5**: Estilos y diseño responsive
- **JavaScript Vanilla**: Interactividad sin frameworks
- **Fetch API**: Comunicación con el backend

### Desarrollo
- **ES Modules**: Sistema de módulos moderno
- **Arquitectura MVC**: Separación de responsabilidades
- **RESTful API**: Diseño de API siguiendo principios REST

## Flujo de la Aplicación

1. Usuario accede a la aplicación
2. Si no está autenticado, redirige a login/register
3. Después de login, redirige al dashboard
4. Dashboard muestra libros del usuario
5. Usuario puede realizar operaciones CRUD
6. Datos persisten en SQLite
7. Sesión mantenida con cookies

## Base de Datos

### Esquema de Tablas

**users:**
```sql
CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  name TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
)
```

**books:**
```sql
CREATE TABLE books (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  title TEXT NOT NULL,
  author TEXT NOT NULL,
  year INTEGER,
  genre TEXT,
  isbn TEXT,
  read_status BOOLEAN DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users (id)
)
```

## Solución de Problemas

### Error común: "Libro no encontrado"
- Verificar que el usuario esté autenticado
- Comprobar que el libro pertenezca al usuario actual
- Revisar la consola del navegador para errores HTTP

### Error: "Email ya registrado"
- El email debe ser único por usuario
- Intentar con un email diferente o iniciar sesión

### La aplicación no inicia
- Verificar que Node.js esté instalado
- Ejecutar `npm install` para instalar dependencias
- Revisar que el puerto 3000 no esté en uso

## Posibles Mejoras

1. **Características adicionales**
   - Paginación de resultados
   - Búsqueda y filtrado avanzado
   - Importación/exportación de datos
   - Estadísticas de lectura

2. **Seguridad mejorada**
   - Rate limiting
   - Validación de email
   - Contraseñas más seguras
   - HTTPS en producción

3. **Experiencia de usuario**
   - Loading states
   - Notificaciones toast
   - Drag and drop
   - Modo oscuro

4. **Escalabilidad**
   - Migración a PostgreSQL
   - Caché con Redis
   - Dockerización
   - Tests unitarios e integración

## Contribución

1. Fork el proyecto
2. Crear una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abrir un Pull Request

## Licencia

Este proyecto está bajo la licencia Apache 2.0. Ver el archivo [LICENSE](LICENSE) para más detalles.

## Autores

- **Tu Nombre** - [OslarCode](https://github.com/OslarCode/OslarCode)

## Agradecimientos

- Equipo de Bootstrap por el framework CSS
- Comunidad de Node.js y Express
- Todos los contribuidores de las librerías utilizadas

## Contacto

Para preguntas o sugerencias, por favor abre un issue en el repositorio.

---

**Nota**: Este es un proyecto educativo para demostrar habilidades full stack. No utilizar para datos sensibles en producción sin las debidas medidas de seguridad adicionales.