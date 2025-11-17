const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocumentClient, ScanCommand } = require('@aws-sdk/lib-dynamodb');

const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);

exports.handler = async (event) => {
    try {
        const { category, brand } = event.queryStringParameters || {};
        
        const params = {
            TableName: process.env.TABLE_NAME
        };

        // Add filter expressions if query parameters are provided
        if (category || brand) {
            const filterExpressions = [];
            const expressionAttributeValues = {};
            
            if (category) {
                filterExpressions.push('category = :category');
                expressionAttributeValues[':category'] = category;
            }
            
            if (brand) {
                filterExpressions.push('brand = :brand');
                expressionAttributeValues[':brand'] = brand;
            }
            
            params.FilterExpression = filterExpressions.join(' AND ');
            params.ExpressionAttributeValues = expressionAttributeValues;
        }

        const result = await docClient.send(new ScanCommand(params));

        return {
            statusCode: 200,
            headers: {
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin': '*',
                'Access-Control-Allow-Methods': 'GET',
                'Access-Control-Allow-Headers': 'Content-Type'
            },
            body: JSON.stringify({
                success: true,
                data: result.Items,
                count: result.Items.length
            })
        };
    } catch (error) {
        console.error('Error:', error);
        return {
            statusCode: 500,
            headers: {
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin': '*'
            },
            body: JSON.stringify({
                success: false,
                error: {
                    code: 'INTERNAL_ERROR',
                    message: 'Internal server error'
                }
            })
        };
    }
};
