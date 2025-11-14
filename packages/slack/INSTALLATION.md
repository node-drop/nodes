# Slack Node Installation Guide

## Installation

The Slack node is already installed in your `backend/custom-nodes/slack` directory!

### Option 1: Automatic Loading (Recommended)

The NodeLoader automatically scans the `backend/custom-nodes` directory on startup.

**Simply restart your backend server:**

```bash
# From the backend directory
npm run dev
```

The Slack node will be automatically loaded and available in your workflow editor.

### Option 2: Hot Reload (Development Mode)

If your backend is already running in development mode, you can reload the node without restarting:

**Using the API:**

```bash
curl -X POST http://localhost:3000/api/custom-nodes/packages/slack/reload \
  -H "Authorization: Bearer YOUR_AUTH_TOKEN" \
  -H "Content-Type: application/json"
```

**Or manually load:**

```bash
curl -X POST http://localhost:3000/api/custom-nodes/packages/load \
  -H "Authorization: Bearer YOUR_AUTH_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"packagePath": "backend/custom-nodes/slack"}'
```

### Option 3: Manual Verification

Check if the node is loaded:

```bash
curl http://localhost:3000/api/custom-nodes/packages \
  -H "Authorization: Bearer YOUR_AUTH_TOKEN"
```

You should see "slack" in the list of loaded packages.

## Verification

### 1. Test the Node Module

Run the test script to verify the node structure:

```bash
cd backend/custom-nodes/slack
node test-slack-node.js
```

You should see:
- ✅ Node loaded successfully
- 📦 Node information
- 🔐 Credentials info
- 🔧 All operations listed

### 2. Test with Slack Token (Optional)

If you have a Slack Bot Token, test the credentials:

```bash
SLACK_TOKEN=xoxb-your-token node test-slack-node.js
```

This will verify your token can connect to Slack.

### 3. Check in Workflow Editor

1. Open your workflow editor
2. Click "Add Node"
3. Search for "Slack"
4. You should see the Slack node with the purple icon

## Dependencies

The Slack node requires the `@slack/web-api` package, which is already installed:

```bash
cd backend/custom-nodes/slack
npm install  # Already done during setup
```

## Troubleshooting

### Node Not Appearing in Editor

**Solution 1: Restart Backend**
```bash
# Stop the backend (Ctrl+C)
# Start it again
npm run dev
```

**Solution 2: Check Logs**
Look for errors in the backend console:
```
NodeLoader initialized
Custom nodes auto-load completed
```

**Solution 3: Verify Package Structure**
```bash
cd backend/custom-nodes/slack
node test-slack-node.js
```

### "Module not found" Error

**Solution: Install Dependencies**
```bash
cd backend/custom-nodes/slack
npm install
```

### Credentials Not Working

**Solution: Check Token Format**
- Token must start with `xoxb-` (Bot User OAuth Token)
- Not `xoxp-` (User Token) or `xoxa-` (App Token)
- Get it from: https://api.slack.com/apps → Your App → OAuth & Permissions

### Hot Reload Not Working

**Solution: Development Mode Required**
- Hot reload only works when `NODE_ENV=development`
- In production, restart the server to load changes

## File Structure

```
backend/custom-nodes/slack/
├── credentials/
│   └── slack.credentials.js    # Slack API credentials
├── nodes/
│   ├── slack.node.js           # Main node implementation
│   └── icon.svg                # Slack icon
├── node_modules/               # Dependencies
├── index.js                    # Module exports
├── package.json                # Package configuration
├── README.md                   # Full documentation
├── QUICK_START.md              # Quick start guide
├── INSTALLATION.md             # This file
└── test-slack-node.js          # Test script
```

## Next Steps

1. ✅ Node is installed
2. 🔄 Restart backend (or hot reload)
3. 🔐 Set up Slack App and get Bot Token
4. 📝 Create workflow with Slack node
5. 🚀 Start automating!

See [QUICK_START.md](./QUICK_START.md) for setting up your Slack App.

See [README.md](./README.md) for complete usage documentation.

## Support

If you encounter issues:

1. Run the test script: `node test-slack-node.js`
2. Check backend logs for errors
3. Verify dependencies are installed: `npm list @slack/web-api`
4. Check the NodeLoader logs in backend console
5. Try a full backend restart

## Uninstalling

To remove the Slack node:

```bash
# Stop the backend
# Remove the directory
rm -rf backend/custom-nodes/slack

# Restart the backend
```

The node will be automatically unloaded.
