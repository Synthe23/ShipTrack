# ShipTrack
A realtime product shipping tracking platform


🚚 ShipFlow – Logistics & Shipment Tracking Platform

ShipFlow is a microservices-based logistics and shipment management platform designed to simplify shipment creation, delivery management, warehouse operations, and real-time shipment tracking.

The platform provides separate interfaces for customers, administrators, and delivery personnel, allowing them to manage and monitor shipments efficiently.

🚀 Features

* User registration and authentication using JWT.
* Role-based access control (Customer, Admin, Delivery Personnel).
* Shipment creation and management.
* Automatic shipment tracking number generation.
* Shipping cost calculation.
* Warehouse management.
* Delivery personnel assignment.
* Shipment status updates and tracking history.
* Real-time shipment tracking using Socket.IO.
* Email notifications for shipment updates.
* Redis caching.
* Asynchronous communication using RabbitMQ.
* Independent backend microservices.
* Dockerized services managed through Docker Compose.

🛠️ Technology Stack

Frontend

* React.js
* JavaScript
* Tailwind CSS
* React Router
* Axios
* Socket.IO Client

Backend

* Node.js
* Express.js
* JSON Web Tokens (JWT)
* bcrypt
* Zod
* Socket.IO

Databases & Messaging

* PostgreSQL
* MongoDB
* Redis
* RabbitMQ

Containerization & Testing

* Docker
* Docker Compose
* Postman
* Swagger / OpenAPI

Package Manager

* pnpm

🏗️ Microservices Architecture

Microservice	Port	Responsibility
API Gateway	4000	Central entry point and request routing
Auth Service	4001	Registration, login and authentication
User Service	4002	Customer and employee profiles
Shipment Service	4003	Shipment creation and management
Tracking Service	4004	Shipment tracking and status history
Warehouse Service	4005	Warehouse management
Delivery Service	4006	Delivery personnel and assignments
Notification Service	4007	Email and shipment notifications

Database Allocation

Service	Database
Auth Service	PostgreSQL
User Service	PostgreSQL
Shipment Service	PostgreSQL
Tracking Service	MongoDB
Warehouse Service	MongoDB
Delivery Service	PostgreSQL
Notification Service	MongoDB

Additional infrastructure:

* Redis – Caching.
* RabbitMQ – Asynchronous inter-service communication.

Each microservice maintains independent business logic and data ownership.

📂 Project Folder Structure

ShipFlow/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   │   ├── auth/
│   │   │   ├── customer/
│   │   │   ├── admin/
│   │   │   └── delivery/
│   │   ├── layouts/
│   │   ├── services/
│   │   ├── hooks/
│   │   ├── context/
│   │   ├── routes/
│   │   └── App.jsx
│   ├── Dockerfile
│   └── package.json
│
├── backend/
│   │
│   ├── api-gateway/
│   │   ├── src/
│   │   ├── Dockerfile
│   │   └── package.json
│   │
│   ├── auth-service/
│   │   ├── src/
│   │   ├── Dockerfile
│   │   └── package.json
│   │
│   ├── user-service/
│   │   ├── src/
│   │   ├── Dockerfile
│   │   └── package.json
│   │
│   ├── shipment-service/
│   │   ├── src/
│   │   ├── Dockerfile
│   │   └── package.json
│   │
│   ├── tracking-service/
│   │   ├── src/
│   │   ├── Dockerfile
│   │   └── package.json
│   │
│   ├── warehouse-service/
│   │   ├── src/
│   │   ├── Dockerfile
│   │   └── package.json
│   │
│   ├── delivery-service/
│   │   ├── src/
│   │   ├── Dockerfile
│   │   └── package.json
│   │
│   └── notification-service/
│       ├── src/
│       ├── Dockerfile
│       └── package.json
│
├── docker-compose.yml
├── .gitignore
└── README.md

Each backend microservice will maintain its own:

* package.json
* pnpm-lock.yaml
* Dockerfile
* .env
* src/ directory

The src/ directory will follow a modular structure:

src/
├── config/
├── controllers/
├── middleware/
├── models/
├── repositories/
├── routes/
├── services/
├── validators/
├── utils/
├── app.js
└── server.js

📦 Required Libraries & Dependencies

Frontend Dependencies

pnpm add axios react-router-dom socket.io-client

Development dependencies:

pnpm add -D tailwindcss @vitejs/plugin-react vite

Backend Dependencies

Install the relevant dependencies inside each microservice.

Common Dependencies:

pnpm add express cors dotenv zod helmet express-rate-limit

Authentication Service:

pnpm add bcrypt jsonwebtoken pg

User Service:

pnpm add pg bcrypt

Shipment Service:

pnpm add pg amqplib ioredis

Tracking Service:

pnpm add mongoose amqplib ioredis socket.io

Warehouse Service:

pnpm add mongoose

Delivery Service:

pnpm add pg amqplib

Notification Service:

pnpm add mongoose amqplib nodemailer

API Gateway:

pnpm add http-proxy-middleware express-rate-limit helmet

Development Dependency:

pnpm add -D nodemon

Note: Install only the dependencies required by each service. Database drivers and messaging libraries should not be installed unnecessarily in every microservice.

🐳 Docker Architecture

Every backend microservice will have an independent Dockerfile.

Docker Compose will orchestrate:

* Frontend
* API Gateway
* Auth Service
* User Service
* Shipment Service
* Tracking Service
* Warehouse Service
* Delivery Service
* Notification Service
* PostgreSQL
* MongoDB
* Redis
* RabbitMQ

Run the Application

Build and start all containers:

docker compose up --build

Run containers in the background:

docker compose up --build -d

View running containers:

docker compose ps

View container logs:

docker compose logs -f

Stop all containers:

docker compose down

📅 10-Day Development Roadmap

Day	Tasks
Day 1	Project initialization, GitHub repository, folder structure, Docker Compose foundation and database configuration
Day 2	Auth Service – Registration, login, JWT authentication and role-based authorization
Day 3	User Service and Shipment Service – User profiles, shipment creation, validation and CRUD APIs
Day 4	Tracking Service – Tracking number generation, shipment lifecycle and tracking history
Day 5	Warehouse Service and Delivery Service – Warehouse management, delivery personnel and shipment assignments
Day 6	Notification Service, RabbitMQ integration, Redis caching and inter-service communication
Day 7	Frontend setup, routing, authentication pages and customer dashboard
Day 8	Customer shipment pages, Admin dashboard, Delivery dashboard and backend API integration
Day 9	Socket.IO integration, API testing, Docker integration and debugging
Day 10	Complete application testing, bug fixes, Swagger documentation and GitHub README finalization

🔐 Security

* JWT-based authentication.
* Role-based authorization.
* Password hashing using bcrypt.
* Request validation using Zod.
* API rate limiting.
* Secure HTTP headers using Helmet.
* Environment-based configuration.
* Proper error handling.
* Protected API endpoints.

🎯 Project Objectives

* Understand real-world microservices architecture.
* Implement independent backend services.
* Learn inter-service communication.
* Work with SQL and NoSQL databases.
* Implement asynchronous event-driven architecture.
* Understand caching with Redis.
* Build real-time applications using Socket.IO.
* Containerize independent services using Docker.
* Orchestrate the complete application using Docker Compose.
* Develop a complete frontend-to-backend application.

⸻

ShipFlow – Simplifying Logistics Through Microservices.
