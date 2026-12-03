/* 前端 ESLint 基线（dev-time；只要求 0 error，warning 渐进治理） */
module.exports = {
  root: true,
  parser: 'vue-eslint-parser',
  parserOptions: {
    parser: '@typescript-eslint/parser',
    ecmaVersion: 2021,
    sourceType: 'module'
  },
  plugins: ['@typescript-eslint'],
  extends: [
    'eslint:recommended',
    'plugin:vue/vue3-essential',
    'plugin:@typescript-eslint/recommended',
    'prettier'
  ],
  env: { browser: true, es2021: true },
  globals: {
    uni: 'readonly',
    wx: 'readonly',
    getCurrentPages: 'readonly',
    getApp: 'readonly',
    plus: 'readonly',
    UniApp: 'readonly',
    UniNamespace: 'readonly'
  },
  ignorePatterns: ['dist/', 'unpackage/', 'node_modules/', '*.d.ts'],
  rules: {
    '@typescript-eslint/no-explicit-any': 'off',
    '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
    '@typescript-eslint/explicit-module-boundary-types': 'off',
    '@typescript-eslint/no-non-null-assertion': 'off',
    '@typescript-eslint/ban-ts-comment': 'off',
    'vue/multi-word-component-names': 'off',
    'vue/no-v-html': 'off',
    // uni-app 的 <view> 属组件，AppIcon 用 v-html 渲染内联 SVG 是既定用法
    'vue/no-v-text-v-html-on-component': 'off',
    'no-empty': ['warn', { allowEmptyCatch: true }]
  }
}
