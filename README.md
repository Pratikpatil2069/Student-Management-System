# Student Management System

A full-stack Student Management System developed using Java Spring Boot, React.js, and MongoDB. This application allows administrators to manage student records while providing secure authentication and role-based access for users.

## Features

### Authentication & Authorization

- User and Admin registration.
- Secure login using JWT authentication.
- Role-based access control (USER and ADMIN).
- Protected routes and APIs.
- Automatic logout when the token expires.

### Student Management

- Add new student records.
- View all students.
- View individual student details.
- Update student information.
- Delete student records.
- Search students by name.
- Sort students by name and age.
- Pagination for student records.

### Backend Features

- RESTful APIs using Spring Boot.
- MongoDB database integration.
- Input validation.
- Global exception handling.
- Duplicate email validation.
- Standardized API responses.
- JWT security configuration.

### Frontend Features

- Responsive React.js interface.
- Login and registration pages.
- Dashboard with student statistics.
- Student CRUD operations.
- Search, sorting, and pagination.
- Protected routes based on user roles.

## Technologies Used

### Backend

- Java 21
- Spring Boot
- Spring Security
- Spring Data MongoDB
- JWT Authentication
- Maven
- Lombok

### Frontend

- React.js
- Vite
- JavaScript
- Tailwind CSS
- Axios
- React Router DOM

### Database

- MongoDB

### Tools

- Eclipse IDE
- Visual Studio Code
- Postman
- Git & GitHub

## Project Structure

```text
Students-Management-System/
│
├── Backend/
│   └── StudentsManagementSystem/
│
├── Frontend/
│   └── src/
│       ├── components/
│       ├── context/
│       ├── layouts/
│       ├── pages/
│       ├── services/
│       └── App.jsx
│
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Backend Setup

- Open the Backend project in Eclipse or IntelliJ IDEA.
- Configure MongoDB in `application.properties`.
- Configure your JWT secret using an environment variable.
- Run the Spring Boot application.

Backend URL:

```text
http://localhost:8080
```

### 3. Frontend Setup

Open the Frontend folder in VS Code.

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

## API Endpoints

### Authentication APIs

| Method | Endpoint               | Description    |
| ------ | ---------------------- | -------------- |
| POST   | `/auth/register`       | Register user  |
| POST   | `/auth/register-admin` | Register admin |
| POST   | `/auth/login`          | User login     |

### Student APIs

| Method | Endpoint            | Description         |
| ------ | ------------------- | ------------------- |
| POST   | `/Students`         | Add student         |
| GET    | `/Students`         | Get all students    |
| GET    | `/Students/{id}`    | Get student by ID   |
| PUT    | `/Students/{id}`    | Update student      |
| DELETE | `/Students/{id}`    | Delete student      |
| GET    | `/Students/summary` | Get student summary |

**Note:** Student management APIs are protected using JWT authentication and role-based authorization.

## Security

- JWT-based authentication.
- Spring Security authorization.
- Role-based access for USER and ADMIN.
- Protected backend endpoints.
- Input validation and exception handling.

## Future Improvements

- Docker integration.
- Cloud deployment.
- Production environment configuration.
- Additional reporting and analytics.

## Author

**Pratik Patil**

- GitHub: [Pratikpatil2069](https://github.com/Pratikpatil2069)
- LinkedIn: [Pratik Patil](https://www.linkedin.com/in/pratik-patil-95599a2ba/)

---

If you find this project useful, feel free to explore the repository.
