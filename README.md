# rabajoNotas

Aplicación web de **notas personales** desarrollada con **FastAPI (backend)** y **React (frontend)**.  
Permite crear, editar, eliminar y adjuntar archivos a notas, con autenticación de usuarios mediante **JWT** y persistencia en **SQLite**.

---

## Características principales

✅ **Autenticación JWT:** registro e inicio de sesión seguros.  
✅ **Gestión completa de notas:** crear, editar, eliminar y listar notas.  
✅ **Adjuntar archivos:** posibilidad de subir documentos o imágenes a cada nota.  
✅ **Interfaz moderna en React:** con menú hamburguesa y diseño adaptable.  
✅ **FastAPI REST API:** endpoints bien estructurados y documentación automática (`/docs`).  
✅ **Base de datos SQLite:** almacenamiento ligero y sin configuración extra.  
✅ **Contenedores Docker:** despliegue rápido del backend y frontend.

---

## Tecnologías utilizadas

### Backend
- **Python 3.12+**
- **FastAPI**
- **SQLAlchemy**
- **SQLite**
- **bcrypt** (para hashing de contraseñas)
- **JWT (PyJWT)** para autenticación
- **Uvicorn** como servidor ASGI

### Frontend
- **React 18+**
- **Vite** (entorno de desarrollo rápido)
- **Fetch API** para comunicación con el backend
- **CSS personalizado** (diseño limpio y responsivo)

### DevOps / Contenedores
- **Docker**
- **Docker Compose**

---

## Instalación y ejecución local (sin Docker)

### 1. Clonar el repositorio
```bash
git clone https://github.com/JesusAlbertoRuiz/TrabajoNotas.git
cd TrabajoNotas

### 2. Configurar el backend
cd backend
python -m venv venv
source venv/bin/activate  
pip install -r requirements.txt

### 3. Ejecutar el backend
uvicorn main:app --reload
---
## Backend disponible en:
http://127.0.0.1:8000

## Documentación automática:
http://127.0.0.1:8000/docs

### 4. Ejecutar el frontend
En otra terminal:

cd frontend
npm install
npm run dev

##Frontend disponible en:
http://127.0.0.1:5173

### Ejecución con Docker
####1. Construir e iniciar los contenedores
docker-compose up --build

###2. Acceder a la aplicación
Frontend: http://localhost:5173
Backend: http://localhost:8000

-----

### Uso de la aplicación
Inicia sesión o regístrate.
Crea una nueva nota con el botón “Crear”.
Escribe el contenido y guarda con “Guardar”.
Puedes subir archivos adjuntos a tus notas.
Accede al historial mediante el menú hamburguesa.
Edita o elimina tus notas cuando lo necesites.

### Interfaz principal
Barra superior a pantalla completa.
Editor central limpio y responsivo.
Soporte para adjuntar archivos.

### Variables de entorno (opcional)
Puedes crear un archivo .env en el backend con las siguientes variables:

SECRET_KEY=tu_clave_secreta
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=60

### Pruebas de API
Puedes probar todos los endpoints desde la documentación interactiva de FastAPI:
http://127.0.0.1:8000/docs

### Autor
Jesus Alberto Ruiz
https://github.com/JesusAlbertoRuiz

### Licencia
Proyecto distribuido bajo la licencia MIT.
Puedes usarlo, modificarlo y compartirlo libremente.
“La organización es la base de la productividad; por eso, cada nota cuenta.”
