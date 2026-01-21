# Oppex User Portal Assignment

A full-stack user portal application with Authentication (Signup/Login/Email Validation).

## Tech Stack
* **Backend:** Java (Quarkus), Hibernate ORM (Panache), PostgreSQL
* **Frontend:** React (Vite), TailwindCSS, Axios
* **Database:** PostgreSQL (Dockerized)
* **Security:** BCrypt Password Hashing

## Prerequisites
* Node.js & npm
* Java JDK 21
* Docker Desktop

## Setup & Running

### 1. Start Database (Docker)
The application requires a PostgreSQL container running on port 5432.
```bash
docker run --name oppex-postgres -e POSTGRES_USER=oppex -e POSTGRES_PASSWORD=oppex -e POSTGRES_DB=oppexdb -p 5432:5432 -d postgres
```
### 2. Start Backend (Quarkus)
Navigate to the backend folder:

```bash

cd backend
./mvnw quarkus:dev
```
The API will be available at http://localhost:8080

### 3. Start Frontend (React)
Navigate to the frontend folder:

```bash

cd frontend
npm install
npm run dev
The UI will be available at http://localhost:8081 (or port shown in terminal)
```

## Features Implemented
+ User Registration: Secure signup with email/password.

+ Authentication: BCrypt password validation.

+ Email Validation Simulation:

    + Users are created with isValidated = false.

    + Login restricts access until validation is complete.

    + "Validate Now" button simulates the email verification link click.

+ Session Management: Frontend protects dashboard routes based on auth state.

## ☁️ Cloud Deployment (AWS)
This project is deployed using a 3-tier architecture on Amazon Web Services:
* **Frontend:** Hosted on **AWS S3** (Static Website Hosting).
* **Backend:** Deployed on **AWS EC2** (Ubuntu Linux) running as a background service.
* **Database:** Managed **AWS RDS** (PostgreSQL) instance in a secured VPC.

## Architecture Notes
+ Mocking: Email service is mocked via a direct API endpoint as per assignment guidelines.
+ CORS: Backend configured to allow traffic from the frontend development port.
