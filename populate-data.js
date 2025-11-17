const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocumentClient, PutCommand } = require('@aws-sdk/lib-dynamodb');

const client = new DynamoDBClient({ region: 'us-east-1' });
const docClient = DynamoDBDocumentClient.from(client);

const sampleProducts = [
    {
        product_id: 'PROD-001',
        name: 'Wireless Bluetooth Headphones',
        category: 'Electronics',
        brand: 'TechSound',
        specifications: {
            color: 'Black',
            battery_life: '20 hours',
            connectivity: 'Bluetooth 5.0',
            price: 99.99,
            weight: '250g'
        },
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
    },
    {
        product_id: 'PROD-002',
        name: 'Gaming Laptop',
        category: 'Electronics',
        brand: 'GameTech',
        specifications: {
            processor: 'Intel i7',
            ram: '16GB',
            storage: '512GB SSD',
            graphics: 'RTX 3060',
            price: 1299.99,
            screen_size: '15.6 inches'
        },
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
    },
    {
        product_id: 'PROD-003',
        name: 'Smartphone Pro',
        category: 'Electronics',
        brand: 'MobileTech',
        specifications: {
            storage: '128GB',
            camera: '48MP',
            battery: '4000mAh',
            display: '6.1 inch OLED',
            price: 799.99,
            color: 'Space Gray'
        },
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
    },
    {
        product_id: 'PROD-004',
        name: 'Cotton T-Shirt',
        category: 'Clothing',
        brand: 'ComfortWear',
        specifications: {
            material: '100% Cotton',
            sizes: ['S', 'M', 'L', 'XL'],
            colors: ['White', 'Black', 'Navy'],
            price: 24.99,
            care_instructions: 'Machine wash cold'
        },
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
    },
    {
        product_id: 'PROD-005',
        name: 'Running Shoes',
        category: 'Clothing',
        brand: 'SportFit',
        specifications: {
            material: 'Mesh and synthetic',
            sizes: ['7', '8', '9', '10', '11'],
            colors: ['Black', 'White', 'Blue'],
            price: 89.99,
            type: 'Athletic'
        },
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
    },
    {
        product_id: 'PROD-006',
        name: 'Leather Jacket',
        category: 'Clothing',
        brand: 'StyleCraft',
        specifications: {
            material: 'Genuine Leather',
            sizes: ['S', 'M', 'L', 'XL'],
            color: 'Brown',
            price: 199.99,
            lining: 'Polyester'
        },
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
    },
    {
        product_id: 'PROD-007',
        name: 'Coffee Table',
        category: 'Home & Garden',
        brand: 'HomeStyle',
        specifications: {
            material: 'Oak Wood',
            dimensions: '120cm x 60cm x 45cm',
            color: 'Natural',
            price: 299.99,
            assembly_required: true
        },
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
    },
    {
        product_id: 'PROD-008',
        name: 'Garden Hose',
        category: 'Home & Garden',
        brand: 'GardenPro',
        specifications: {
            length: '50 feet',
            material: 'Reinforced rubber',
            diameter: '5/8 inch',
            price: 39.99,
            warranty: '2 years'
        },
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
    },
    {
        product_id: 'PROD-009',
        name: 'Kitchen Blender',
        category: 'Home & Garden',
        brand: 'KitchenMaster',
        specifications: {
            power: '1000W',
            capacity: '1.5L',
            speeds: 10,
            color: 'Stainless Steel',
            price: 129.99,
            warranty: '3 years'
        },
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
    },
    {
        product_id: 'PROD-010',
        name: 'Wireless Mouse',
        category: 'Electronics',
        brand: 'TechSound',
        specifications: {
            connectivity: 'Wireless 2.4GHz',
            battery_life: '12 months',
            dpi: '1600',
            color: 'Black',
            price: 29.99,
            ergonomic: true
        },
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
    }
];

async function populateData() {
    try {
        console.log('Starting to populate DynamoDB table with sample data...');
        
        for (const product of sampleProducts) {
            const params = {
                TableName: 'ProductSpecifications20251116214424',
                Item: product
            };
            
            await docClient.send(new PutCommand(params));
            console.log(`Added product: ${product.product_id} - ${product.name}`);
        }
        
        console.log('Successfully populated all sample data!');
    } catch (error) {
        console.error('Error populating data:', error);
    }
}

populateData();
