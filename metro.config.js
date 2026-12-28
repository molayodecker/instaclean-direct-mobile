// Expo's setNodeEnv() does `NODE_ENV = NODE_ENV || mode`, so a shell that
// exports NODE_ENV=production is never corrected for Debug / dev server. Babel
// then treats dependencies (e.g. react-refresh) as production → dev RN setup
// breaks (e.g. MessageQueue / bridge init in Hermes).
const argv = process.argv;
const isProductionExpoCommand =
  argv.some((a) => typeof a === 'string' && a.startsWith('export')) ||
  process.env.EAS_BUILD === 'true';
if (
  !isProductionExpoCommand &&
  process.env.EXPO_METRO_ALLOW_PRODUCTION_NODE_ENV !== '1'
) {
  process.env.NODE_ENV = 'development';
  process.env.BABEL_ENV = 'development';
}

const { getDefaultConfig } = require('expo/metro-config');

/** @type {import('expo/metro-config').MetroConfig} */
module.exports = getDefaultConfig(__dirname);