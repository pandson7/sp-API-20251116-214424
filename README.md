# Product Specifications API

A serverless AWS API solution for managing and accessing product specifications with flexible JSON schema support.

## 🚀 Features

- **RESTful API** with HTTP API Gateway
- **Serverless Architecture** using AWS Lambda and DynamoDB
- **Flexible JSON Schema** for product specifications
- **Query Filtering** by category and brand
- **Auto-scaling** DynamoDB with provisioned capacity
- **CORS Support** for web applications
- **Comprehensive Error Handling**

## 📋 API Endpoints

### Base URL
```
https://l6r1tjtnj3.execute-api.us-east-1.amazonaws.com/prod
```

### Endpoints

| Method | Endpoint | Description | Query Parameters |
|--------|----------|-------------|------------------|
| GET | `/products` | Get all products or filtered products | `category`, `brand` |
| GET | `/products/{id}` | Get a specific product by ID | - |

## 🏗️ Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   API Gateway   │───▶│  Lambda Functions │───▶│   DynamoDB      │
│   (HTTP API)    │    │  - GetProducts    │    │ ProductSpecs    │
│                 │    │  - GetProductById │    │                 │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## 📦 Project Structure

```
sp-API-20251116-214424/
├── cdk/                          # AWS CDK infrastructure code
│   ├── lib/cdk-stack.ts         # Main stack definition
│   ├── bin/cdk.ts               # CDK app entry point
│   └── package.json             # CDK dependencies
├── lambda/
│   ├── get-products/            # Lambda function for product listing
│   │   ├── index.js            # Function handler
│   │   └── package.json        # Dependencies
│   └── get-product-by-id/       # Lambda function for single product
│       ├── index.js            # Function handler
│       └── package.json        # Dependencies
├── specs/                       # Project specifications
│   ├── requirements.md         # Functional requirements
│   ├── design.md              # Technical design
│   └── tasks.md               # Implementation tasks
├── generated-diagrams/          # Architecture diagrams
├── pricing/                     # Cost analysis
├── populate-data.js            # Sample data population script
├── PROJECT_SUMMARY.md          # Detailed project summary
└── README.md                   # This file
```

## 🛠️ Deployment

### Prerequisites
- AWS CLI configured
- Node.js 18+ installed
- AWS CDK CLI installed

### Deploy Infrastructure
```bash
cd cdk
npm install
cdk deploy
```

### Populate Sample Data
```bash
node populate-data.js
```

## 📊 Sample Data

The API includes 10 sample products across different categories:

- **Electronics**: Headphones, Smartphones, Laptops, Tablets
- **Clothing**: T-shirts, Jeans, Sneakers
- **Home & Garden**: Coffee Makers, Vacuum Cleaners, Garden Tools

## 🔧 Usage Examples

### Get All Products
```bash
curl -X GET "https://l6r1tjtnj3.execute-api.us-east-1.amazonaws.com/prod/products"
```

### Get Product by ID
```bash
curl -X GET "https://l6r1tjtnj3.execute-api.us-east-1.amazonaws.com/prod/products/PROD-001"
```

### Filter by Category
```bash
curl -X GET "https://l6r1tjtnj3.execute-api.us-east-1.amazonaws.com/prod/products?category=Electronics"
```

### Filter by Brand
```bash
curl -X GET "https://l6r1tjtnj3.execute-api.us-east-1.amazonaws.com/prod/products?brand=TechSound"
```

## 📈 Performance

- **Response Time**: < 2 seconds for all endpoints
- **Scalability**: Auto-scaling DynamoDB capacity
- **Availability**: 99.9% uptime with AWS managed services
- **Security**: IAM roles with least privilege access

## 💰 Cost Estimation

Based on 1,000 requests/month:
- **API Gateway**: ~$3.50/month
- **Lambda**: ~$0.20/month
- **DynamoDB**: ~$1.25/month
- **Total**: ~$5/month

See `pricing/pricing-analysis.md` for detailed cost breakdown.

## 🧪 Testing

All endpoints have been thoroughly tested:
- ✅ Product retrieval (all products)
- ✅ Single product lookup
- ✅ Category filtering
- ✅ Brand filtering
- ✅ Error handling (404, validation)
- ✅ CORS functionality

## 📝 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📞 Support

For questions or issues, please refer to the project documentation or create an issue in the repository.
