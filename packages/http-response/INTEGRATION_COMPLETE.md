# HTTP Response Node - Integration Complete ✅

The HTTP Response node is now fully integrated with the webhook system!

## What Was Changed

### 1. TriggerService (`backend/src/services/TriggerService.ts`)
- Modified `handleWebhookTrigger` to check webhook trigger's `responseMode` parameter
- Added `waitForExecutionCompletion()` method to poll execution status
- Added `extractResponseData()` method to extract HTTP Response node output
- Returns `responseData` in the result when `responseMode: "lastNode"`

### 2. Webhook Routes (`backend/src/routes/webhook.ts`)
- Added `sendWebhookResponse()` helper function
- Checks for `responseData` in execution result
- Sets custom status codes, headers, and cookies from HTTP Response node
- Falls back to standard response when no HTTP Response node is present

## How It Works

1. **Webhook Trigger Configuration**
   - Set `Response Mode` to "When Workflow Finishes" (lastNode)
   - This tells the system to wait for workflow completion

2. **Workflow Execution**
   - Webhook receives request
   - Workflow executes (Request Parser → Validator → MySQL → HTTP Response)
   - System waits for execution to complete (polls every 500ms, 30s timeout)

3. **Response Extraction**
   - Looks for node output with `_httpResponse: true` flag
   - Extracts statusCode, headers, body, and cookies
   - Returns custom response to webhook caller

4. **Response Delivery**
   - Sets HTTP status code (200, 201, 400, 404, etc.)
   - Sets custom headers (CORS, Cache-Control, etc.)
   - Sets cookies (authentication, session, etc.)
   - Sends response body (JSON, text, HTML, XML)

## Example Workflow

```
Webhook Trigger (responseMode: "lastNode")
  ↓
Request Parser (extract params/body)
  ↓
Validator (validate input)
  ↓ [valid]
MySQL (database operation)
  ↓
HTTP Response (statusCode: 200, body: result)
```

## Testing

### 1. Create a REST API Workflow

**Nodes:**
1. Webhook Trigger
   - Response Mode: "When Workflow Finishes"
   - HTTP Method: GET

2. PostgreSQL/MySQL
   - Operation: Select
   - Table: users

3. HTTP Response
   - Response Mode: "Using Input Data"
   - Status Code: 200 OK
   - Enable CORS: true

### 2. Test the Endpoint

```bash
# Test mode (shows execution in editor)
curl http://localhost:4000/webhook/{webhookId}?test=true

# Production mode
curl http://localhost:4000/webhook/{webhookId}
```

### 3. Expected Response

```json
{
  "rows": [
    {"id": 1, "name": "John", "email": "john@example.com"},
    {"id": 2, "name": "Jane", "email": "jane@example.com"}
  ],
  "rowCount": 2
}
```

With headers:
```
HTTP/1.1 200 OK
Content-Type: application/json
Access-Control-Allow-Origin: *
Access-Control-Allow-Methods: GET, POST, PUT, DELETE, PATCH, OPTIONS
Access-Control-Allow-Headers: Content-Type, Authorization
```

## Error Handling

### Validation Errors (Validator Node)

```
Webhook → Parser → Validator → [invalid] → HTTP Response (400)
```

Response:
```json
{
  "valid": false,
  "errors": [
    {
      "field": "email",
      "rule": "email",
      "message": "Valid email is required"
    }
  ]
}
```

### Database Errors

If MySQL/PostgreSQL fails and `continueOnFail` is enabled:
```json
{
  "error": true,
  "errorMessage": "Connection failed",
  "errorCode": "ECONNREFUSED"
}
```

## Response Modes

### "Immediately" (onReceived)
- Returns standard webhook response immediately
- Workflow continues executing in background
- Use for fire-and-forget webhooks

### "When Workflow Finishes" (lastNode)
- Waits for workflow to complete
- Returns HTTP Response node data
- Use for REST API endpoints that need custom responses

## Performance Considerations

- **Polling Interval**: 500ms (checks execution status twice per second)
- **Timeout**: 30 seconds (configurable in TriggerService)
- **Database Queries**: One query per poll to check execution status
- **Recommendation**: Keep workflows under 30 seconds for best UX

## Limitations

1. **Timeout**: Workflows must complete within 30 seconds
2. **Test Mode**: Always returns standard response (for editor visibility)
3. **Multiple HTTP Response Nodes**: Only the first one found is used
4. **No Streaming**: Response is sent after complete execution

## Future Enhancements

- [ ] Configurable timeout per webhook
- [ ] Streaming responses for long-running workflows
- [ ] Multiple response formats (binary, file downloads)
- [ ] Response caching
- [ ] Rate limiting integration
- [ ] Request/response logging

## Troubleshooting

### Response Not Custom
- Check webhook trigger `Response Mode` is set to "When Workflow Finishes"
- Verify HTTP Response node is connected and executing
- Check execution logs for errors

### Timeout Errors
- Reduce workflow complexity
- Optimize database queries
- Increase timeout in TriggerService (line ~1290)

### CORS Issues
- Enable CORS in HTTP Response node
- Set appropriate CORS Origin (use * for development)
- Check browser console for CORS errors

## Related Nodes

- **Request Parser**: Extract request data
- **Validator**: Validate input before processing
- **HTTP Response**: Format and send custom responses

## Documentation

- [HTTP Response Node README](./README.md)
- [Request Parser Node](../request-parser/README.md)
- [Validator Node](../validator/README.md)
