module.exports = {
    // 其它 Webpack 配置...
    module: {
      rules: [
        {
          test: /\.css$/,
          use: [
            'style-loader', // 把 CSS 插入到页面中
            {
              loader: 'css-loader',
              options: {
                importLoaders: 1, // 确保 `@import` 的文件也被处理
              },
            },
            'postcss-loader', // 使用 PostCSS 处理 CSS
          ],
        },
      ],
    },
  };
  