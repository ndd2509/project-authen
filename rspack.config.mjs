import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as Repack from '@callstack/repack';
import { ReanimatedPlugin } from '@callstack/repack-plugin-reanimated';
import getSharedDependencies from './sharedDeps.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const STANDALONE = Boolean(process.env.STANDALONE);

export default env => {
  const { mode, platform = process.env.PLATFORM, entry = './index.js' } = env;
  const dirname = Repack.getDirname(import.meta.url);
  if (!platform) {
    throw new Error('Missing platform');
  }
  return {
    context: __dirname,
    entry: { main: entry },
    devServer: {
      host: '0.0.0.0',
      port: 9004,
      hot: true,
      liveReload: false,
      client: { overlay: false },
    },
    experiments: {
      incremental: mode === 'development',
    },
    resolve: {
      ...Repack.getResolveOptions(),
      alias: {
        '@src': path.resolve(dirname, 'src'),
        '@navigation': path.resolve(dirname, 'src/navigation'),
        '@screens': path.resolve(dirname, 'src/screens'),
        '@components': path.resolve(dirname, 'src/components'),
        '@providers': path.resolve(dirname, 'src/providers'),
      },
    },
    module: {
      rules: [
        ...Repack.getJsTransformRules(),
        ...Repack.getAssetTransformRules({ inline: true }),
      ],
    },
    plugins: [
      new Repack.RepackPlugin(),
      new ReanimatedPlugin(),
      new Repack.plugins.ModuleFederationPluginV2({
        name: 'auth',
        filename: 'auth.container.js.bundle',
        dts: false,
        exposes: {
          './AuthNavigator': './src/navigation/MainAuthNavigator',
          './AuthProvider': './src/providers/index',
        },
        shared: getSharedDependencies({ eager: STANDALONE }),
      }),
    ],
  };
};
