# HTTP Response Node

Send HTTP responses with custom status codes, headers, and body for REST API endpoints.

## Features

- ✅ Custom HTTP status codes (200, 201, 400, 404, 500, etc.)
- ✅ Custom response headers
- ✅ JSON, Text, HTML, XML response formats
- ✅ CORS configuration
- ✅ Cookie management
- ✅ Use input data or define custom response body

## Use Cases

1. **REST API Endpoints** - Return properly formatted API responses
2. **Error Handling** - Send appropriate error status codes and messages
3. **CORS Support** - Enable cross-origin requests for web applications
4. **Cookie Management** - Set authentication or session cookies
5. **Custom Headers** - Add cache control, security headers, etc.

## Configuration

### Response Mode
- **Using Fields Below**: Define response using the configuration fields
- **Using Input Data**: Use data from previous node as response body

### Status Codes
Common status codes available:
- **2xx Success**: 200 OK, 201 Created, 204 No Content
- **3xx Redirection**: 301, 302, 304
- **4xx Client Errors**: 400, 401, 403, 404, 422, 429
- **5xx Server Errors**: 500, 502, 503
- **Custom**: Any status code between 100-599

### Response Body
Define the response body as JSON when using "Using Fields Below" mode.

### Property to Return (Input Data Mode)
Extract a specific property from input data using dot notation:
- `data.users` - Returns the users array from data object
- `items[0]` - Returns the first item from items array
- `user.profile.email` - Returns nested email field
- Leave empty to return all data

### Filter Fields (Input Data Mode)
Filter the response to include only specific fields:
- Enable "Filter Fields" toggle
- Click "Add Field" to add each field you want to include
- Supports nested fields: `user.name`, `user.email`, `data.items`
- Works with arrays - filters each item automatically

**Example**: To include only `id`, `name`, and `email`:
1. Click "Add Field" → Enter `id`
2. Click "Add Field" → Enter `name`
3. Click "Add Field" → Enter `email`

### Headers
Optionally add custom headers:
- Enable "Put Response Headers" toggle
- Add headers as JSON object:
```json
{
  "X-Custom-Header": "value",
  "Cache-Control": "no-cache",
  "X-Rate-Limit": "100"
}
```

### CORS Configuration
- **Enable CORS**: Toggle CORS headers
- **CORS Origin**: Allowed origins (* for all)
- **CORS Methods**: Allowed HTTP methods
- **CORS Headers**: Allowed request headers

### Cookies
Set cookies as an array of cookie objects:
```json
[
  {
    "name": "session",
    "value": "abc123",
    "maxAge": 3600,
    "httpOnly": true,
    "secure": true,
    "path": "/"
  }
]
```

## Example Workflows

### 1. Simple Success Response
```
Webhook Trigger → MySQL → HTTP Response
```
Configuration:
- Status Code: 200 OK
- Response Mode: Using Input Data
- Body Format: JSON

### 2. Return Specific Property
```
Webhook Trigger → MySQL → HTTP Response
```
Configuration:
- Response Mode: Using Input Data
- Property to Return: `data.users`
- Returns only the users array instead of entire response

### 3. Filter Specific Fields
```
Webhook Trigger → MySQL → HTTP Response
```
Configuration:
- Response Mode: Using Input Data
- Filter Fields: true
- Fields to Include: 
  - Add Field: `id`
  - Add Field: `name`
  - Add Field: `email`
- Returns only id, name, and email fields from each record

### 4. Error Response (No Headers)
```
Webhook Trigger → Validation → HTTP Response
```
Configuration:
- Status Code: 400 Bad Request
- Response Body: `{"error": "Invalid input", "details": "Email is required"}`
- Put Response Headers: false (default)

### 5. Created Resource with Headers
```
Webhook Trigger → MySQL Insert → HTTP Response
```
Configuration:
- Status Code: 201 Created
- Response Mode: Using Input Data
- Put Response Headers: true
- Headers: `{"Location": "/api/users/123"}`

### 6. API with CORS
```
Webhook Trigger → Process Data → HTTP Response
```
Configuration:
- Enable CORS: true
- CORS Origin: https://myapp.com
- CORS Methods: GET, POST, PUT, DELETE

## Response Structure

The node outputs response data that the webhook handler uses:

```json
{
  "statusCode": 200,
  "headers": {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*"
  },
  "body": {
    "success": true,
    "data": {...}
  },
  "cookies": [],
  "_httpResponse": true
}
```

## Best Practices

1. **Always set appropriate status codes** - Use 2xx for success, 4xx for client errors, 5xx for server errors
2. **Filter sensitive data** - Use "Filter Fields" to exclude sensitive information like passwords or tokens
3. **Return only needed data** - Use "Property to Return" to send specific data instead of entire objects
4. **Minimize headers** - Only enable "Put Response Headers" when you need custom headers
5. **Enable CORS for web APIs** - Configure proper CORS headers for browser-based clients
6. **Use consistent response formats** - Maintain a standard structure across your API
7. **Set proper Content-Type** - Match the content type to your response format
8. **Handle errors gracefully** - Return meaningful error messages with appropriate status codes

## Tips

- Use this node at the end of webhook-triggered workflows to send responses
- Combine with validation nodes to return 400 errors for invalid input
- Use 201 status code when creating new resources
- Filter fields to exclude sensitive data (passwords, tokens, internal IDs)
- Use "Property to Return" to extract nested data: `data.result.items`
- Combine property extraction with field filtering for precise control
- Only enable custom headers when needed to keep responses clean
- Set Cache-Control headers for cacheable responses
- Use 429 status code with rate limiting nodes
