# NodeDrop Nodes

Edit official packages in [registry](registry). NodeDrop bundles a checked copy into its API and worker image. The older `packages/` workspace remains available for historical source and local changes. Release jobs read only `registry/`.

## Develop and verify

1. Create a folder under `registry/` or update an existing integration. See [GitHub](registry/github) for an example with separate properties, operations and transport.
2. Keep the node type names stable. Declare the entry point, dependencies and `nodeDrop` file lists in `package.json`. Increment the version for every change to a shipped file.
3. Run `node scripts/verify-registry.mjs` here to check syntax and manifests. The application supplies the TypeScript `@nodedrop/node-sdk` workspace dependency. Use `parameter(this, "options", {})` for defaults. The second argument to `getNodeParameter` is a numeric index.
4. In the adjacent NodeDrop application run the checks below. Review the exported catalog and checksums before releasing both repositories.

```sh
bun install --frozen-lockfile
bun run build:shared
bun run nodes:sync
node scripts/sync-official-nodes.mjs --check
bun run test:nodes
```

## Distribution

Release workflows create a versioned source ZIP for each package. Native providers run as reviewed code bundled in the matching host image. The production allowlist is maintained in NodeDrop's `backend/src/services/nodes/OfficialCatalog.ts`. Uploaded workspace transforms use the isolated JSON format described in the application's `docs/create-custom-node/EXTERNAL_NODES.md`. The workspace UI does not accept executable ZIPs.
