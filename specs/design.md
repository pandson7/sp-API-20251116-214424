# Technical Design Document

## Architecture Overview

The Product Specifications API system follows a serverless architecture using AWS services. The system consists of API Gateway for HTTP endpoints, Lambda functions for business logic, and DynamoDB for data storage.

## System Components

### 1. API Gateway
- **Purpose**: HTTP API endpoints for client access
- **Endpoints**:
  - `GET /products` - Retrieve all products
  - `GET /products/{product_id}` - Retrieve specific product
  - `GET /products?category={category}` - Filter by category
  - `GET /products?brand={brand}` - Filter by brand
- **Features**: CORS enabled, request validation, throttling

### 2. AWS Lambda Functions
- **Runtime**: Node.js 18.x
- **Functions**:
  - `getProducts` - Handle product retrieval and filtering
  - `getProductById` - Handle single product retrieval
- **Environment Variables**: DynamoDB table name, AWS region

### 3. DynamoDB Table
- **Table Name**: `ProductSpecifications`
- **Primary Key**: `product_id` (String)
- **Attributes**:
  - `product_id` (String) - Unique identifier
  - `name` (String) - Product name
  - `category` (String) - Product category
  - `brand` (String) - Product brand
  - `specifications` (Map) - Flexible JSON attributes
  - `created_at` (String) - ISO timestamp
  - `updated_at` (String) - ISO timestamp

## Data Model

### Product Schema
```json
{
  "product_id": "PROD-001",
  "name": "Wireless Headphones",
  "category": "Electronics",
  "brand": "TechBrand",
  "specifications": {
    "color": "Black",
    "battery_life": "20 hours",
    "connectivity": "Bluetooth 5.0",
    "price": 99.99
  },
  "created_at": "2024-11-16T21:45:00Z",
  "updated_at": "2024-11-16T21:45:00Z"
}
```

## API Response Format

### Success Response
```json
{
  "success": true,
  "data": [...],
  "count": 10
}
```

### Error Response
```json
{
  "success": false,
  "error": {
    "code": "PRODUCT_NOT_FOUND",
    "message": "Product with ID PROD-001 not found"
  }
}
```

## Infrastructure as Code

### CDK Stack Components
- **API Gateway**: HTTP API with Lambda integration
- **Lambda Functions**: Node.js runtime with DynamoDB permissions
- **DynamoDB Table**: On-demand billing, point-in-time recovery enabled
- **IAM Roles**: Least privilege access for Lambda functions

## Security Considerations

- Lambda functions use IAM roles with minimal DynamoDB permissions
- API Gateway implements request validation
- No authentication required (prototype system)
- CORS configured for web client access

## Deployment Strategy

- Single CDK stack deployment
- Environment-specific configuration via CDK context
- Local development using CDK hotswap for faster iterations
- No CI/CD pipeline (simple deployment model)

## Sample Data Structure

The system will include 10 sample products across different categories:
- Electronics (smartphones, headphones, laptops)
- Clothing (shirts, shoes, accessories)
- Home & Garden (furniture, appliances)

Each product will demonstrate the flexible schema capabilities with varying specification attributes.
