# Slack Node - Quick Start Guide

Get started with the Slack node in 5 minutes!

## Step 1: Create Slack App (2 minutes)

1. Visit https://api.slack.com/apps
2. Click **"Create New App"** → **"From scratch"**
3. Enter app name (e.g., "Workflow Bot")
4. Select your workspace
5. Click **"Create App"**

## Step 2: Add Permissions (1 minute)

1. Click **"OAuth & Permissions"** in the sidebar
2. Scroll to **"Bot Token Scopes"**
3. Click **"Add an OAuth Scope"** and add these:
   - `chat:write` (required)
   - `channels:read` (optional)
   - `files:write` (optional)
   - `users:read` (optional)

## Step 3: Install to Workspace (1 minute)

1. Scroll up to **"OAuth Tokens for Your Workspace"**
2. Click **"Install to Workspace"**
3. Click **"Allow"**
4. **Copy the Bot User OAuth Token** (starts with `xoxb-`)

## Step 4: Add to Your Workflow (1 minute)

1. Add the **Slack** node to your workflow
2. Click **"Create New Credential"**
3. Paste your token in **"Access Token"**
4. Click **"Test"** to verify
5. Click **"Save"**

## Step 5: Send Your First Message!

1. Select **Resource**: Message
2. Select **Operation**: Post
3. Enter **Channel**: `#general`
4. Enter **Text**: `Hello from my workflow! 🚀`
5. Run your workflow!

## Common First Steps

### Invite Bot to Channel

Before sending messages, invite your bot:
```
/invite @YourBotName
```

### Send to Private Channel

1. Invite bot to the private channel first
2. Use channel ID instead of name (get it from "List Channels")

### Upload a File

```javascript
Resource: File
Operation: Upload
Channels: #general
File Content: Hello, this is a test file!
Filename: test.txt
```

### Create a New Channel

```javascript
Resource: Channel
Operation: Create
Channel Name: my-new-channel
Is Private: false
```

## Next Steps

- Read the full [README.md](./README.md) for all features
- Try [Slack Block Kit](https://app.slack.com/block-kit-builder) for rich messages
- Explore channel and user operations
- Set up automated notifications

## Troubleshooting

**"not_in_channel" error?**
→ Invite your bot: `/invite @YourBotName`

**"invalid_auth" error?**
→ Check your token starts with `xoxb-`

**"missing_scope" error?**
→ Add the required scope and reinstall the app

## Need Help?

Check the [Slack API Documentation](https://api.slack.com/) or the detailed [README.md](./README.md) file.
