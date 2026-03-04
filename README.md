# Mongoose Product Database (Experiment 2.5.1)

## 1. Aim
To perform CRUD operations for a product database using Mongoose.

## 2. Objectives
- Define Mongoose schema and model
- Implement Create, Read, Update, Delete operations
- Add validation for product data
- Test operations using API endpoints

## 3. Hardware/Software Requirements
- Node.js 18+
- MongoDB 6.0+
- Postman / REST Client
- Processor: i5+, 8GB RAM

## 4. About the Program
This project demonstrates basic CRUD operations using Mongoose.
It includes schema validation and REST API endpoints built using Express.js.

## 5. API Endpoints

### CREATE Product
POST /products

### GET All Products
GET /products

### UPDATE Product
PUT /products/:id

### DELETE Product
DELETE /products/:id

## 6. Sample Output

{
  "_id": "65f4a8b7c1e6a8c1f4b8c7d1",
  "name": "Wireless Mouse",
  "price": 29.99,
  "category": "Electronics",
  "inStock": true,
  "createdAt": "2024-03-15T10:30:00.000Z",
  "__v": 0
}