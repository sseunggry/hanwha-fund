// .prettierrc.js
module.exports = {
  // 전역 Prettier 설정
  htmlWhitespaceSensitivity: 'css',
  tabWidth: 2,
  useTabs: false,

  plugins: ['prettier-plugin-ejs'],

  // overrides: [
  //   {
  //     files: 'src/pages/**/*.html',
  //     options: {
  //       parser: 'ejs',
  //     },
  //   },
  // ],
};