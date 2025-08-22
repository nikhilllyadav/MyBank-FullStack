# 💳 Bank Portal – React + Spring Boot + MySQL

A **full-stack banking portal** that provides essential banking operations like account management, deposits, withdrawals, and transaction tracking.
The project is built with a **React (Vite) frontend**, a **Spring Boot backend**, and a **MySQL database**, showcasing a modern enterprise-grade architecture.

---

## 🚀 Tech Stack

**Frontend**

* React + TypeScript + Vite
* TailwindCSS for styling
* Axios for API calls

**Backend**

* Java 17+
* Spring Boot (REST APIs)
* Spring Data JPA + Hibernate
* MySQL Database

**Other**

* Maven for dependency management
* Docker (optional, for containerized setup)

---

## ✨ Features

✅ User registration & login
✅ Create, update, and view bank accounts
✅ Deposit and withdraw money
✅ Transaction history
✅ Secure API with layered architecture (Controller → Service → Repository)
✅ Sorting & filtering for account details

---

## 📂 Project Structure

```
Bank-Portal-ReactJs-Java-SpringBoot-MySQL/
│── Bank-Portal-Frontend/     # React + Vite frontend
│── Bank-Portal-Backend/      # Spring Boot backend
│── database/                 # SQL scripts (if provided)
```

---

## 🛠️ Setup Instructions

### 1. Backend (Spring Boot)

1. Navigate to backend folder:

   ```bash
   cd Bank-Portal-Backend
   ```

2. Configure **MySQL Database**:

   * Create a database (e.g., `bank_portal`)
   * Update `application.properties` with your DB credentials:

     ```properties
     spring.datasource.url=jdbc:mysql://localhost:3306/bank_portal
     spring.datasource.username=root
     spring.datasource.password=yourpassword
     spring.jpa.hibernate.ddl-auto=update
     ```

3. Run the Spring Boot app:

   ```bash
   mvn spring-boot:run
   ```

   By default, backend runs on **[http://localhost:8080](http://localhost:8080)**

---

### 2. Frontend (React + Vite)

1. Navigate to frontend folder:

   ```bash
   cd Bank-Portal-Frontend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the frontend:

   ```bash
   npm run dev
   ```

   By default, frontend runs on **[http://localhost:5173](http://localhost:5173)**

---

## 🔗 API Endpoints (Examples)

| Method | Endpoint             | Description         |
| ------ | -------------------- | ------------------- |
| POST   | `/api/accounts`      | Create account      |
| GET    | `/api/accounts`      | Fetch all accounts  |
| GET    | `/api/accounts/{id}` | Fetch account by ID |
| PUT    | `/api/accounts/{id}` | Update account      |
| DELETE | `/api/accounts/{id}` | Delete account      |

---

## 🤝 Contribution

1. Fork the repo
2. Create a feature branch (`git checkout -b feature-xyz`)
3. Commit changes (`git commit -m "Add new feature"`)
4. Push branch (`git push origin feature-xyz`)
5. Open a Pull Request 🚀

---

## 📌 Future Improvements

* JWT-based authentication
* Role-based access (Admin/User)
* Deployment on Docker + Kubernetes
* Integration with payment gateway

---

## 📝 License

This project is licensed under the MIT License.
