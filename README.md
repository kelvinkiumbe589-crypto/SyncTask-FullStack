# SyncTask — Full-Stack Task Manager

A modern, full-stack Task Management application built using **Java Spring Boot**, **React JS**, and **PostgreSQL**. This project was created to learn the industry-standard full-stack architecture, database design, REST API integration, and modern UI design.

---

## 🚀 Features
- **Create Tasks:** Add new items dynamically to your list.
- **Toggle Completion:** Mark tasks as complete or active, which triggers visual cues (line-through, checkbox state).
- **Delete Tasks:** Remove completed or unwanted tasks from the dashboard.
- **Database Persistence:** All tasks are stored securely in a local PostgreSQL database.
- **Glassmorphic Theme:** A premium, modern dark-themed interface built using vanilla CSS with custom micro-animations.
- **CORS Configured:** Secure Cross-Origin Resource Sharing enables the React frontend and Spring Boot backend to interact smoothly.

---

## 🛠️ Tech Stack

### Frontend (Client-Side)
- **Framework:** React JS (via Vite scaffolding)
- **Styling:** Vanilla CSS (custom properties, HSL colors, animations)
- **API Communication:** Browser Native `fetch` API

### Backend (Server-Side)
- **Framework:** Spring Boot 3.x/4.x (Spring Web, JPA, Hibernate)
- **Build Tool:** Maven (mvnw wrapper)
- **Java Version:** JDK 17+ (Project runs on Java 26)

### Database
- **Engine:** PostgreSQL 18
- **ORM:** Hibernate (auto-generates tables from Java Entities)

---

## 📂 Project Structure

```text
C:/Users/PC/Desktop/project1/
├── frontend/                     # React JS Application
│   ├── src/
│   │   ├── App.jsx               # UI logic and API fetch operations
│   │   ├── App.css               # Component specific styling
│   │   ├── index.css             # Global reset and theme variables
│   │   └── main.jsx              # React mounting file
│   └── package.json
│
├── project1/                     # Spring Boot Application
│   ├── src/main/java/com/project1/project1/
│   │   ├── model/Task.java       # Database Entity
│   │   ├── repository/           # JPA Database interfaces
│   │   ├── controller/           # REST Controller for API endpoints
│   │   └── Project1Application.java
│   ├── src/main/resources/
│   │   └── application.properties # Database connection settings
│   └── pom.xml                   # Maven dependencies
│
└── .gitignore                    # Prevents build/modules directories from being tracked
```

---

## ⚙️ Getting Started & Running Locally

### 1. Database Setup
Ensure PostgreSQL is running locally on your computer. Log into psql or pgAdmin and run the following command:
```sql
CREATE DATABASE todo_db;
```
*(Make sure database credentials in `project1/src/main/resources/application.properties` match your local PostgreSQL configuration).*

### 2. Start the Backend (Spring Boot)
Open a terminal in the root directory and navigate to the backend folder:
```bash
cd project1
./mvnw spring-boot:run
```
The server will start on port `8080` (http://localhost:8080).

### 3. Start the Frontend (React)
Open a separate terminal window and navigate to the frontend folder:
```bash
cd frontend
npm install
npm run dev
```
The application will launch on port `5173` or `5174` (check terminal output for details).

---

## 📄 License
This project is open-source and free to use. Feel free to clone and modify it to enhance your learning!
