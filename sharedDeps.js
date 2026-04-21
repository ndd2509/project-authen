/**
 * Shared dependencies for Module Federation.
 * @param {{ eager: boolean }} options
 * @returns Shared dependencies object.
 */
const getSharedDependencies = ({ eager = true }) => {
  const dependencies = require('./dependencies.json');

  const shared = Object.entries(dependencies)
    .filter(([, props]) => props.shared !== false)
    .map(([dep, { version }]) => [
      dep,
      {
        singleton: true,
        eager,
        requiredVersion: version,
        version: version, // Explicit version for MF runtime resolution
      },
    ]);

  const reactVersion = dependencies['react']?.version || '19.0.0';

  return {
    ...Object.fromEntries(shared),
    'react/jsx-runtime': {
      singleton: true,
      eager,
      requiredVersion: reactVersion,
      version: reactVersion,
    },
    'react/jsx-dev-runtime': {
      singleton: true,
      eager,
      requiredVersion: reactVersion,
      version: reactVersion,
    },
  };
};

module.exports = getSharedDependencies;
