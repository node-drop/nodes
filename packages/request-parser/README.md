# Request Parser Node

Parse and extract data from incoming HTTP requests including query parameters, path parameters, request body, headers, and more.

## Features

- ✅ Extract query parameters from URL
- ✅ Extract path parameters (e.g., `/users/:id`)
- ✅ Parse request body (JSON)
- ✅ Extract HTTP headers
- ✅ Get HTTP method and client IP
- ✅ Automatic type conversion (strings to numbers/booleans)
- ✅ Flexible output formats (structured or flat)
- ✅ Selective field extraction

## Use Cases

1. **REST API Parameter Extraction** - Parse `/api/users/:id` to get user ID
2. **Query String Parsing** - Extract pagination, filters, search terms
3. **Request Body Validation** - Extract specific fields from POST/PUT requests
4. **Header-based Logic** - Extract authentication tokens, API keys
5. **Client Information** - Get IP address, user agent

## Configuration

### Extract Query Parameters
Extract URL query parameters like `?page=1&limit=10&search=test`

**Query Parameters to Extract**: Comma-separated list of parameter names (leave empty for all)
- Example: `page, limit, search, filter`
- Empty: Extracts all query parameters

### Extract Path Parameters
Extract dynamic segments from URL paths like `/users/123/posts/456`

**Path Pattern**: Define the URL pattern with parameter placeholders
- Example: `/users/:id/posts/:postId`
- Example: `/api/v1/products/:productId`

### Extract Request Body
Parse and extract fields from JSON request body

**Body Fields to Extract**: Comma-separated list of field names (leave empty for all)
- Example: `name, email, password, age`
- Empty: Extracts all body fields

### Extract Headers
Get HTTP headers from the request

**Headers to Extract**: Comma-separated list of header names (leave empty for all)
- Example: `content-type, authorization, x-api-key`
- Common headers: `authorization, user-agent, content-type`

### Additional Options
- **Extract Method**: Get HTTP method (GET, POST, PUT, DELETE, etc.)
- **Extract IP Address**: Get client IP address
- **Type Conversion**: Auto-convert strings to numbers/booleans
- **Trim Strings**: Remove whitespace from string values

### Output Format
- **Structured**: Organize into separate objects (query, params, body, headers)
- **Flat**: Flatten all data into a single object

## Example Workflows

### 1. REST API with Path Parameters
```
Webhook Trigger → Request Parser → MySQL → HTTP Response
```

Request: `GET /api/users/123`

Request Parser Configuration:
- Extract Path Parameters: true
- Path Pattern: `/api/users/:id`

Output:
```json
{
  "params": {
    "id": 123
  },
  "method": "GET"
}
```

### 2. Pagination and Filtering
```
Webhook Trigger → Request Parser → MySQL → HTTP Response
```

Request: `GET /api/products?page=2&limit=20&category=electronics`

Request Parser Configuration:
- Extract Query Parameters: true
- Query Parameters: `page, limit, category`
- Type Conversion: true

Output:
```json
{
  "query": {
    "page": 2,
    "limit": 20,
    "category": "electronics"
  }
}
```

### 3. Create Resource with Body
```
Webhook Trigger → Request Parser → Validation → MySQL Insert → HTTP Response
```

Request: `POST /api/users` with body:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "age": "30"
}
```

Request Parser Configuration:
- Extract Body: true
- Body Fields: `name, email, age`
- Type Conversion: true

Output:
```json
{
  "body": {
    "name": "John Doe",
    "email": "john@example.com",
    "age": 30
  }
}
```

### 4. Authentication Header Extraction
```
Webhook Trigger → Request Parser → JWT Validation → Process → HTTP Response
```

Request Headers:
```
Authorization: Bearer eyJhbGc...
Content-Type: application/json
```

Request Parser Configuration:
- Extract Headers: true
- Headers to Extract: `authorization, content-type`

Output:
```json
{
  "headers": {
    "authorization": "Bearer eyJhbGc...",
    "content-type": "application/json"
  }
}
```

### 5. Complex API Endpoint
```
Webhook Trigger → Request Parser → Validation → MySQL → HTTP Response
```

Request: `PUT /api/users/123/posts/456?published=true`

Request Parser Configuration:
- Extract Path: true, Pattern: `/api/users/:userId/posts/:postId`
- Extract Query: true, Parameters: `published`
- Extract Body: true
- Extract Method: true

Output (Structured):
```json
{
  "params": {
    "userId": 123,
    "postId": 456
  },
  "query": {
    "published": true
  },
  "body": {
    "title": "Updated Title",
    "content": "Updated content"
  },
  "method": "PUT"
}
```

## Output Formats

### Structured Format
Organizes data into separate objects:
```json
{
  "query": { "page": 1, "limit": 10 },
  "params": { "id": 123 },
  "body": { "name": "John" },
  "headers": { "authorization": "Bearer ..." },
  "method": "POST",
  "ip": "192.168.1.1"
}
```

### Flat Format
Flattens all data into a single level:
```json
{
  "page": 1,
  "limit": 10,
  "id": 123,
  "name": "John",
  "header_authorization": "Bearer ...",
  "method": "POST",
  "ip": "192.168.1.1"
}
```

## Type Conversion

When enabled, automatically converts string values:
- `"123"` → `123` (number)
- `"45.67"` → `45.67` (float)
- `"true"` → `true` (boolean)
- `"false"` → `false` (boolean)
- `"null"` → `null`

## Best Practices

1. **Extract only what you need** - Specify field names to improve performance
2. **Use type conversion** - Automatically get correct data types
3. **Use structured format** - Easier to work with in subsequent nodes
4. **Validate after parsing** - Use validation node to check extracted data
5. **Handle missing fields** - Check for undefined values in subsequent nodes

## Tips

- Use with Webhook Trigger node to build REST APIs
- Combine with Validation node for input validation
- Path patterns support multiple parameters: `/api/:version/users/:id`
- Headers are case-insensitive
- IP extraction checks X-Forwarded-For and X-Real-IP headers
