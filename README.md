# ClientFlow CRM - Sistema de Gestión de Clientes

![Java](https://img.shields.io/badge/Java-17-orange)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.2-brightgreen)
![React](https://img.shields.io/badge/React-18-blue)
![MySQL](https://img.shields.io/badge/Database-MySQL%20%7C%20H2-blue)

**ClientFlow CRM** es una aplicación fullstack para la gestión de clientes, desarrollada con Spring Boot en el backend y React en el frontend.

## 🚀 Características

- ✅ **CRUD completo** de clientes
- ✅ **Dashboard** con estadísticas en tiempo real
- ✅ **Búsqueda** de clientes por nombre
- ✅ **Filtrado** por estado (Activo, Prospecto, Inactivo, Perdido)
- ✅ **API REST** documentada
- ✅ **Interfaz moderna** y responsive

## 🛠️ Tecnologías Utilizadas

### Backend
- Java 17
- Spring Boot 3.2
- Spring Data JPA
- MySQL / H2 Database
- Maven
- Lombok

### Frontend
- React 18
- React Router DOM
- Axios
- CSS3

## 📦 Instalación y Ejecución

### Requisitos Previos
- Java 17+
- Node.js 18+
- MySQL 8.0+ (o usar H2 en memoria)
- Maven 3.8+

### Backend
```bash
cd backend
mvn clean install
mvn spring-boot:run
```

El backend estará disponible en `http://localhost:8080`

### Frontend
```bash
cd frontend
npm install
npm start
```

El frontend estará disponible en `http://localhost:3000`

## 📊 API Endpoints

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/clientes` | Obtener todos los clientes |
| GET | `/api/clientes/{id}` | Obtener cliente por ID |
| GET | `/api/clientes/buscar?nombre={nombre}` | Buscar clientes por nombre |
| GET | `/api/clientes/estado/{estado}` | Filtrar por estado |
| POST | `/api/clientes` | Crear nuevo cliente |
| PUT | `/api/clientes/{id}` | Actualizar cliente |
| DELETE | `/api/clientes/{id}` | Eliminar cliente |

## 📸 Capturas de Pantalla

*(Agrega aquí tus capturas)*

## 🏗️ Estructura del Proyecto
```
clientflow-crm/
├── backend/
│   ├── src/main/java/com/angel/clientflow/
│   │   ├── controller/
│   │   ├── model/
│   │   ├── repository/
│   │   └── service/
│   └── pom.xml
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── styles/
│   └── package.json
└── README.md
```

## 👤 Autor

**Angel Recoder**
- GitHub: [@AngelRecoder](https://github.com/AngelRecoder)
- LinkedIn: [https://www.linkedin.com/in/angel-recoder-5262b7193/]

## 📄 Licencia

Este proyecto está bajo la Licencia MIT.# clientflow-crm
Full Stack CRM - React + Spring Boot + MySQL

