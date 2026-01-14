# 🛒 Scalable E-Commerce Microservices Platform

A **production-oriented, backend-focused e-commerce platform** built using **Node.js microservices**, **RabbitMQ**, **Redis**, **MongoDB**, and **Docker**.  
This project demonstrates **real-world system design**, **event-driven architecture**, and **scalable backend engineering practices**.

---

## 📌 Table of Contents
- Project Overview  
- Problem Statement  
- High-Level Architecture  
- System Architecture Diagram  
- Microservices Breakdown  
- Inter-Service Communication  
- Caching & Performance Strategy  
- Containerization & Orchestration  
- Data Management Strategy  
- Security Design  
- Logging & Observability  
- Repository Structure
- Running the Project Locally
- Security Considerations
- What This Project Demonstrates
- Future Enhancements
- Author

---

## 🔍 Project Overview

This project is a **microservices-based e-commerce backend system** where each service is independently deployable, scalable, and fault-tolerant.

Each microservice:
- Owns a single business capability  
- Has its own database  
- Runs in its own Docker container  
- Communicates asynchronously using events  

The system is designed with **real production challenges** in mind such as loose coupling, horizontal scalability, fault isolation, and performance optimization.

---

## ❗ Problem Statement

Traditional monolithic e-commerce applications suffer from:
- Tight coupling between modules  
- Difficult scalability  
- Slow deployments  
- Cascading failures  
- Shared database bottlenecks  

### ✅ Solution Provided by This Project
- Microservices architecture  
- Event-driven communication  
- Independent service deployment  
- Asynchronous workflows  
- Caching and performance optimization  

---

## 🧱 High-Level Architecture

**Architecture Style**
- Microservices Architecture  
- Event-driven design  
- Stateless services  
- REST APIs for external access  

**Core Infrastructure**
- RabbitMQ for message brokering  
- Redis for caching and token management  
- MongoDB for persistent storage  
- Docker & Docker Compose for orchestration  

---

## 🧩 System Architecture Diagram

```text
                    ┌────────────┐
                    │   Client   │
                    └─────┬──────┘
                          │
                    ┌─────▼──────┐
                    │ API Gateway│ (Optional / Future)
                    └─────┬──────┘
                          │
        ┌─────────────────┼─────────────────┐
        │                 │                 │
┌───────▼───────┐ ┌───────▼───────┐ ┌───────▼───────┐
│ User Service  │ │ Product Service│ │ Order Service │
│ (Auth & JWT)  │ │ (Catalog & Inv)│ │ (Orders)      │
└───────┬───────┘ └───────┬───────┘ └───────┬───────┘
        │                 │                 │
        │                 │        Publishes Order Events
        │                 │                 │
        └──────────┬──────┴──────┬──────────┘
                   │   RabbitMQ  │
                   │ (Fanout Ex) │
                   └──────┬──────┘
                          │
        ┌─────────────────┼─────────────────┐
        │                 │                 │
┌───────▼───────┐ ┌───────▼───────┐ ┌───────▼───────┐
│ User Consumer │ │ Product Cons. │ │ Other Services│
│ (Notifications│ │ (Inventory)  │ │ (Future)      │
└───────────────┘ └───────────────┘ └───────────────┘
```

## 🧩 Microservices Breakdown

### 🔹 User Service

**Responsibilities**
- User registration & login  
- JWT generation & validation  
- Role-based access control  

**Key Concepts**
- Password hashing  
- Stateless JWT authentication  
- Middleware-based authorization  
- Redis-based token blacklisting  

---

### 🔹 Product Service

**Responsibilities**
- Product CRUD operations  
- Product listing & details  
- Inventory management  

**Key Concepts**
- RESTful APIs  
- MongoDB data modeling  
- Read-heavy optimization using Redis  

---

### 🔹 Order Service

**Responsibilities**
- Order creation  
- Order lifecycle tracking  
- Publishing order events  

**Key Concepts**
- Event publishing  
- Business workflow orchestration  
- Decoupled communication  

---

## 🔄 Inter-Service Communication

### Why RabbitMQ
- Avoids direct service-to-service calls  
- Enables loose coupling  
- Supports one-to-many messaging  

### Communication Pattern
- **Publisher**: Order Service  
- **Consumers**: User Service, Product Service  
- **Exchange Type**: Fanout  

### Event Flow
1. Order is placed  
2. Order Service publishes an event  
3. RabbitMQ broadcasts the event  
4. Services react independently  

---

## ⚡ Caching & Performance Strategy

### Why Redis
- Reduce database load  
- Improve response times  
- Handle authentication workflows  

### Use Cases
- Product data caching  
- JWT token blacklisting  
- Base for rate limiting  

---

## 🐳 Containerization & Orchestration

### Docker Strategy
- One Dockerfile per service  
- Isolated and consistent runtime environment  

### Docker Compose
- Starts all services together  
- Manages service dependencies  
- Runs infrastructure services  

---

## 🗄️ Data Management Strategy

### Database Design
- Each service owns its data  
- No shared database  
- MongoDB for persistence  

### Benefits
- Service autonomy  
- Schema isolation  
- Independent scaling  

---

## 🔐 Security Design

### Implemented Measures
- JWT authentication  
- Role-based authorization  
- Password hashing  
- Redis-backed token invalidation  

### Security Philosophy
- Stateless authentication  
- No shared sessions  

---

## 📊 Logging & Observability

### Goals
- Debug distributed systems  
- Trace service behavior  

### Approach
- Structured JSON logs  
- Centralized logging readiness  

## 🗂️ Repository Structure

```text
e-commerce-microservices/
│
├── user-service/
│   ├── README.md
│   ├── Dockerfile
│   └── src/
│
├── product-service/
│   ├── README.md
│   ├── Dockerfile
│   └── src/
│
├── order-service/
│   ├── README.md
│   ├── Dockerfile
│   └── src/
│
├── docker-compose.yml
├── .gitignore
└── README.md
Each service contains its own README.md explaining service-specific responsibilities, APIs, and setup instructions.

```
## ▶️ Running the Project Locally
### Prerequisites
- Docker
- Docker Compose

### Steps
- bash
- Copy code
- docker-compose up --build
- This Command Will Build all microservices

- Start MongoDB, RabbitMQ, and Redis

- Run all services on a shared Docker network

## 🔐 Security Considerations
- JWT-based authentication

- Middleware-protected routes

- No hardcoded secrets

- Environment variables managed using .env files

- .env files excluded via .gitignore

## 🧠 What This Project Demonstrates
- Backend system design principles

- Practical microservices architecture

- Event-driven communication

- Real-world use of Docker, RabbitMQ, and Redis

- Production-ready backend engineering practices

## 🚀 Future Enhancements
- API Gateway integration

- Centralized logging and monitoring

- Rate limiting using Redis

- Kubernetes orchestration

- CI/CD pipeline integration

## 👤 Author
- Archit Mathur
- Aspiring Software Development Engineer (SDE)
- Focused on backend systems, microservices, and applied AI/ML