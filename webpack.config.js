/* eslint-env node */
'use strict';

const path = require('path');
const TerserPlugin = require('terser-webpack-plugin');

const grpcWebTranspile = {
  // Qooxdoo's compiler still parses generated resources with an older
  // ECMAScript parser, so keep the official runtime at ES5 syntax.
  test: /\.js$/,
  include: path.resolve(__dirname, 'node_modules/grpc-web'),
  use: {
    loader: 'babel-loader',
    options: {
      babelrc: false,
      configFile: false,
      presets: [[require.resolve('@babel/preset-env'), {
        targets: {ie: '11'},
        bugfixes: true,
        modules: false
      }]]
    }
  }
};

const legacyOutputEnvironment = {
  arrowFunction: false,
  const: false,
  destructuring: false,
  forOf: false,
  module: false
};

const legacyOptimization = {
  minimize: true,
  minimizer: [new TerserPlugin({
    terserOptions: {
      ecma: 5,
      format: {
        comments: false
      }
    }
  })]
};

module.exports = [
  {
    target: 'web',
    entry: './node_modules/grpc-web/index.js',
    module: {
      rules: [grpcWebTranspile]
    },
    output: {
      library: 'grpc',
      library: {
        type: 'var',
        name: 'grpc'
      },
      environment: legacyOutputEnvironment,
      filename: 'grpc-web-client.js'
    },
    mode: 'production',
    plugins: [],
    stats: 'errors-only',
    optimization: legacyOptimization
  },
  {
    target: 'web',
    entry: './node_modules/google-protobuf/google-protobuf.js',
    output: {
      library: 'jspb',
      library: {
        type: 'var',
        name: 'jspb'
      },
      environment: legacyOutputEnvironment,
      filename: 'google-protobuf.js'
    },
    mode: 'production',
    stats: 'errors-only',
    optimization: legacyOptimization
  }
];
