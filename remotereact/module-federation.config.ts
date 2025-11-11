import { ModuleFederationConfig } from '@nx/module-federation';

const config: ModuleFederationConfig = {
  name: 'remotereact',
  exposes: {
    './web-component': './src/web-component.tsx',
  },
  remotes: [],
  shared: (libraryName, defaultConfig) => {
    // React deve ser singleton para evitar múltiplas instâncias
    if (libraryName === 'react' || libraryName === 'react-dom') {
      return {
        ...defaultConfig,
        singleton: true,
        requiredVersion: defaultConfig.requiredVersion,
        eager: false,
      };
    }
    return defaultConfig;
  },
};

/**
 * Nx requires a default export of the config to allow correct resolution of the module federation graph.
 **/
export default config;
