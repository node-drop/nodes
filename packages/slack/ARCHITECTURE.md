# Slack Node Architecture

## Overview

The Slack node is a custom node implementation that integrates with the Slack Web API to enable workflow automation for team communication.

## Component Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                      Slack Custom Node                       │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌────────────────┐         ┌──────────────────┐            │
│  │  index.js      │────────▶│  Node Registry   │            │
│  │  (Exports)     │         │  (NodeLoader)    │            │
│  └────────────────┘         └──────────────────┘            │
│         │                                                     │
│         ├──────────────┬──────────────┐                     │
│         ▼              ▼              ▼                      │
│  ┌─────────────┐ ┌──────────┐ ┌────────────┐               │
│  │   Nodes     │ │   Creds  │ │   Assets   │               │
│  └─────────────┘ └──────────┘ └────────────┘               │
│         │              │              │                      │
│         ▼              ▼              ▼                      │
│  ┌─────────────┐ ┌──────────┐ ┌────────────┐               │
│  │ slack.node  │ │  slack   │ │  icon.svg  │               │
│  │    .js      │ │  .creds  │ │            │               │
│  └─────────────┘ └──────────┘ └────────────┘               │
│         │              │                                     │
│         └──────┬───────┘                                     │
│                ▼                                             │
│         ┌─────────────┐                                      │
│         │ @slack/web  │                                      │
│         │    -api     │                                      │
│         └─────────────┘                                      │
│                │                                             │
└────────────────┼─────────────────────────────────────────────┘
                 │
                 ▼
         ┌───────────────┐
         │  Slack API    │
         │  (api.slack   │
         │    .com)      │
         └───────────────┘
```

## Data Flow

### 1. Workflow Execution Flow

```
┌──────────────┐
│   Workflow   │
│   Trigger    │
└──────┬───────┘
       │
       ▼
┌──────────────┐
│  Input Data  │
│  (Previous   │
│   Nodes)     │
└──────┬───────┘
       │
       ▼
┌──────────────────────────────────────┐
│         Slack Node Execute           │
├──────────────────────────────────────┤
│  1. Get Credentials                  │
│  2. Create Slack Client              │
│  3. Get Node Parameters              │
│  4. Process Each Input Item          │
│  5. Execute Slack API Call           │
│  6. Handle Response/Errors           │
│  7. Return Results                   │
└──────┬───────────────────────────────┘
       │
       ▼
┌──────────────┐
│ Output Data  │
│  (Next Node) │
└──────────────┘
```

### 2. Credential Flow

```
┌─────────────────┐
│  User Enters    │
│  Bot Token      │
│  (xoxb-...)     │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Credential     │
│  Test Method    │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  WebClient      │
│  auth.test()    │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Slack API      │
│  Validation     │
└────────┬────────┘
         │
    ┌────┴────┐
    ▼         ▼
┌───────┐ ┌───────┐
│Success│ │ Error │
└───────┘ └───────┘
```

## Resource Structure

### Message Resource

```
Message
├── Post
│   ├── channel (required)
│   ├── text (required)
│   ├── threadTs (optional)
│   └── blocks (optional)
├── Update
│   ├── channel (required)
│   ├── messageTs (required)
│   └── text (required)
└── Delete
    ├── channel (required)
    └── messageTs (required)
```

### Channel Resource

```
Channel
├── List
│   └── (no parameters)
├── Create
│   ├── channelName (required)
│   └── isPrivate (optional)
├── Archive
│   └── channelId (required)
└── Info
    └── channelId (required)
```

### File Resource

```
File
└── Upload
    ├── channels (required)
    ├── fileContent (required)
    ├── filename (required)
    └── initialComment (optional)
```

### User Resource

```
User
├── Info
│   └── userId (required)
└── List
    └── (no parameters)
```

## Property System

### Dynamic Property Display

```javascript
{
  displayName: "Channel",
  name: "channel",
  displayOptions: {
    show: {
      resource: ["message"],
      operation: ["post"]
    }
  }
}
```

This creates context-aware forms where properties only appear when relevant.

### Property Types Used

- `credential` - Credential selector
- `options` - Dropdown selection
- `string` - Text input
- `boolean` - Checkbox
- `json` - JSON editor

## Error Handling

```
┌─────────────────┐
│  API Call       │
└────────┬────────┘
         │
    ┌────┴────┐
    ▼         ▼
