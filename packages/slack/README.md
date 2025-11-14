# Slack Node

Send messages, upload files, and manage Slack channels in your workflows.

## Features

### Message Operations
- **Post Message** - Send messages to channels or threads
- **Update Message** - Edit existing messages
- **Delete Message** - Remove messages

### Channel Operations
- **List Channels** - Get all channels in workspace
- **Create Channel** - Create new public or private channels
- **Archive Channel** - Archive a channel
- **Get Channel Info** - Retrieve channel details

### File Operations
- **Upload File** - Upload files to channels with optional comments

### User Operations
- **Get User Info** - Retrieve user details
- **List Users** - Get all users in workspace

## Setup

### 1. Create a Slack App

1. Go to [Slack API Apps](https://api.slack.com/apps)
2. Click "Create New App" → "From scratch"
3. Name your app and select your workspace
4. Click "Create App"

### 2. Configure OAuth & Permissions

1. In your app settings, go to "OAuth & Permissions"
2. Scroll to "Scopes" → "Bot Token Scopes"
3. Add the following scopes:
   - `chat:write` - Send messages
   - `chat:write.public` - Send messages to public channels
   - `channels:read` - View basic channel info
   - `channels:manage` - Manage public channels
   - `groups:read` - View private channels
   - `groups:write` - Manage private channels
   - `files:write` - Upload files
   - `users:read` - View users
   - `users:read.email` - View user emails (optional)

### 3. Install App to Workspace

1. Scroll up to "OAuth Tokens for Your Workspace"
2. Click "Install to Workspace"
3. Review permissions and click "Allow"
4. Copy the "Bot User OAuth Token" (starts with `xoxb-`)

### 4. Add Credentials in Workflow

1. In your workflow, add the Slack node
2. Click "Create New Credential"
3. Paste your Bot User OAuth Token
4. Click "Test" to verify connection
5. Save the credential

## Usage Examples

### Send a Simple Message

```javascript
Resource: Message
Operation: Post
Channel: #general
Text: Hello from my workflow!
```

### Send a Message with Blocks

```javascript
Resource: Message
Operation: Post
Channel: #general
Text: Fallback text
Blocks: [
  {
    "type": "section",
    "text": {
      "type": "mrkdwn",
      "text": "*Hello!* This is a _formatted_ message."
    }
  }
]
```

### Reply to a Thread

```javascript
Resource: Message
Operation: Post
Channel: #general
Text: This is a reply
Thread TS: 1234567890.123456
```

### Upload a File

```javascript
Resource: File
Operation: Upload
Channels: #general,#random
File Content: Your file content here
Filename: report.txt
Initial Comment: Here's today's report!
```

### Create a Channel

```javascript
Resource: Channel
Operation: Create
Channel Name: new-project
Is Private: false
```

### List All Channels

```javascript
Resource: Channel
Operation: List
```

## Tips

### Getting Channel IDs

- Use the "List Channels" operation to get channel IDs
- Channel IDs start with `C` (e.g., `C1234567890`)
- You can use channel names with `#` for posting messages

### Getting Message Timestamps

- When you post a message, the response includes `ts` (timestamp)
- Use this timestamp to update or delete the message later
- Store it in your workflow data for later operations

### Thread Replies

- To reply in a thread, use the parent message's `ts` as `Thread TS`
- All replies with the same `Thread TS` appear in the same thread

### Block Kit

- Use [Slack Block Kit Builder](https://app.slack.com/block-kit-builder) to design rich messages
- Copy the JSON and paste into the Blocks field
- Blocks override the Text field (but Text is still required as fallback)

### File Uploads

- Files can be uploaded to multiple channels at once
- Separate channel names/IDs with commas
- File content can be plain text or base64-encoded binary data

## Common Issues

### "not_in_channel" Error

**Solution:** Invite your bot to the channel first:
- Type `/invite @YourBotName` in the channel
- Or add the bot through channel settings

### "channel_not_found" Error

**Solution:** 
- Use channel ID instead of name for private channels
- Ensure the bot has access to the channel
- Use the "List Channels" operation to find the correct ID

### "missing_scope" Error

**Solution:**
- Go to your Slack App settings
- Add the required scope in "OAuth & Permissions"
- Reinstall the app to your workspace

### Authentication Failed

**Solution:**
- Verify your token starts with `xoxb-`
- Ensure you copied the entire token
- Check if the token was revoked
- Generate a new token if needed

## API Rate Limits

Slack has rate limits for API calls:
- Tier 1: 1 request per minute
- Tier 2: 20 requests per minute
- Tier 3: 50 requests per minute
- Tier 4: 100 requests per minute

Most methods are Tier 3 or 4. The node handles rate limit errors automatically.

## Resources

- [Slack API Documentation](https://api.slack.com/)
- [Block Kit Builder](https://app.slack.com/block-kit-builder)
- [Message Formatting](https://api.slack.com/reference/surfaces/formatting)
- [OAuth Scopes](https://api.slack.com/scopes)

## Support

For issues or questions:
1. Check the Slack API documentation
2. Verify your bot has the required permissions
3. Test your credentials using the "Test" button
4. Check the workflow execution logs for detailed error messages
