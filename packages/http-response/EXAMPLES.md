# HTTP Response Node - Usage Examples

## Example 1: Return Only Specific Fields

**Scenario**: You have user data with passwords and want to return only safe fields.

**Input Data**:
```json
{
  "id": 123,
  "name": "John Doe",
  "email": "john@example.com",
  "password": "hashed_password_here",
  "internal_notes": "VIP customer",
  "createdAt": "2024-01-01"
}
```

**Configuration**:
- Response Mode: Using Input Data
- Filter Fields: ✅ true
- Fields to Include: `id,name,email,createdAt`
- Put Response Headers: ❌ false

**Response**:
```json
{
  "id": 123,
  "name": "John Doe",
  "email": "john@example.com",
  "createdAt": "2024-01-01"
}
```

---

## Example 2: Extract Nested Property

**Scenario**: Your workflow returns a complex object but you only want to send the data array.

**Input Data**:
```json
{
  "success": true,
  "metadata": {
    "page": 1,
    "total": 100
  },
  "data": {
    "users": [
      {"id": 1, "name": "Alice"},
      {"id": 2, "name": "Bob"}
    ]
  }
}
```

**Configuration**:
- Response Mode: Using Input Data
- Property to Return: `data.users`
- Put Response Headers: ❌ false

**Response**:
```json
[
  {"id": 1, "name": "Alice"},
  {"id": 2, "name": "Bob"}
]
```

---

## Example 3: Combine Property Extraction + Field Filtering

**Scenario**: Extract users array and return only specific fields.

**Input Data**:
```json
{
  "data": {
    "users": [
      {
        "id": 1,
        "name": "Alice",
        "email": "alice@example.com",
        "password": "hash123",
        "role": "admin"
      },
      {
        "id": 2,
        "name": "Bob",
        "email": "bob@example.com",
        "password": "hash456",
        "role": "user"
      }
    ]
  }
}
```

**Configuration**:
- Response Mode: Using Input Data
- Property to Return: `data.users`
- Filter Fields: ✅ true
- Fields to Include: `id,name,email`
- Put Response Headers: ❌ false

**Response**:
```json
[
  {
    "id": 1,
    "name": "Alice",
    "email": "alice@example.com"
  },
  {
    "id": 2,
    "name": "Bob",
    "email": "bob@example.com"
  }
]
```

---

## Example 4: Simple Response Without Headers

**Scenario**: Return a success message without any custom headers.

**Configuration**:
- Response Mode: Using Fields Below
- Status Code: 200 OK
- Response Body: `{"success": true, "message": "Operation completed"}`
- Put Response Headers: ❌ false
- Enable CORS: ✅ true (default)

**Response**:
```
Status: 200
Headers:
  Content-Type: application/json
  Access-Control-Allow-Origin: *
  Access-Control-Allow-Methods: GET, POST, PUT, DELETE, PATCH, OPTIONS
  Access-Control-Allow-Headers: Content-Type, Authorization
  Access-Control-Allow-Credentials: true

Body:
{
  "success": true,
  "message": "Operation completed"
}
```

---

## Example 5: Response With Custom Headers

**Scenario**: Return data with rate limiting headers.

**Configuration**:
- Response Mode: Using Input Data
- Status Code: 200 OK
- Put Response Headers: ✅ true
- Response Headers:
```json
{
  "X-Rate-Limit-Limit": "100",
  "X-Rate-Limit-Remaining": "95",
  "X-Rate-Limit-Reset": "1640000000",
  "Cache-Control": "public, max-age=300"
}
```

**Response**:
```
Status: 200
Headers:
  Content-Type: application/json
  X-Rate-Limit-Limit: 100
  X-Rate-Limit-Remaining: 95
  X-Rate-Limit-Reset: 1640000000
  Cache-Control: public, max-age=300

Body: [your data]
```

---

## Example 6: Error Response (No Custom Headers)

**Scenario**: Return validation error.

**Configuration**:
- Response Mode: Using Fields Below
- Status Code: 400 Bad Request
- Response Body:
```json
{
  "error": "Validation Failed",
  "details": [
    {"field": "email", "message": "Email is required"},
    {"field": "password", "message": "Password must be at least 8 characters"}
  ]
}
```
- Put Response Headers: ❌ false

**Response**:
```
Status: 400
Headers:
  Content-Type: application/json

Body:
{
  "error": "Validation Failed",
  "details": [
    {"field": "email", "message": "Email is required"},
    {"field": "password", "message": "Password must be at least 8 characters"}
  ]
}
```

---

## Example 7: Array Index Access

**Scenario**: Return only the first item from an array.

**Input Data**:
```json
{
  "items": [
    {"id": 1, "name": "First"},
    {"id": 2, "name": "Second"},
    {"id": 3, "name": "Third"}
  ]
}
```

**Configuration**:
- Response Mode: Using Input Data
- Property to Return: `items[0]`

**Response**:
```json
{
  "id": 1,
  "name": "First"
}
```

---

## Common Patterns

### API Endpoint Pattern
```
Webhook → Validation → Database Query → HTTP Response
                ↓                           ↑
            (if invalid)              (filter fields)
                ↓
          HTTP Response (400)
```

### Secure Data Pattern
Always filter sensitive fields:
- ❌ Don't send: `password`, `token`, `secret`, `internal_*`
- ✅ Do send: `id`, `name`, `email`, `createdAt`, `updatedAt`

### Minimal Headers Pattern
- Default: No custom headers (cleaner response)
- Only enable when needed: rate limiting, caching, custom metadata
