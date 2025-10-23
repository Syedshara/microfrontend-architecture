// header/config-overrides.js
const { ModuleFederationPlugin } = require("webpack").container;

module.exports = function override(config, env) {
  config.plugins.push(
    new ModuleFederationPlugin({
      name: "header", // The name of this micro frontend
      filename: "remoteEntry.js", // The file that will be loaded by the container
      exposes: {
        "./Header": "./src/Header", // Exposing the Header component
      },
      shared: {
        // Defining shared dependencies
        react: { singleton: true, requiredVersion: "19.1.1" },
        "react-dom": { singleton: true, requiredVersion: "19.1.1" },
      },
    })
  );
  // This is needed for the dev server to work correctly
  config.output.publicPath = "auto";
  return config;
};
