const { defineConfig } = require('@vue/cli-service');
const path = require('path');

module.exports = defineConfig({
  transpileDependencies: true,
  pages: {
    index: {
      entry: 'packages/front/src/main.js',
    },
  },
  configureWebpack: {
    resolve: {
      alias: {
        '@': path.resolve(__dirname, 'packages/front/src'),
        '@@': path.resolve(__dirname, 'packages'),
      },
    },
  },
  chainWebpack: (config) => {
    config.module.rule('md').test(/\.md$/).use('md-loader').end();
  },
  devServer: {
    open: true,
    host: 'localhost',
  },
  pluginOptions: {
    'style-resources-loader': {
      preProcessor: 'less',
      patterns: [path.resolve(__dirname, './packages/front/src/styles/common.less')],
    },
  },
});
