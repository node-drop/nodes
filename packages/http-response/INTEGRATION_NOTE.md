# HTTP Response Node - Integration Note

## Current Status

The HTTP Response node is **partially implemented**. It prepares response data with custom status codes, headers, and body, but the webhook system needs to be updated to use this data.

## What Works

- Node configuration and parameter handling
- Response data preparation (status code, headers, body, cookies)
- CORS configuration
- Multiple response formats

## What Needs Integration

The webhook route (`backend/src/routes/webhook.ts`) currently returns a standard JSON response:

```typescript
res.status(200).json({
  success: true,
  message: "Webhook received...",
  executionId: result.executionId
});
```

It needs to be modified to:
1. Check if the workflow execution result contains `_httpResponse: true`
2. If yes, use the response data from the HTTP Response node
3. Otherwise, return the standard response

## Required Changes

### In `backend/src/routes/webhook.ts`

After the workflow execution completes, check for HTTP Response data:

```typescript
const result = await triggerService.handleWebhookTrigger(...);

if (result.success && result.responseData?._httpResponse) {
  // Use HTTP Response node data
  const { statusCode, headers, body, cookies } = result.responseData;
  
  // Set cookies
  if (cookies && Array.isArray(cookies)) {
    cookies.forEach(cookie => {
      res.cookie(cookie.name, cookie.value, {
        maxAge: cookie.maxAge,
        httpOnly: cookie.httpOnly,
        secure: cookie.secure,
        path: cookie.path || '/'
      });
    });
  }
  
  // Set headers
  Object.entries(headers).forEach(([key, value]) => {
    res.setHeader(key, value);
  });
  
  // Send response
  res.status(statusCode).send(body);
} else {
  // Standard response
  res.status(200).json({
    success: true,
    message: "Webhook received...",
    executionId: result.executionId
  });
}
```

### In `TriggerService` or `ExecutionService`

The execution result needs to include the last node's output data so the webhook handler can access it:

```typescript
return {
  success: true,
  executionId: execution.id,
  responseData: lastNodeOutput?.json // Include last node output
};
```

## Workaround

Until the integration is complete, users can:
1. Use the HTTP Response node to format data
2. The formatted data will be visible in the execution history
3. For actual HTTP responses, the standard webhook response will be returned

## Testing After Integration

Once integrated, test with:

```bash
curl http://localhost:4000/webhook/{webhookId}?test=true
```

Expected: Custom status code, headers, and body from HTTP Response node.

## Priority

This integration should be completed before production use of REST API workflows.
