// container/config-overrides.js
const { ModuleFederationPlugin } = require("webpack").container;

module.exports = function override(config, env) {
  config.plugins.push(
    new ModuleFederationPlugin({
      name: "container",
      remotes: {
        // This is where we define the remotes
        header: "header@http://localhost:3001/remoteEntry.js",
      },
      shared: {
        react: { singleton: true, requiredVersion: "19.1.1" },
        "react-dom": { singleton: true, requiredVersion: "19.1.1" },
      },
    })
  );
  config.output.publicPath = "auto";
  return config;
};
