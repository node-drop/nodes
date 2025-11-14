// Export the node definitions
module.exports = {
  nodes: {
    "slack": require("./nodes/slack.node.js"),
  },
  credentials: {
    "slack": require("./credentials/slack.credentials.js"),
  },
};
