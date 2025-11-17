# Product Specifications API - Architecture Diagrams

This directory contains AWS architecture diagrams for the Product Specifications API system.

## Generated Diagrams

### 1. product-specs-api-architecture.png
- **Purpose**: High-level system architecture overview
- **Components**:
  - Client (User)
  - API Gateway (HTTP API)
  - Lambda Functions (getProducts, getProductById)
  - DynamoDB (ProductSpecifications Table)
- **Shows**: Basic data flow from client through API Gateway to Lambda functions and DynamoDB

### 2. product-specs-api-detailed.png
- **Purpose**: Detailed architecture with API endpoints and function responsibilities
- **Components**:
  - Client requests
  - API Gateway with specific endpoints:
    - GET /products
    - GET /products/{id}
    - GET /products?category={cat}
    - GET /products?brand={brand}
  - Lambda Functions with detailed responsibilities:
    - getProducts: List all products, filter by category/brand
    - getProductById: Get single product, return 404 if not found
  - DynamoDB with schema details:
    - Primary Key: product_id (String)
    - Attributes: name, category, brand, specifications (Map), timestamps

## Architecture Highlights

- **Serverless Design**: Uses API Gateway + Lambda + DynamoDB for scalability
- **RESTful API**: Standard HTTP endpoints for product operations
- **Flexible Schema**: DynamoDB supports varying product specifications
- **Node.js Runtime**: Lambda functions use Node.js 18.x
- **CORS Enabled**: API Gateway configured for web client access
- **On-demand Billing**: DynamoDB configured for cost-effective scaling

## Security Features

- IAM roles with minimal DynamoDB permissions for Lambda functions
- API Gateway request validation
- No authentication required (prototype system)

Generated on: 2025-11-16T21:47:48.601-05:00
