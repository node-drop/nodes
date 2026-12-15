# Package Template

> New packages live in [registry](registry). Follow the [current manifest](registry/github/package.json) and [verification guide](README.md). This template describes the legacy workspace.

Use this template when creating new packages in the monorepo.

## Standard Package Structure

```
packages/package-name/
├── nodes/                      # Node implementations
│   └── NodeName.node.js
├── credentials/                # Credential definitions (optional)
│   └── credentialName.credentials.js
├── tests/                      # Test files (optional)
│   └── NodeName.test.js
├── index.js                    # Package entry point
├── package.json                # Package configuration
└── README.md                   # Package documentation
```

## package.json Template

```json
{
  "name": "@node-drop/package-name",
  "version": "1.0.0",
  "description": "Brief description of the package",
  "main": "index.js",
  "author": "",
  "keywords": [
    "nodeDrop",
    "nd-node",
    "workflow",
    "automation"
  ],
  "scripts": {
    "test": "echo \"No tests specified\"",
    "lint": "eslint ."
  },
  "nodes": [
    "nodes/NodeName.node.js"
  ],
  "credentials": [],
  "dependencies": {},
  "engines": {
    "node": ">=18.0.0"
  }
}
```

## index.js Template

```javascript
// Export the node definitions
module.exports = {
  nodes: {
    "nodeName": require("./nodes/NodeName.node.js"),
  },
  credentials: {},
};
```

## README.md Template

```markdown
# Package Name

Brief description of what this package does.

## Installation

This package is part of the NodeDrop monorepo.

## Nodes

### Node Name

Description of the node.

#### Inputs

- **input1** (type): Description
- **input2** (type): Description

#### Outputs

- **output1** (type): Description

#### Configuration

- **config1**: Description
- **config2**: Description

## Usage Example

\`\`\`javascript
// Example usage
\`\`\`

## Dependencies

List any external dependencies.

## License

MIT
```