┌───────┐ ┌───────────────┐
│Success│ │    Error      │
└───┬───┘ └───────┬───────┘
    │             │
    │             ▼
    │     ┌───────────────┐
    │     │ Error Handler │
    │     └───────┬───────┘
    │             │
    │             ▼
    │     ┌───────────────┐
    │     │ Error Types:  │
    │     │ - invalid_auth│
    │     │ - not_in_chan │
    │     │ - missing_scope│
    │     │ - rate_limit  │
    │     └───────┬───────┘
    │             │
    ▼             ▼
┌─────────────────────────┐
│   Return Result Object  │
│   {                     │
│     success: bool,      │
│     data/error: object  │
│   }                     │
└─────────────────────────┘
```

## Execution Context

The node has access to these context methods:

```javascript
this.getCredentials(type)      // Get credential data
this.getNodeParameter(name)    // Get property value
this.getInputData()            // Get input from previous nodes
```

## API Integration

### Slack Web API Client

```javascript
const { WebClient } = require("@slack/web-api");

const client = new WebClient(token);

// API Methods Used:
client.auth.test()              // Test credentials
client.chat.postMessage()       // Send message
client.chat.update()            // Update message
client.chat.delete()            // Delete message
client.conversations.list()     // List channels
client.conversations.create()   // Create channel
client.conversations.archive()  // Archive channel
client.conversations.info()     // Get channel info
client.files.uploadV2()         // Upload file
client.users.info()             // Get user info
client.users.list()             // List users
```

## Security Considerations

### Credential Storage
- Credentials stored encrypted in database
- Never logged or exposed in responses
- Validated before use

### Token Validation
- Format validation (xoxb-* prefix)
- Connection testing before save
- Scope verification via auth.test

### Error Messages
- No sensitive data in error messages
- Generic errors for security issues
- Detailed errors only for user mistakes

## Performance Considerations

### Rate Limiting
- Slack API has tiered rate limits
- Most methods: Tier 3 (50 req/min)
- SDK handles rate limit errors automatically

### Batch Processing
- Node processes items sequentially
- Each item gets independent API call
- Errors don't stop processing other items

### Caching
- No caching implemented (v1.0.0)
- Future: Cache channel lists, user info

## Extension Points

### Adding New Operations

1. Add operation to resource options
2. Add properties with displayOptions
3. Add case in execute() method
4. Update documentation

Example:
```javascript
// 1. Add to options
{
  name: "React",
  value: "react",
  description: "Add reaction to message"
}

// 2. Add properties
{
  displayName: "Emoji",
  name: "emoji",
  displayOptions: {
    show: {
      resource: ["message"],
      operation: ["react"]
    }
  }
}

// 3. Add execution
if (operation === "react") {
  const emoji = this.getNodeParameter("emoji");
  result = await client.reactions.add({
    channel: channel,
    timestamp: ts,
    name: emoji
  });
}
```

## Testing Strategy

### Unit Testing
- Test script validates structure
- Credential testing via API
- No mocking required for structure tests

### Integration Testing
- Requires real Slack workspace
- Test token needed
- All operations testable via workflow

### Manual Testing Checklist
- [ ] Node loads without errors
- [ ] Credentials test successfully
- [ ] Each operation executes
- [ ] Error handling works
- [ ] Properties display correctly
- [ ] Documentation is accurate

## Deployment

### Development
1. Place in `backend/custom-nodes/slack`
2. Run `npm install`
3. Restart backend or hot reload
4. Node appears in editor

### Production
1. Same as development
2. Ensure NODE_ENV=production
3. Hot reload disabled
4. Restart required for updates

## Monitoring

### Logs to Watch
- NodeLoader initialization
- Package load success/failure
- API call errors
- Credential test results

### Metrics to Track
- API call success rate
- Average response time
- Error types and frequency
- Most used operations

## Dependencies

### Direct Dependencies
```json
{
  "@slack/web-api": "^7.0.0"
}
```

### Peer Dependencies
- Node.js >= 18.0.0
- Backend NodeLoader system
- Credential system
- Workflow execution engine

## Version Compatibility

- **Node.js:** 18.0.0+
- **Slack API:** v1 (current)
- **@slack/web-api:** 7.0.0+
- **Backend:** Compatible with current NodeLoader

## Future Architecture Improvements

### v1.1.0
- Add operation result caching
- Implement retry logic
- Add batch operations

### v2.0.0
- Interactive components support
- Event subscription handling
- WebSocket for real-time updates
- Advanced error recovery

---

This architecture provides a solid foundation for Slack integration while remaining extensible for future enhancements.
