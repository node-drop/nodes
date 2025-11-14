/**
 * Test script for Slack node
 * 
 * This script helps you test the Slack node locally before using it in workflows.
 * 
 * Usage:
 * 1. Set your Slack token in the SLACK_TOKEN environment variable
 * 2. Run: node test-slack-node.js
 */

const path = require("path");

// Load the Slack node
const slackModule = require("./index.js");
const SlackNode = slackModule.nodes.slack;
const SlackCredentials = slackModule.credentials.slack;

console.log("✅ Slack node loaded successfully!");
console.log("\n📦 Node Information:");
console.log("  Type:", SlackNode.type);
console.log("  Display Name:", SlackNode.displayName);
console.log("  Version:", SlackNode.version);
console.log("  Description:", SlackNode.description);
console.log("  Group:", SlackNode.group);

console.log("\n🔐 Credentials:");
console.log("  Name:", SlackCredentials.name);
console.log("  Display Name:", SlackCredentials.displayName);
console.log("  Testable:", SlackCredentials.testable);

console.log("\n⚙️  Properties:");
console.log("  Total properties:", SlackNode.properties.length);

// Group properties by resource
const resourceOps = {};
SlackNode.properties.forEach(prop => {
  if (prop.name === "resource") {
    console.log("\n📋 Resources:");
    prop.options.forEach(opt => {
      console.log(`  - ${opt.name} (${opt.value}): ${opt.description}`);
      resourceOps[opt.value] = [];
    });
  }
  if (prop.name === "operation" && prop.displayOptions?.show?.resource) {
    const resource = prop.displayOptions.show.resource[0];
    resourceOps[resource] = prop.options.map(opt => ({
      name: opt.name,
      value: opt.value,
      description: opt.description
    }));
  }
});

console.log("\n🔧 Operations by Resource:");
Object.entries(resourceOps).forEach(([resource, operations]) => {
  if (operations.length > 0) {
    console.log(`\n  ${resource.toUpperCase()}:`);
    operations.forEach(op => {
      console.log(`    - ${op.name} (${op.value}): ${op.description}`);
    });
  }
});

// Test credentials if token is provided
const testToken = process.env.SLACK_TOKEN;
if (testToken) {
  console.log("\n🧪 Testing credentials...");
  
  SlackCredentials.test({ accessToken: testToken })
    .then(result => {
      if (result.success) {
        console.log("✅ Credentials test PASSED:", result.message);
      } else {
        console.log("❌ Credentials test FAILED:", result.message);
      }
    })
    .catch(error => {
      console.log("❌ Credentials test ERROR:", error.message);
    });
} else {
  console.log("\n💡 Tip: Set SLACK_TOKEN environment variable to test credentials");
  console.log("   Example: SLACK_TOKEN=xoxb-your-token node test-slack-node.js");
}

console.log("\n✨ Slack node is ready to use!");
console.log("\n📚 Next steps:");
console.log("  1. Restart your backend server to load the node");
console.log("  2. Or use the reload API: POST /api/custom-nodes/packages/slack/reload");
console.log("  3. Add Slack node to your workflow");
console.log("  4. Configure credentials with your Bot User OAuth Token");
console.log("  5. Start automating with Slack!");
