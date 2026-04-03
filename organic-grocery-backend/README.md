# GreenCart Backend (Spring Boot)

## 📌 Project Description
This is a backend for an Organic Grocery Web Application.

## 🔐 Authentication
- JWT based authentication
- Login & Register APIs

## 👥 Roles
- ADMIN
- USER

## 📦 Features

### USER
- Register/Login
- View Products
- Add to Cart
- Place Orders
- Payment (COD / Online)
- View Order Status
- Give Feedback

### ADMIN
- Add / Update / Delete Products
- Update Order Status
- View Feedback

## 🔗 API Endpoints

### Auth
POST /auth/register  
POST /auth/login  

### Products
GET /products/all  
POST /products/add (ADMIN)

### Cart
POST /cart/add  

### Orders
POST /orders/place  
PUT /orders/update/{id}

### Feedback
POST /feedback/add  
GET /feedback/all  

## 🛠 Tech Stack
- Spring Boot
- MySQL
- JWT Security

## 🔐 Authorization
All APIs (except /auth) require:
Authorization: Bearer <token>
