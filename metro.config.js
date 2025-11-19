const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

const config = getDefaultConfig(__dirname);

// Performance optimizations
config.maxWorkers = process.env.NODE_ENV === 'production' ? 4 : 2;

// Enhanced transformer configuration
config.transformer = {
  ...config.transformer,
  minifierPath: 'metro-minify-terser',
  minifierConfig: {
    mangle: {
      keep_fnames: true,
    },
    output: {
      ascii_only: true,
      quote_keys: true,
      wrap_iife: true,
    },
    sourceMap: false,
    toplevel: false,
    compress: {
      drop_console: process.env.NODE_ENV === 'production',
      drop_debugger: true,
      pure_funcs: ['console.log', 'console.warn'],
    },
  },
};

// Resolver optimizations for faster bundling
config.resolver = {
  ...config.resolver,
  alias: {
    '@': path.resolve(__dirname, 'src'),
    '@assets': path.resolve(__dirname, 'assets'),
  },
  platforms: ['ios', 'android', 'native', 'web'],
};

// Server configuration for better tunnel performance
config.server = {
  ...config.server,
  enhanceMiddleware: (middleware, server) => {
    return (req, res, next) => {
      // Add performance headers
      res.setHeader('Cache-Control', 'public, max-age=31536000');
      res.setHeader('X-Content-Type-Options', 'nosniff');
      return middleware(req, res, next);
    };
  },
};

// Watcher configuration for better performance
config.watchFolders = [
  path.resolve(__dirname, 'node_modules'),
];

// Cache configuration for faster rebuilds (simplified)
config.cacheStores = [];

// Enable cache but use default stores
config.resetCache = false;

module.exports = config;
