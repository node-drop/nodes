# NodeDrop Nodes

Official collection of workflow automation nodes for the NodeDrop platform.

[![GitHub](https://img.shields.io/github/license/node-drop/nodes)](LICENSE)
[![pnpm](https://img.shields.io/badge/maintained%20with-pnpm-cc00ff.svg)](https://pnpm.io/)

## Structure

```
node-drop-monorepo/
├── packages/
│   ├── api-response/
│   ├── delay/
│   ├── email/
│   ├── google-drive/
│   ├── http-response/
│   ├── jwt-auth/
│   ├── mongodb/
│   ├── mysql/
│   ├── postgresql/
│   ├── request-parser/
│   ├── slack/
│   ├── text-parser/
│   ├── transform/
│   └── validator/
├── package.json
└── README.md
```

## Getting Started

### Download Individual Nodes

You can download individual nodes as zip files from our [Releases page](https://github.com/node-drop/nodes/releases). Each release includes separate zip files for every node package.

### Development Installation

```bash
pnpm install
```

This will install dependencies for all packages in the monorepo using pnpm workspaces.

### Working with Packages

Each package follows a consistent structure:

```
package-name/
├── nodes/              # Node implementations
├── credentials/        # Credential definitions (if needed)
├── tests/             # Test files
├── index.js           # Package entry point
├── package.json       # Package configuration
└── README.md          # Package documentation
```

### Available Packages

- **@node-drop/api-response** - Smart REST API response handling
- **@node-drop/delay** - Execution delays for workflows
- **@node-drop/email** - SMTP/IMAP email operations
- **@node-drop/google-drive** - Google Drive integration
- **@node-drop/http-response** - HTTP response handling
- **@node-drop/jwt-auth** - JWT authentication
- **@node-drop/mongodb** - MongoDB operations
- **@node-drop/mysql** - MySQL database operations
- **@node-drop/postgresql** - PostgreSQL database operations
- **@node-drop/request-parser** - HTTP request parsing
- **@node-drop/slack** - Slack integration
- **@node-drop/text-parser** - Text parsing utilities
- **@node-drop/transform** - Data transformation
- **@node-drop/validator** - Data validation

## Development

### Running Tests

```bash
pnpm test
```

### Linting

```bash
pnpm lint
```

### Building

```bash
pnpm build
```

### Working with Individual Packages

```bash
# Install dependencies for a specific package
pnpm --filter @node-drop/package-name install

# Run scripts in a specific package
pnpm --filter @node-drop/package-name test

# Add a dependency to a specific package
pnpm --filter @node-drop/package-name add dependency-name
```

## Contributing

Each package should maintain:
- Clear documentation in its README.md
- Consistent code structure
- Proper error handling
- Unit tests where applicable

## License

MIT
