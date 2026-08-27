// babel.config.js
const path = require('path')
module.exports = function (api) {
  api.cache(false)

  const envPath = path.resolve(__dirname, '../../', '.env')

  require('dotenv').config({
    path: envPath,
  })

  return {
    presets: [
      ['babel-preset-expo', { jsxImportSource: 'nativewind' }],
      'nativewind/babel',
    ],
    plugins: [
      'react-native-reanimated/plugin',
      [
        'inline-dotenv',
        {
          path: envPath,
        },
      ],
    ],
  }
}
