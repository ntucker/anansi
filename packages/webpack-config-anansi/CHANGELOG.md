# Change Log

## 22.0.7

### Patch Changes

- [#3260](https://github.com/ntucker/anansi/pull/3260) [`cdc2e71`](https://github.com/ntucker/anansi/commit/cdc2e717a1a38041f5a7b4637ecdd8a666f81d73) Thanks [@renovate](https://github.com/apps/renovate)! - Update `globals` to ^17.15.0
  Update `pacote` to ^22.0.2
  Update `string_decoder` to ^1.4.0

- [#3267](https://github.com/ntucker/anansi/pull/3267) [`df5d54c`](https://github.com/ntucker/anansi/commit/df5d54cb48e226e43968b61549f7f981f77f01df) Thanks [@renovate](https://github.com/apps/renovate)! - Update `@wyw-in-js/webpack-loader` to ^2.8.0
  Update `enhanced-resolve` to ^5.27.2
  Update `postcss` to ^8.5.34

## 22.0.6

### Patch Changes

- [#3255](https://github.com/ntucker/anansi/pull/3255) [`752ef3c`](https://github.com/ntucker/anansi/commit/752ef3c7aadb2001d5ffb1e61c66510e1884251d) Thanks [@renovate](https://github.com/apps/renovate)! - Update `postcss-loader` to ^8.2.2
  Update `sass-loader` to ^17.1.1

## 22.0.5

### Patch Changes

- [#3250](https://github.com/ntucker/anansi/pull/3250) [`d3ddec9`](https://github.com/ntucker/anansi/commit/d3ddec9fd71e95e2d1544dadb4d5225338ca512a) Thanks [@renovate](https://github.com/apps/renovate)! - Update `@wyw-in-js/webpack-loader` to ^2.7.2
  Update `enhanced-resolve` to ^5.27.0
  Update `postcss-preset-env` to ^11.6.3
  Update `postcss` to ^8.5.33
  Update `webpack-bundle-analyzer` to ^5.4.3

## 22.0.4

### Patch Changes

- [#3242](https://github.com/ntucker/anansi/pull/3242) [`d5aef19`](https://github.com/ntucker/anansi/commit/d5aef19b7cd415760469bf26fcb9bc8a0702f40b) Thanks [@renovate](https://github.com/apps/renovate)! - Update `@types/node` to ^26.6.6
  Update `commander` to ^15.1.0
  Update `globals` to ^17.14.0
  Update `semver` to ^7.8.6

- [#3243](https://github.com/ntucker/anansi/pull/3243) [`3de3e30`](https://github.com/ntucker/anansi/commit/3de3e3039c6670254535878f16620c61b3a8e9a1) Thanks [@renovate](https://github.com/apps/renovate)! - Update `is-wsl` to ^3.1.1

- [#3238](https://github.com/ntucker/anansi/pull/3238) [`9b69a1b`](https://github.com/ntucker/anansi/commit/9b69a1b117f8085023b910f293cbb816db731329) Thanks [@renovate](https://github.com/apps/renovate)! - Update `@wyw-in-js/webpack-loader` to ^2.7.1
  Update `enhanced-resolve` to ^5.26.1
  Update `webpack-bundle-analyzer` to ^5.4.2

## 22.0.3

### Patch Changes

- [#3230](https://github.com/ntucker/anansi/pull/3230) [`b8a96a1`](https://github.com/ntucker/anansi/commit/b8a96a18547e7d4a0efb333c5ba568efebc07385) Thanks [@renovate](https://github.com/apps/renovate)! - Update `postcss-preset-env` to ^11.6.2
  Update `postcss` to ^8.5.32
  Update `sass-loader` to ^17.1.0

## 22.0.2

### Patch Changes

- [#3210](https://github.com/ntucker/anansi/pull/3210) [`5404369`](https://github.com/ntucker/anansi/commit/540436938a093da4817660bff47f88217a98a3ab) Thanks [@renovate](https://github.com/apps/renovate)! - Update `webpack-dev-server` to ^6.1.0 and `postcss` to ^8.5.31

## 22.0.1

### Patch Changes

- [#3202](https://github.com/ntucker/anansi/pull/3202) [`e5eebb2`](https://github.com/ntucker/anansi/commit/e5eebb215990c2445b91e6adcb3af60f07768aeb) - Yarn PnP installs can load these presets. The ESLint plugin passes import resolvers by path, the Jest preset uses Jest's resolver and declares `core-js` and `jest-util`, and the webpack node target externalizes the package's own declared dependencies ([#3197](https://github.com/ntucker/anansi/issues/3197)).

- [#3202](https://github.com/ntucker/anansi/pull/3202) [`e5eebb2`](https://github.com/ntucker/anansi/commit/e5eebb215990c2445b91e6adcb3af60f07768aeb) - Update `@wyw-in-js/webpack-loader` to ^2.6.0 and `postcss` to ^8.5.30 ([#3201](https://github.com/ntucker/anansi/issues/3201)).

## [22.0.0](https://github.com/ntucker/anansi/compare/%40anansi%2Fwebpack-config%4021.1.19...%40anansi%2Fwebpack-config%4022.0.0) (2026-10-13)

### ⚠ 💥 BREAKING CHANGES

- @anansi/core requires Node >=22.15 and webpack >=5.101.
  Custom devServer.setupMiddlewares and proxy configs run on express 5 and
  http-proxy-middleware 4: bare `*` routes need a named wildcard
  (`/{*splat}`), and proxy `bypass` is removed (use pathFilter/router).
- @anansi/eslint-plugin requires eslint ^10.0.0
- Bump dependencies flagged by yarn npm audit ([#3131](https://github.com/ntucker/anansi/issues/3131))
- Remove the `minify` option and `babel-minify` peer; it
  did not work with Babel 8 (or as a preset at all). Minify with your bundler.
- Requires babel 8

### 🚀 Features

- **cli:** add `anansi guide` to teach agents how to use anansi ([#3132](https://github.com/ntucker/anansi/issues/3132)) ([cfaeb16](https://github.com/ntucker/anansi/commit/cfaeb160ddc285bd8190db8a37373e65c2fa69c0)), references [#3133](https://github.com/ntucker/anansi/issues/3133)

### 🐛 Bug Fix

- Close Babel 8 migration gaps in @anansi/babel-preset ([#3149](https://github.com/ntucker/anansi/issues/3149)) ([afbc0d2](https://github.com/ntucker/anansi/commit/afbc0d20b589141fafd5b1eb2a6c49067a62b3b1))
- webpack-config honors `svgoOptions: false` ([#3137](https://github.com/ntucker/anansi/issues/3137)) ([3b7f43c](https://github.com/ntucker/anansi/commit/3b7f43cc813ba7be6000792a0ede1ad3fc5615dc))
- webpack-config honors `svgrOptions: false` ([#3143](https://github.com/ntucker/anansi/issues/3143)) ([fce4ab6](https://github.com/ntucker/anansi/commit/fce4ab699a16ba54b5a28a51cdcbedba92f09c41))

### 📦 Package

- Bump dependencies flagged by yarn npm audit ([#3131](https://github.com/ntucker/anansi/issues/3131)) ([2cd238f](https://github.com/ntucker/anansi/commit/2cd238f83f88cbbc198967f42adbbe9bae220e49))
- Replace chalk with node:util styleText ([#3183](https://github.com/ntucker/anansi/issues/3183)) ([6a71fba](https://github.com/ntucker/anansi/commit/6a71fbaa7f5cf70b994b165129489c27fa91fdfb))
- Update `@types/node` to v26 ([#3186](https://github.com/ntucker/anansi/issues/3186)) ([fcce541](https://github.com/ntucker/anansi/commit/fcce541585ccdd0eca385e9d4808342db721f9d9))
- Update `postcss-preset-env` to v11 ([#3085](https://github.com/ntucker/anansi/issues/3085)) ([873fe48](https://github.com/ntucker/anansi/commit/873fe4805625079e41cfdcf1a8adb9817f46ef48))
- Update `sass-loader` to v17 ([#3086](https://github.com/ntucker/anansi/issues/3086)) ([ef585c6](https://github.com/ntucker/anansi/commit/ef585c68194e2e6f63c9d30f42936748934fb780))
- Update `svgo-loader` to v5 ([#3161](https://github.com/ntucker/anansi/issues/3161)) ([b873507](https://github.com/ntucker/anansi/commit/b8735079ed9119f66d61319949a99d02d7e7c842))
- Update all non-major dependencies ([#3152](https://github.com/ntucker/anansi/issues/3152)) ([8d1ab90](https://github.com/ntucker/anansi/commit/8d1ab906bbb7fa5095295dc03507fa8c28b51029))
- Update babel packages (major) ([#3084](https://github.com/ntucker/anansi/issues/3084)) ([2aa8a8f](https://github.com/ntucker/anansi/commit/2aa8a8f50dfcc071ac38d7ad5a1095056e4c5ecb))
- Update linaria packages (major) ([#3169](https://github.com/ntucker/anansi/issues/3169)) ([e57d0b2](https://github.com/ntucker/anansi/commit/e57d0b2cdcfd9fef1e0af73031747a623d7c42eb))
- Update validation packages ([#3090](https://github.com/ntucker/anansi/issues/3090)) ([2260f50](https://github.com/ntucker/anansi/commit/2260f50acf72b85c659488228fe7e6d56978b12a))
- Update webpack packages ([#3096](https://github.com/ntucker/anansi/issues/3096)) ([67a80c5](https://github.com/ntucker/anansi/commit/67a80c5b40aa9270eaeb34f21ea06f51da26fafe))
- Upgrade ESLint to v10 ([#3184](https://github.com/ntucker/anansi/issues/3184)) ([f323d73](https://github.com/ntucker/anansi/commit/f323d73f5cf46ab65cffa219909fd3b264377fb0)), references [SourceCode#getTokenOrCommentBefore](https://github.com/SourceCode/issues/getTokenOrCommentBefore)
- Upgrade webpack-dev-server to v6 ([#3138](https://github.com/ntucker/anansi/issues/3138)) ([1e37cd6](https://github.com/ntucker/anansi/commit/1e37cd6bb84e11c16eaf8cbb41b5a610f6180180))

### 📝 Documentation

- List svgoOptions among webpack-config options that accept false ([#3141](https://github.com/ntucker/anansi/issues/3141)) ([cb6d0e1](https://github.com/ntucker/anansi/commit/cb6d0e17facc0b13e7020cbf523fbd09f0912963))

## [21.1.19](/github.com/ntucker/anansi/compare/@anansi/webpack-config@21.1.18...@anansi/webpack-config@21.1.19) (2026-06-21)

### 📦 Package

- Update all non-major dependencies ([#3077](/github.com/ntucker/anansi/issues/3077)) ([2022d8e](/github.com/ntucker/anansi/commit/2022d8eb66c9cd001ae34a0534cc7ddf7af2b071))
- Update webpack packages ([#3069](/github.com/ntucker/anansi/issues/3069)) ([7a6fc9e](/github.com/ntucker/anansi/commit/7a6fc9e8c190c023717a098196fc4904951835da))

## [21.1.18](/github.com/ntucker/anansi/compare/@anansi/webpack-config@21.1.17...@anansi/webpack-config@21.1.18) (2026-05-03)

### 📦 Package

- Update `postcss` to ^8.5.10 ([#3042](/github.com/ntucker/anansi/issues/3042)) ([3a9da2e](/github.com/ntucker/anansi/commit/3a9da2eee5b1f384c76a8d576a762ba192e12eae))
- Update `postcss` to ^8.5.13 ([#3049](/github.com/ntucker/anansi/issues/3049)) ([039f63b](/github.com/ntucker/anansi/commit/039f63b2c5d1b41d2daf151663f9d9c592343ea5))
- Update `typescript` to v6 ([#3010](/github.com/ntucker/anansi/issues/3010)) ([4658545](/github.com/ntucker/anansi/commit/465854593db82fbbccbbad8158e35dcd202bfc1b))
- Update all non-major dependencies ([#3041](/github.com/ntucker/anansi/issues/3041)) ([d6ad394](/github.com/ntucker/anansi/commit/d6ad3948fb9bcb56017202897a839ddd42486e8c))
- Update webpack packages ([#3039](/github.com/ntucker/anansi/issues/3039)) ([2495cbd](/github.com/ntucker/anansi/commit/2495cbdb30114e61d2dc3e9fc364004c32a1c4a3))

## [21.1.17](/github.com/ntucker/anansi/compare/@anansi/webpack-config@21.1.16...@anansi/webpack-config@21.1.17) (2026-04-10)

### 📦 Package

- Update `webpack-cli` to v7 ([#3008](/github.com/ntucker/anansi/issues/3008)) ([f1a8240](/github.com/ntucker/anansi/commit/f1a8240435172b3b6d679b94db08f382990c6c5e))
- Update webpack packages ([#3016](/github.com/ntucker/anansi/issues/3016)) ([d353faa](/github.com/ntucker/anansi/commit/d353faac656301d9c3f290ab6dccce0e467c2b0e))
- Update webpack packages ([#3031](/github.com/ntucker/anansi/issues/3031)) ([aed4bc5](/github.com/ntucker/anansi/commit/aed4bc523a1a10fd42123667264f09c8259430d2))

## [21.1.16](/github.com/ntucker/anansi/compare/@anansi/webpack-config@21.1.15...@anansi/webpack-config@21.1.16) (2026-03-20)

### 📦 Package

- Update all non-major dependencies ([#2999](/github.com/ntucker/anansi/issues/2999)) ([35bed6e](/github.com/ntucker/anansi/commit/35bed6ebc3783edd32db12ae90009eba98f705a4))

## [21.1.15](/github.com/ntucker/anansi/compare/@anansi/webpack-config@21.1.14...@anansi/webpack-config@21.1.15) (2026-03-11)

### 📦 Package

- Update all non-major dependencies ([#2992](/github.com/ntucker/anansi/issues/2992)) ([30b2345](/github.com/ntucker/anansi/commit/30b2345ebe382d1df4d9de4cc2d0dde82dcf4374))
- Update webpack packages ([#2991](/github.com/ntucker/anansi/issues/2991)) ([a625fb9](/github.com/ntucker/anansi/commit/a625fb9764ee854ad050c55ebcf4e4cd45a517aa))
- Update webpack packages ([#2996](/github.com/ntucker/anansi/issues/2996)) ([0de32ef](/github.com/ntucker/anansi/commit/0de32eff8130c1c5928ddaccf480083aee95dff9))

## [21.1.14](/github.com/ntucker/anansi/compare/@anansi/webpack-config@21.1.13...@anansi/webpack-config@21.1.14) (2026-03-02)

### 📦 Package

- Update all non-major dependencies ([#2984](/github.com/ntucker/anansi/issues/2984)) ([04c3863](/github.com/ntucker/anansi/commit/04c38636e3fed438a2f68e871e14720b2d42696f))
- Update webpack packages ([#2983](/github.com/ntucker/anansi/issues/2983)) ([6b515d5](/github.com/ntucker/anansi/commit/6b515d5f3ef1319485afb0494da62e2f50e6293f))

## [21.1.13](/github.com/ntucker/anansi/compare/@anansi/webpack-config@21.1.12...@anansi/webpack-config@21.1.13) (2026-02-13)

### 📦 Package

- Update `@wyw-in-js/webpack-loader` to ^1.0.6 ([#2956](/github.com/ntucker/anansi/issues/2956)) ([0df6f59](/github.com/ntucker/anansi/commit/0df6f599af0f3b1f12b028c3c474a6d24a7b4e06))
- Update all non-major dependencies ([#2959](/github.com/ntucker/anansi/issues/2959)) ([3c30092](/github.com/ntucker/anansi/commit/3c3009250189ee4f6ff6536fe388016b30076f3c))
- Update all non-major dependencies ([#2972](/github.com/ntucker/anansi/issues/2972)) ([e5d8b15](/github.com/ntucker/anansi/commit/e5d8b15ab5f4504487b59c3c87bd3302ae3c9869))
- Update webpack packages ([#2968](/github.com/ntucker/anansi/issues/2968)) ([9eea8f7](/github.com/ntucker/anansi/commit/9eea8f7fa92b5d9453152b55b1f25271db7172f5))

## [21.1.12](/github.com/ntucker/anansi/compare/@anansi/webpack-config@21.1.11...@anansi/webpack-config@21.1.12) (2026-01-23)

### 📦 Package

- Update webpack packages ([#2949](/github.com/ntucker/anansi/issues/2949)) ([ba869c4](/github.com/ntucker/anansi/commit/ba869c4a9957929cc5281ec002b6dc2639cc3d91))

## [21.1.11](/github.com/ntucker/anansi/compare/@anansi/webpack-config@21.1.10...@anansi/webpack-config@21.1.11) (2026-01-17)

### 💅 Enhancement

- Include all ENV configs in cache busting ([27bdaaf](/github.com/ntucker/anansi/commit/27bdaafbfae9659eb4fbc85599e0667fc98ae0f6))

### 📦 Package

- Update all non-major dependencies ([#2941](/github.com/ntucker/anansi/issues/2941)) ([32fda56](/github.com/ntucker/anansi/commit/32fda56ef1c0dbe0e62c8367f17f301a685117cd))
- Update webpack packages ([#2940](/github.com/ntucker/anansi/issues/2940)) ([a102c17](/github.com/ntucker/anansi/commit/a102c17d696157e4045169828b6289c03a696e47))

## [21.1.10](/github.com/ntucker/anansi/compare/@anansi/webpack-config@21.1.9...@anansi/webpack-config@21.1.10) (2026-01-13)

### 📦 Package

- Update webpack packages ([#2931](/github.com/ntucker/anansi/issues/2931)) ([f84ce9d](/github.com/ntucker/anansi/commit/f84ce9df478129e73484dca04e37dab557837bc3))
- Update webpack packages ([#2934](/github.com/ntucker/anansi/issues/2934)) ([2bad27a](/github.com/ntucker/anansi/commit/2bad27a4ab4831bf720a2abd48dff03be23c0fad))

## [21.1.9](/github.com/ntucker/anansi/compare/@anansi/webpack-config@21.1.8...@anansi/webpack-config@21.1.9) (2026-01-10)

### 📦 Package

- Update `@wyw-in-js/webpack-loader` to v1 ([#2927](/github.com/ntucker/anansi/issues/2927)) ([f92fb14](/github.com/ntucker/anansi/commit/f92fb1437f7c54391379df7a1a7aa669b4963b00))
- Update webpack packages ([#2928](/github.com/ntucker/anansi/issues/2928)) ([1b969e7](/github.com/ntucker/anansi/commit/1b969e73cc491b64290268f5f670abbad8304a68))

## [21.1.8](/github.com/ntucker/anansi/compare/@anansi/webpack-config@21.1.7...@anansi/webpack-config@21.1.8) (2026-01-02)

### 📝 Documentation

- Make docs and types consistent with runtime code ([09eba2f](/github.com/ntucker/anansi/commit/09eba2fb8b114090ef52c080e834cce30e110ab5))

## [21.1.7](/github.com/ntucker/anansi/compare/@anansi/webpack-config@21.1.6...@anansi/webpack-config@21.1.7) (2025-12-31)

### 📦 Package

- Update `postcss-preset-env` to ^10.6.0 ([#2922](/github.com/ntucker/anansi/issues/2922)) ([6e4f4ca](/github.com/ntucker/anansi/commit/6e4f4ca729997ca9ec784dad011bd6576d406aca))

## [21.1.6](/github.com/ntucker/anansi/compare/@anansi/webpack-config@21.1.5...@anansi/webpack-config@21.1.6) (2025-12-21)

### 📦 Package

- Update all non-major dependencies ([#2913](/github.com/ntucker/anansi/issues/2913)) ([4b45293](/github.com/ntucker/anansi/commit/4b45293087c85e14e3e97db352c737b9dd4951af))
- Update webpack packages ([#2918](/github.com/ntucker/anansi/issues/2918)) ([c274bc5](/github.com/ntucker/anansi/commit/c274bc5bd0c7ad856f2fa00a6677c3055d01cd25))

## [21.1.5](/github.com/ntucker/anansi/compare/@anansi/webpack-config@21.1.4...@anansi/webpack-config@21.1.5) (2025-12-12)

### 📦 Package

- Update webpack packages ([#2902](/github.com/ntucker/anansi/issues/2902)) ([5e324f5](/github.com/ntucker/anansi/commit/5e324f5e1a9a350bec85955053f2c4469c5e0a27))

## [21.1.4](/github.com/ntucker/anansi/compare/@anansi/webpack-config@21.1.3...@anansi/webpack-config@21.1.4) (2025-12-07)

### 📦 Package

- Update webpack packages ([#2899](/github.com/ntucker/anansi/issues/2899)) ([57ae468](/github.com/ntucker/anansi/commit/57ae468f1dcb7ace0a7e7668c24aa574a725d01f))
- Yarn warnings about transitive deps ([6dc69af](/github.com/ntucker/anansi/commit/6dc69af79814340e7a286787238e16bcae274d12))

## [21.1.3](/github.com/ntucker/anansi/compare/@anansi/webpack-config@21.1.2...@anansi/webpack-config@21.1.3) (2025-11-29)

### 📦 Package

- Update `@pmmmwh/react-refresh-webpack-plugin` to ^0.6.2 ([#2880](/github.com/ntucker/anansi/issues/2880)) ([89a2267](/github.com/ntucker/anansi/commit/89a2267592f2608e64d7af83548f6eebfbac9b6e))
- Update validation packages ([#2884](/github.com/ntucker/anansi/issues/2884)) ([aa67942](/github.com/ntucker/anansi/commit/aa6794216a798016ad725412b7f82906886ac4c3))

## [21.1.2](/github.com/ntucker/anansi/compare/@anansi/webpack-config@21.1.1...@anansi/webpack-config@21.1.2) (2025-11-20)

### 📦 Package

- Update `webpack-bundle-analyzer` to v5 ([#2872](/github.com/ntucker/anansi/issues/2872)) ([6b7815c](/github.com/ntucker/anansi/commit/6b7815c08607fb8e8fc348720c4bbf098d8e93b1))
- Update all non-major dependencies ([#2874](/github.com/ntucker/anansi/issues/2874)) ([cb6a822](/github.com/ntucker/anansi/commit/cb6a8226a69cc70317e03e91b757238da54f850b))

## [21.1.1](/github.com/ntucker/anansi/compare/@anansi/webpack-config@21.1.0...@anansi/webpack-config@21.1.1) (2025-11-15)

### 📦 Package

- Update `svgo` to v4 ([#2860](/github.com/ntucker/anansi/issues/2860)) ([0112d1c](/github.com/ntucker/anansi/commit/0112d1c561110005fcf5ee340269dee8fc2e39b8))
- Update all non-major dependencies ([#2866](/github.com/ntucker/anansi/issues/2866)) ([930d19a](/github.com/ntucker/anansi/commit/930d19aa7ff8768fb2ba9f220543374435c25fbf))

## [21.1.0](/github.com/ntucker/anansi/compare/@anansi/webpack-config@21.0.12...@anansi/webpack-config@21.1.0) (2025-11-09)

### 🚀 Features

- Storybook 9 compatibility ([#2851](/github.com/ntucker/anansi/issues/2851)) ([a1daa39](/github.com/ntucker/anansi/commit/a1daa394e453eec8b07695d4eac88c648c169596))
- Support storybook 10 ([#2853](/github.com/ntucker/anansi/issues/2853)) ([a3179e9](/github.com/ntucker/anansi/commit/a3179e90c46afa459779634cae5d4a65fb399540))

### 🐛 Bug Fix

- Modern sass compatibility ([72fd5f6](/github.com/ntucker/anansi/commit/72fd5f6ea98e928c403fa07a3ea38ebd44353568))

### 📦 Package

- Update all non-major dependencies ([#2858](/github.com/ntucker/anansi/issues/2858)) ([ea62701](/github.com/ntucker/anansi/commit/ea6270186daa1634ef55e2cbd158879bcfc6bbdd))
- Update webpack packages ([#2828](/github.com/ntucker/anansi/issues/2828)) ([fdbc282](/github.com/ntucker/anansi/commit/fdbc282e43b40afa2c85a650571e9ace4e99ba65))
- Upgrade @pmmmwh/react-refresh-webpack-plugin@^0.6.1 ([#2854](/github.com/ntucker/anansi/issues/2854)) ([68c5b66](/github.com/ntucker/anansi/commit/68c5b660f48bcc0e89357e58919aab9890094148))

## [21.0.12](/github.com/ntucker/anansi/compare/@anansi/webpack-config@21.0.11...@anansi/webpack-config@21.0.12) (2025-10-14)

### 📦 Package

- Update all non-major dependencies ([#2844](/github.com/ntucker/anansi/issues/2844)) ([389f248](/github.com/ntucker/anansi/commit/389f24899771ecd1b486c2fb8fc6452fe7e50777))

## [21.0.11](/github.com/ntucker/anansi/compare/@anansi/webpack-config@21.0.10...@anansi/webpack-config@21.0.11) (2025-09-06)

### 📦 Package

- Update all non-major dependencies ([#2818](/github.com/ntucker/anansi/issues/2818)) ([87a61ad](/github.com/ntucker/anansi/commit/87a61ad457c044a3a4c9b10a3cd123f8bab891ef))
- Update webpack packages ([#2784](/github.com/ntucker/anansi/issues/2784)) ([5c69dd9](/github.com/ntucker/anansi/commit/5c69dd9a0a3ef4862d3e1d1400b0f718ea528002))

## [21.0.10](/github.com/ntucker/anansi/compare/@anansi/webpack-config@21.0.9...@anansi/webpack-config@21.0.10) (2025-07-15)

### 🐛 Bug Fix

- Fix profiling build react version support ([9b8b62b](/github.com/ntucker/anansi/commit/9b8b62b1ae1053105b3912c29962cc635209ddc4))

## [21.0.9](/github.com/ntucker/anansi/compare/@anansi/webpack-config@21.0.8...@anansi/webpack-config@21.0.9) (2025-07-13)

### 💅 Enhancement

- Support React 19 prod profiling build ([e3b6155](/github.com/ntucker/anansi/commit/e3b6155314326ca16bbe0d1375117db511783bfc))

## [21.0.8](/github.com/ntucker/anansi/compare/@anansi/webpack-config@21.0.7...@anansi/webpack-config@21.0.8) (2025-06-26)

### 📦 Package

- Update `@types/node` to v24 ([#2773](/github.com/ntucker/anansi/issues/2773)) ([a3b5913](/github.com/ntucker/anansi/commit/a3b5913f9aca95f41fbe31e9b2cfb41e2f4244aa))
- Update all non-major dependencies ([#2781](/github.com/ntucker/anansi/issues/2781)) ([e492840](/github.com/ntucker/anansi/commit/e49284052f7b3dc2c0ed6d03031be70e19b9a977))
- Update webpack packages ([#2754](/github.com/ntucker/anansi/issues/2754)) ([c0316b5](/github.com/ntucker/anansi/commit/c0316b549f31a4da8e9371f01ee37322145edc8c))

## [21.0.7](/github.com/ntucker/anansi/compare/@anansi/webpack-config@21.0.6...@anansi/webpack-config@21.0.7) (2025-05-27)

### 📦 Package

- Update all non-major dependencies ([#2757](/github.com/ntucker/anansi/issues/2757)) ([99f3dd9](/github.com/ntucker/anansi/commit/99f3dd9b39b87052e28fef5fb6f3f1be21368365))

## <small>21.0.6 (2025-05-15)</small>

- fix: React-refresh webpack plugin ([51558e1](https://github.com/ntucker/anansi/commit/51558e1))

### [21.0.5](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@21.0.4...@anansi/webpack-config@21.0.5) (2025-05-14)

### 📦 Package

- Update all non-major dependencies ([#2745](https://github.com/ntucker/anansi/issues/2745)) ([f8d770c](https://github.com/ntucker/anansi/commit/f8d770c91bfdd16e4769b728bcea70c7a25165dc))

### [21.0.4](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@21.0.3...@anansi/webpack-config@21.0.4) (2025-05-01)

### 📦 Package

- Update webpack packages ([#2738](https://github.com/ntucker/anansi/issues/2738)) ([152b5fe](https://github.com/ntucker/anansi/commit/152b5fe772f52aba3d66d999de5465ba7c1292dd))

### [21.0.3](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@21.0.2...@anansi/webpack-config@21.0.3) (2025-04-23)

### 📦 Package

- Update webpack packages ([#2733](https://github.com/ntucker/anansi/issues/2733)) ([9743313](https://github.com/ntucker/anansi/commit/9743313fa2d2f6f824f26019e23004d42dcbe1dc))

### [21.0.2](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@21.0.1...@anansi/webpack-config@21.0.2) (2025-04-05)

### 📦 Package

- Update `@pmmmwh/react-refresh-webpack-plugin` to ^0.5.16 ([#2720](https://github.com/ntucker/anansi/issues/2720)) ([e2d1ad8](https://github.com/ntucker/anansi/commit/e2d1ad88408c73842f4b2a61e3f0bb06f96bab71))

### [21.0.1](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@21.0.0...@anansi/webpack-config@21.0.1) (2025-03-17)

### 📦 Package

- Update webpack packages ([#2695](https://github.com/ntucker/anansi/issues/2695)) ([f0929b7](https://github.com/ntucker/anansi/commit/f0929b7854c7204472f6569ce4b0b4bccf27e691))

## [21.0.0](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@20.0.23...@anansi/webpack-config@21.0.0) (2025-03-12)

### ⚠ 💥 BREAKING CHANGES

- webpack >= 5.61.0

### 📦 Package

- Update `babel-loader` to v10 ([#2677](https://github.com/ntucker/anansi/issues/2677)) ([3a20264](https://github.com/ntucker/anansi/commit/3a2026497c6ec8e71a3046c4d3c6a4616ef150be))
- Update all non-major dependencies ([#2691](https://github.com/ntucker/anansi/issues/2691)) ([33e5276](https://github.com/ntucker/anansi/commit/33e52766936f71739cd9d037d362b971c4764160))
- Update webpack packages ([#2687](https://github.com/ntucker/anansi/issues/2687)) ([e10c1cf](https://github.com/ntucker/anansi/commit/e10c1cf66916778008e513ce88dd8a1f59f047f7))

### [20.0.23](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@20.0.22...@anansi/webpack-config@20.0.23) (2025-02-27)

### 📦 Package

- Update `terser-webpack-plugin` to ^5.3.12 ([#2675](https://github.com/ntucker/anansi/issues/2675)) ([0a93268](https://github.com/ntucker/anansi/commit/0a93268221c4b3889dbcbb1294d07bf24878c738))

### [20.0.22](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@20.0.21...@anansi/webpack-config@20.0.22) (2025-02-24)

### 📦 Package

- Update `postcss-preset-env` to ^10.1.5 ([#2667](https://github.com/ntucker/anansi/issues/2667)) ([bb12ff9](https://github.com/ntucker/anansi/commit/bb12ff987d4b07807b0136709ad754835643345f))

### [20.0.21](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@20.0.20...@anansi/webpack-config@20.0.21) (2025-02-23)

### 📦 Package

- Update `postcss` to ^8.5.3 ([#2666](https://github.com/ntucker/anansi/issues/2666)) ([07b192b](https://github.com/ntucker/anansi/commit/07b192b7d563701758a77979905756a3fbaa2d41))

### [20.0.20](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@20.0.19...@anansi/webpack-config@20.0.20) (2025-02-16)

### 📦 Package

- Update `sass-loader` to ^16.0.5 ([#2660](https://github.com/ntucker/anansi/issues/2660)) ([12baa21](https://github.com/ntucker/anansi/commit/12baa21d7efcf3614e8865148a31adac3ae93ac8))

### [20.0.19](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@20.0.18...@anansi/webpack-config@20.0.19) (2025-02-14)

### 📦 Package

- Update webpack packages ([#2656](https://github.com/ntucker/anansi/issues/2656)) ([71d6294](https://github.com/ntucker/anansi/commit/71d629495ac6d46d5f240e45af510bc1dfcc2681))

### [20.0.18](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@20.0.17...@anansi/webpack-config@20.0.18) (2025-02-09)

### 📦 Package

- Update all non-major dependencies ([#2644](https://github.com/ntucker/anansi/issues/2644)) ([ccf8dce](https://github.com/ntucker/anansi/commit/ccf8dce61cdac452a4b2124dabd95577a1bdab14))
- Update all non-major dependencies ([#2650](https://github.com/ntucker/anansi/issues/2650)) ([ccda187](https://github.com/ntucker/anansi/commit/ccda187cc731e718450e70b999e344c50d2a4696))

### [20.0.17](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@20.0.16...@anansi/webpack-config@20.0.17) (2025-01-25)

### 💅 Enhancement

- Use set babel caller.library when building libraries ([767d356](https://github.com/ntucker/anansi/commit/767d356e270207d30e563435042ac3a4abbd1445))

### 📦 Package

- Update `postcss` to ^8.5.0 ([#2629](https://github.com/ntucker/anansi/issues/2629)) ([c7c227f](https://github.com/ntucker/anansi/commit/c7c227fc18d157696b7a8df867fb783fe6c89615))
- Update all non-major dependencies ([#2623](https://github.com/ntucker/anansi/issues/2623)) ([9aab475](https://github.com/ntucker/anansi/commit/9aab4756e4a3f5b3737b147b6ea0d99c12bd2614))
- Update webpack packages ([#2632](https://github.com/ntucker/anansi/issues/2632)) ([62f2e7a](https://github.com/ntucker/anansi/commit/62f2e7a646ee1bd816b363704209bc0c5e09772f))

### [20.0.16](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@20.0.15...@anansi/webpack-config@20.0.16) (2024-12-29)

### 💅 Enhancement

- Build to min node version supported ([85e1e24](https://github.com/ntucker/anansi/commit/85e1e24cedabfa2e297ad5f6f58acd7b147f6b53))

### 📦 Package

- Update `postcss-preset-env` to ^10.1.3 ([#2618](https://github.com/ntucker/anansi/issues/2618)) ([d17ef88](https://github.com/ntucker/anansi/commit/d17ef8861515d1d894011e96a3b8779ae7c7dc1f))

### [20.0.15](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@20.0.14...@anansi/webpack-config@20.0.15) (2024-12-20)

### 📦 Package

- Update `webpack-cli` to v6 ([#2613](https://github.com/ntucker/anansi/issues/2613)) ([a088abe](https://github.com/ntucker/anansi/commit/a088abe490c6dbce14651e5ee999c242887cf514))
- Update all non-major dependencies ([#2614](https://github.com/ntucker/anansi/issues/2614)) ([22fe059](https://github.com/ntucker/anansi/commit/22fe059354dd141827cee6d28c82b576daa79681))

### [20.0.14](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@20.0.13...@anansi/webpack-config@20.0.14) (2024-12-17)

### 📦 Package

- Update webpack packages ([#2610](https://github.com/ntucker/anansi/issues/2610)) ([34c7494](https://github.com/ntucker/anansi/commit/34c749429748782e5c3dcc84c5efc8b565c530e7))

### [20.0.13](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@20.0.12...@anansi/webpack-config@20.0.13) (2024-12-08)

### 🐛 Bug Fix

- Compatibility with newer sass ([57599c3](https://github.com/ntucker/anansi/commit/57599c3d8d9e21e7e7f7ae7e03eb7ef082953a03))
- Server builds should embed library includes ([8d444a8](https://github.com/ntucker/anansi/commit/8d444a8be8cbfd683f8ffb76d14a65f209de3f5d))

### [20.0.12](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@20.0.11...@anansi/webpack-config@20.0.12) (2024-12-06)

### 📦 Package

- Update webpack packages ([#2599](https://github.com/ntucker/anansi/issues/2599)) ([eb24b29](https://github.com/ntucker/anansi/commit/eb24b299311b05b7a581ad849dc26ca47a3895cd))

### [20.0.11](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@20.0.10...@anansi/webpack-config@20.0.11) (2024-11-24)

### 📦 Package

- Support any react types version ([889ccb9](https://github.com/ntucker/anansi/commit/889ccb987d3b6e03d38f9ec5a7541c8219dba0e5))
- Update all non-major dependencies ([#2580](https://github.com/ntucker/anansi/issues/2580)) ([3011a9b](https://github.com/ntucker/anansi/commit/3011a9b681d44b77f6b5caa9ad361ff443d3daee))
- Update webpack packages ([#2575](https://github.com/ntucker/anansi/issues/2575)) ([34ba039](https://github.com/ntucker/anansi/commit/34ba039b4313b9d5b5f0b58f0450ea38532f31b1))
- Update webpack packages ([#2576](https://github.com/ntucker/anansi/issues/2576)) ([adba526](https://github.com/ntucker/anansi/commit/adba526bf714a2f53f623dae7c7fa502ec974db2))
- Update webpack packages ([#2582](https://github.com/ntucker/anansi/issues/2582)) ([9a451e8](https://github.com/ntucker/anansi/commit/9a451e8b80be9d98f5da5a433a5c0072821cc579))

### [20.0.10](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@20.0.9...@anansi/webpack-config@20.0.10) (2024-11-09)

### 📦 Package

- Update webpack packages ([#2571](https://github.com/ntucker/anansi/issues/2571)) ([ed36dbc](https://github.com/ntucker/anansi/commit/ed36dbc7953d476d3f9214b74892bce2bc09e5c5))

### [20.0.9](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@20.0.8...@anansi/webpack-config@20.0.9) (2024-10-26)

### 📦 Package

- Update all non-major dependencies ([#2567](https://github.com/ntucker/anansi/issues/2567)) ([f3319a0](https://github.com/ntucker/anansi/commit/f3319a0b5d1d2496bbf4f512a959f237c16b2b25))
- Update webpack packages ([#2565](https://github.com/ntucker/anansi/issues/2565)) ([467fc70](https://github.com/ntucker/anansi/commit/467fc70ca1ab9685bdcbaf86da892598cebffd49))

### [20.0.8](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@20.0.7...@anansi/webpack-config@20.0.8) (2024-10-22)

### 📦 Package

- Update all non-major dependencies ([#2562](https://github.com/ntucker/anansi/issues/2562)) ([59b19b9](https://github.com/ntucker/anansi/commit/59b19b98e03fb21a1d2a00acb19c69d3fbc728f1))

### [20.0.7](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@20.0.6...@anansi/webpack-config@20.0.7) (2024-10-18)

### 📦 Package

- Update all non-major dependencies ([#2551](https://github.com/ntucker/anansi/issues/2551)) ([b85e34c](https://github.com/ntucker/anansi/commit/b85e34cb2750e44a7a95a4665e7a66f643a18b1e))

### [20.0.6](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@20.0.5...@anansi/webpack-config@20.0.6) (2024-10-11)

### 📦 Package

- Update `postcss-preset-env` to ^10.0.7 ([#2548](https://github.com/ntucker/anansi/issues/2548)) ([74227b0](https://github.com/ntucker/anansi/commit/74227b0609e0d1f4fd148cfe0f4f9d82fa28d1b6))

### [20.0.5](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@20.0.4...@anansi/webpack-config@20.0.5) (2024-10-09)

### 📦 Package

- Update `postcss-preset-env` to ^10.0.6 ([#2546](https://github.com/ntucker/anansi/issues/2546)) ([4df9bab](https://github.com/ntucker/anansi/commit/4df9bab6f95e5486e72e354640c6ecbf3021e974))

### [20.0.4](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@20.0.3...@anansi/webpack-config@20.0.4) (2024-09-25)

### 📦 Package

- Update all non-major dependencies ([#2524](https://github.com/ntucker/anansi/issues/2524)) ([d2d2ce9](https://github.com/ntucker/anansi/commit/d2d2ce9d92d97c9cd41465051d6fbb59824f436d))
- Update webpack packages ([#2528](https://github.com/ntucker/anansi/issues/2528)) ([5a665c2](https://github.com/ntucker/anansi/commit/5a665c2819a379359ca58c5461cc32587e6b72e1))

### [20.0.3](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@20.0.2...@anansi/webpack-config@20.0.3) (2024-09-13)

### 📦 Package

- Update `postcss-preset-env` to ^10.0.3 ([#2523](https://github.com/ntucker/anansi/issues/2523)) ([89088ae](https://github.com/ntucker/anansi/commit/89088aebafa0f2f875051ce00499e7359eaaf5fb))

### [20.0.2](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@20.0.1...@anansi/webpack-config@20.0.2) (2024-09-06)

### 💅 Enhancement

- Robustness when loading webpack config for jest ([3cbb080](https://github.com/ntucker/anansi/commit/3cbb080b274689b800f8985d4a24eafe41b9bb8a))

### 📦 Package

- Update webpack packages ([#2506](https://github.com/ntucker/anansi/issues/2506)) ([739238b](https://github.com/ntucker/anansi/commit/739238bf66667c773e9fdd6d429eebeecd1c8ca5))

### [20.0.1](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@20.0.0...@anansi/webpack-config@20.0.1) (2024-08-24)

### 📦 Package

- Update webpack packages ([#2494](https://github.com/ntucker/anansi/issues/2494)) ([c9b05a7](https://github.com/ntucker/anansi/commit/c9b05a727f12ce1bb7f0a66795a3150f3f3ca768))

## [20.0.0](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@19.1.0...@anansi/webpack-config@20.0.0) (2024-08-05)

### ⚠ 💥 BREAKING CHANGES

- node-sass is no longer supported. use sass or
  sass-embedded

### 🚀 Features

- Drop support for node-sass pkg for sass ([efd5cf6](https://github.com/ntucker/anansi/commit/efd5cf6e0cf6cd3219dbaafde30b6618c83c4535))

### 💅 Enhancement

- Dev server automatically works with codesandbox ([029c83c](https://github.com/ntucker/anansi/commit/029c83cfeee128a742f0c2304893002e807eecc5))

### 📦 Package

- Update `postcss-preset-env` to v10 ([#2483](https://github.com/ntucker/anansi/issues/2483)) ([b4a86ff](https://github.com/ntucker/anansi/commit/b4a86ff233613d6d5269748c617d273dae9d3fe4))
- Update all non-major dependencies ([#2481](https://github.com/ntucker/anansi/issues/2481)) ([cebdfd5](https://github.com/ntucker/anansi/commit/cebdfd5777e218435707d4422ae3ea26735bd4a1))
- Update all non-major dependencies ([#2485](https://github.com/ntucker/anansi/issues/2485)) ([6e4d443](https://github.com/ntucker/anansi/commit/6e4d443ec0aad82cbd0118d2040ed489ac829f39))

## [19.1.0](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@19.0.11...@anansi/webpack-config@19.1.0) (2024-07-28)

### 🚀 Features

- Support sass-embedded ([8752212](https://github.com/ntucker/anansi/commit/8752212340dd639c6186ffd59d5c2ca048026054))

### 💅 Enhancement

- Ensure we use legacy sass options to keep compatibility ([488f092](https://github.com/ntucker/anansi/commit/488f0928c1962e1eb2ec2a9b26ae26940351c753))

### 🐛 Bug Fix

- Import css-modules as named ([acb279c](https://github.com/ntucker/anansi/commit/acb279cd976f147e914044262416b263819f91f4))

### 📦 Package

- Remove @types/svgo in favor of package types ([48cb8e6](https://github.com/ntucker/anansi/commit/48cb8e663ab4af50976dd1f278d02351088b449e))
- Update `@types/node` to v22 ([#2476](https://github.com/ntucker/anansi/issues/2476)) ([a52bfad](https://github.com/ntucker/anansi/commit/a52bfad6714d94e3b4ef327ac072fbcb386ee63a))
- Update `@wyw-in-js/webpack-loader` to ^0.5.4 ([#2468](https://github.com/ntucker/anansi/issues/2468)) ([ad683d4](https://github.com/ntucker/anansi/commit/ad683d4725f4c171795e5f1963f9c345e97ba1b4))
- Update `sass-loader` to v16 ([1de63aa](https://github.com/ntucker/anansi/commit/1de63aa2cf7833741a9196036faeb6e65c6bebda))
- Update all non-major dependencies ([#2462](https://github.com/ntucker/anansi/issues/2462)) ([3856d0f](https://github.com/ntucker/anansi/commit/3856d0f3ac35de3167a3f3bb6260ce06721507aa))
- Update all non-major dependencies ([#2473](https://github.com/ntucker/anansi/issues/2473)) ([d70eb5b](https://github.com/ntucker/anansi/commit/d70eb5bf67a54c5a58ae6c059873a7e05c79ffdb))
- Update webpack packages ([#2471](https://github.com/ntucker/anansi/issues/2471)) ([a12a3b9](https://github.com/ntucker/anansi/commit/a12a3b9bfe3199d33fcbc8342a5dc059aeec7a42))

### 📝 Documentation

- Recommend sass-embedded instead of node-sass ([fbfcd03](https://github.com/ntucker/anansi/commit/fbfcd039db07aea39ce13256e46504031e07acfe))

### [19.0.11](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@19.0.10...@anansi/webpack-config@19.0.11) (2024-07-13)

### 📦 Package

- Update linting packages ([#2460](https://github.com/ntucker/anansi/issues/2460)) ([9b34ad4](https://github.com/ntucker/anansi/commit/9b34ad41abd7e1e90029aa38cee8b835918f229c))

### [19.0.10](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@19.0.9...@anansi/webpack-config@19.0.10) (2024-07-13)

### 📦 Package

- Update webpack packages ([#2453](https://github.com/ntucker/anansi/issues/2453)) ([972c9b0](https://github.com/ntucker/anansi/commit/972c9b05991449ed1b0f09a99db94191b79ad91a))

### [19.0.9](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@19.0.8...@anansi/webpack-config@19.0.9) (2024-06-14)

### 💅 Enhancement

- Support any react-refresh version ([b34da24](https://github.com/ntucker/anansi/commit/b34da247915200cbb9e61993257e1fc82bf116ea))

### [19.0.8](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@19.0.7...@anansi/webpack-config@19.0.8) (2024-06-12)

### 💅 Enhancement

- Drop punycopy polyfill ([c88b88f](https://github.com/ntucker/anansi/commit/c88b88f1bdc92a19ba47d3d34111dd6a7020dd94))

### [19.0.7](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@19.0.6...@anansi/webpack-config@19.0.7) (2024-06-11)

### 💅 Enhancement

- React 18+ has jsx runtime for ssr too ([9ac724c](https://github.com/ntucker/anansi/commit/9ac724cf88f4f54ab46e62ab4d38c307c014fb8c))

### 📦 Package

- Update all non-major dependencies ([#2426](https://github.com/ntucker/anansi/issues/2426)) ([a540582](https://github.com/ntucker/anansi/commit/a5405824875967108874280103a51d14722f5502))
- Update webpack packages ([#2429](https://github.com/ntucker/anansi/issues/2429)) ([1287241](https://github.com/ntucker/anansi/commit/12872415c4275a06385fe68da1b2c0d444ce7299))

### [19.0.6](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@19.0.5...@anansi/webpack-config@19.0.6) (2024-05-25)

### 📦 Package

- Update `css-minimizer-webpack-plugin` to v7 ([#2407](https://github.com/ntucker/anansi/issues/2407)) ([3d89732](https://github.com/ntucker/anansi/commit/3d8973285b0d1724c70b7151dbae533e0dc50485))
- Update `svgo` to ^3.3.1 ([#2411](https://github.com/ntucker/anansi/issues/2411)) ([4a93a55](https://github.com/ntucker/anansi/commit/4a93a553dddba69ac96fd3eab4c3685e9875583a))
- Update all non-major dependencies ([#2406](https://github.com/ntucker/anansi/issues/2406)) ([c8ae650](https://github.com/ntucker/anansi/commit/c8ae650a7d32d5e91d10c7c75e5018de96e01a10))
- Update all non-major dependencies ([#2413](https://github.com/ntucker/anansi/issues/2413)) ([082aad1](https://github.com/ntucker/anansi/commit/082aad19ae056ca30444a0f2e8501b656ac3c3ac))
- Update webpack packages ([#2408](https://github.com/ntucker/anansi/issues/2408)) ([60736b7](https://github.com/ntucker/anansi/commit/60736b7b2b13fd3d30a24c8a7f4365d525c6157b))
- Update webpack packages ([#2414](https://github.com/ntucker/anansi/issues/2414)) ([0617de2](https://github.com/ntucker/anansi/commit/0617de2b0d2a491d60c766f27a02480df077f2a0))
- Update webpack packages ([#2423](https://github.com/ntucker/anansi/issues/2423)) ([19a7672](https://github.com/ntucker/anansi/commit/19a7672d6fb74953dc62d4ed5c67678065061c3d))

### [19.0.5](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@19.0.4...@anansi/webpack-config@19.0.5) (2024-04-28)

### 📦 Package

- Update `@pmmmwh/react-refresh-webpack-plugin` to ^0.5.13 ([#2395](https://github.com/ntucker/anansi/issues/2395)) ([9036d88](https://github.com/ntucker/anansi/commit/9036d884405f4d3be5ebcfb2ecf85e39fe98d007))
- Update all non-major dependencies ([#2397](https://github.com/ntucker/anansi/issues/2397)) ([a033f61](https://github.com/ntucker/anansi/commit/a033f615e449d1a5d759d23fee899490e94c4083))

### [19.0.4](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@19.0.3...@anansi/webpack-config@19.0.4) (2024-04-26)

### 📦 Package

- Update webpack packages ([#2386](https://github.com/ntucker/anansi/issues/2386)) ([ef6e1ca](https://github.com/ntucker/anansi/commit/ef6e1caf37eb5733e89d9dbefa2caab4bd4633f4))

### [19.0.3](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@19.0.2...@anansi/webpack-config@19.0.3) (2024-04-20)

### 📦 Package

- Update `postcss-preset-env` to ^9.5.6 ([#2383](https://github.com/ntucker/anansi/issues/2383)) ([19cf4c6](https://github.com/ntucker/anansi/commit/19cf4c65a2cd7c15cb490a3d5f0f7ed2e8d70d90))

### [19.0.2](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@19.0.1...@anansi/webpack-config@19.0.2) (2024-04-17)

### 📦 Package

- Update webpack packages ([#2378](https://github.com/ntucker/anansi/issues/2378)) ([e19dace](https://github.com/ntucker/anansi/commit/e19dacecead4b49318ee31ecdf660d54a66e7004))

### [19.0.1](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@19.0.0...@anansi/webpack-config@19.0.1) (2024-04-16)

### 📦 Package

- Update webpack packages ([#2376](https://github.com/ntucker/anansi/issues/2376)) ([371c60c](https://github.com/ntucker/anansi/commit/371c60ceb6dc4d3bafafb079cbe8b7f12863af91))

## [19.0.0](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@18.1.2...@anansi/webpack-config@19.0.0) (2024-04-08)

### ⚠ 💥 BREAKING CHANGES

- The `cssModulesOptions.namedExport` option is `true` by default if you enable the `cssModulesOptions.esModule` option

Co-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>

### 📦 Package

- Update `css-loader` to v7 ([#2370](https://github.com/ntucker/anansi/issues/2370)) ([2e69dae](https://github.com/ntucker/anansi/commit/2e69dae1de96d58e69fa5388965918573a93de18))
- Update webpack packages ([#2369](https://github.com/ntucker/anansi/issues/2369)) ([ec5d97e](https://github.com/ntucker/anansi/commit/ec5d97edaefbe5f729f97b13f0f8142b68cfd504))

### [18.1.2](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@18.1.1...@anansi/webpack-config@18.1.2) (2024-03-30)

### 📦 Package

- Update all non-major dependencies ([#2357](https://github.com/ntucker/anansi/issues/2357)) ([0f120a7](https://github.com/ntucker/anansi/commit/0f120a704e3c36e77e16f0ae08c1789663f870f4))
- Update webpack packages ([#2361](https://github.com/ntucker/anansi/issues/2361)) ([c853ffa](https://github.com/ntucker/anansi/commit/c853ffadf79fe0df53de1206ccaf5d085290bbfc))

### [18.1.1](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@18.1.0...@anansi/webpack-config@18.1.1) (2024-03-20)

### 🐛 Bug Fix

- Generated storybook config ([86164fe](https://github.com/ntucker/anansi/commit/86164fe25d41f2d203dab3346a4f6db092766b5e))

### 📦 Package

- Update webpack packages ([#2348](https://github.com/ntucker/anansi/issues/2348)) ([9b6569d](https://github.com/ntucker/anansi/commit/9b6569dd6f700de8f7d69872fcae5fb745e5503b))

## [18.1.0](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@18.0.12...@anansi/webpack-config@18.1.0) (2024-03-13)

### 🚀 Features

- Support storybook 8 ([abc091b](https://github.com/ntucker/anansi/commit/abc091b9806dfc07eb262a9ad3aa2095522b9a89))

### [18.0.12](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@18.0.11...@anansi/webpack-config@18.0.12) (2024-03-08)

### 📦 Package

- Update `postcss-preset-env` to ^9.5.0 ([#2342](https://github.com/ntucker/anansi/issues/2342)) ([1496ffd](https://github.com/ntucker/anansi/commit/1496ffd163ed3bfb87a986c92305ee11f8debb72))

### [18.0.11](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@18.0.10...@anansi/webpack-config@18.0.11) (2024-03-01)

### 📦 Package

- Update all non-major dependencies ([#2337](https://github.com/ntucker/anansi/issues/2337)) ([563fad8](https://github.com/ntucker/anansi/commit/563fad8d7c8d58af34b090b1b5fb587c962504c8))

### [18.0.10](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@18.0.9...@anansi/webpack-config@18.0.10) (2024-02-29)

### 📦 Package

- Update webpack packages ([#2332](https://github.com/ntucker/anansi/issues/2332)) ([3d45288](https://github.com/ntucker/anansi/commit/3d45288a2cd1c8176c6167d35d3b0d4e6c15fdb5))

### [18.0.9](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@18.0.8...@anansi/webpack-config@18.0.9) (2024-02-21)

### 📦 Package

- Update webpack packages ([#2327](https://github.com/ntucker/anansi/issues/2327)) ([f8d09ce](https://github.com/ntucker/anansi/commit/f8d09ceafeb2b95572c155a40a7c51c28f3aafca))

### [18.0.8](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@18.0.7...@anansi/webpack-config@18.0.8) (2024-02-13)

### 💅 Enhancement

- Drop support for storybook rc (only final versions) ([7f8b68d](https://github.com/ntucker/anansi/commit/7f8b68d015260f836a2d6984ecc4095c3264a930))

### 📦 Package

- Make @wyw-in-js/webpack-loader match a range ^ ([b0d4e10](https://github.com/ntucker/anansi/commit/b0d4e10f53df3a377729a4a9bf66ce6bc716456d))

### [18.0.7](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@18.0.6...@anansi/webpack-config@18.0.7) (2024-02-12)

### 📦 Package

- Update `webpack-dev-server` to v5 ([#2322](https://github.com/ntucker/anansi/issues/2322)) ([a8e97da](https://github.com/ntucker/anansi/commit/a8e97da75b67abe977a02df4c6c8eb5dc4b57b0a))
- Update all non-major dependencies ([#2323](https://github.com/ntucker/anansi/issues/2323)) ([5c02df4](https://github.com/ntucker/anansi/commit/5c02df4520ec6ec10a71b4ec2b51dbb859a24c03))

### [18.0.6](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@18.0.5...@anansi/webpack-config@18.0.6) (2024-02-08)

### 📦 Package

- Update `postcss` to ^8.4.35 ([#2317](https://github.com/ntucker/anansi/issues/2317)) ([00629f6](https://github.com/ntucker/anansi/commit/00629f61289da406027b08d6bf63884bf86344f2))
- Update all non-major dependencies ([#2318](https://github.com/ntucker/anansi/issues/2318)) ([14161f3](https://github.com/ntucker/anansi/commit/14161f320e613dd718b976f97177a7ce9e7fd278))

### [18.0.5](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@18.0.4...@anansi/webpack-config@18.0.5) (2024-02-04)

### 📦 Package

- Update webpack packages ([#2312](https://github.com/ntucker/anansi/issues/2312)) ([337de18](https://github.com/ntucker/anansi/commit/337de18fc7c7b7cc10ade4d40b9e1c904771881f))

### [18.0.4](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@18.0.3...@anansi/webpack-config@18.0.4) (2024-01-31)

### 📦 Package

- Update webpack packages ([#2306](https://github.com/ntucker/anansi/issues/2306)) ([d13c6cd](https://github.com/ntucker/anansi/commit/d13c6cd5722aae71fa7562ed0a857d8fbc59796c))

### [18.0.3](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@18.0.2...@anansi/webpack-config@18.0.3) (2024-01-26)

### 💅 Enhancement

- Add types to wyw in js options ([247b61d](https://github.com/ntucker/anansi/commit/247b61d8814fe491c463d12695a5c9523d1ec2d7))

### 📦 Package

- Update `@wyw-in-js/webpack-loader` to v0.3.0 ([#2297](https://github.com/ntucker/anansi/issues/2297)) ([8989e6a](https://github.com/ntucker/anansi/commit/8989e6a300671c76bdfec3b6d64b22d92d7c8208))
- Update all non-major dependencies ([57dbf3c](https://github.com/ntucker/anansi/commit/57dbf3c074596f4698233c6dcb02d45cb7dd3e2c))

### [18.0.2](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@18.0.1...@anansi/webpack-config@18.0.2) (2024-01-19)

**Note:** Version bump only for package @anansi/webpack-config

### [18.0.1](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@18.0.0...@anansi/webpack-config@18.0.1) (2024-01-19)

### 📦 Package

- Update webpack packages ([#2287](https://github.com/ntucker/anansi/issues/2287)) ([e0ea67d](https://github.com/ntucker/anansi/commit/e0ea67d386e023e3d9d8c38874fe3bda9f80eb25))

## [18.0.0](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@17.0.5...@anansi/webpack-config@18.0.0) (2024-01-17)

### ⚠ 💥 BREAKING CHANGES

- minimum supported Node.js version is `18.12.0`

### 📦 Package

- Update all non-major dependencies ([#2284](https://github.com/ntucker/anansi/issues/2284)) ([6e04fe7](https://github.com/ntucker/anansi/commit/6e04fe7bb7d254f3526ad12bbde485784f0c0a3f))
- Update webpack packages (major) ([#2279](https://github.com/ntucker/anansi/issues/2279)) ([441170a](https://github.com/ntucker/anansi/commit/441170ac34e9d9b72540f5f4cc0e8a233d7e4945))

### [17.0.5](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@17.0.4...@anansi/webpack-config@17.0.5) (2024-01-12)

### 📦 Package

- Update webpack packages ([#2272](https://github.com/ntucker/anansi/issues/2272)) ([62db948](https://github.com/ntucker/anansi/commit/62db94828afe1765b7718963a6bc61ad99f11ad5))
- Update webpack packages ([#2276](https://github.com/ntucker/anansi/issues/2276)) ([abf4637](https://github.com/ntucker/anansi/commit/abf463786801534418911ff2fa219b4bffd993fa))

### [17.0.4](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@17.0.3...@anansi/webpack-config@17.0.4) (2023-12-30)

### 📦 Package

- Update all non-major dependencies ([#2269](https://github.com/ntucker/anansi/issues/2269)) ([98a1174](https://github.com/ntucker/anansi/commit/98a11740da919b61ba6abed6a56cc52f8caae58d))
- Update webpack packages ([#2267](https://github.com/ntucker/anansi/issues/2267)) ([aa5775c](https://github.com/ntucker/anansi/commit/aa5775c1ac010c3b99c407b730ff7cf15087fe54))

### [17.0.3](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@17.0.2...@anansi/webpack-config@17.0.3) (2023-12-21)

### 📦 Package

- Update all non-major dependencies ([#2264](https://github.com/ntucker/anansi/issues/2264)) ([ec5b388](https://github.com/ntucker/anansi/commit/ec5b388fd4f7016bdae16abbdb81d666c0bb1c2a))

### [17.0.2](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@17.0.1...@anansi/webpack-config@17.0.2) (2023-12-13)

### 🐛 Bug Fix

- Storybook builds by not running full loader on storybook virtual files ([#2260](https://github.com/ntucker/anansi/issues/2260)) ([5a345a6](https://github.com/ntucker/anansi/commit/5a345a69f44f2f165adc749bae4d4ef50d8d8c26))

### [17.0.1](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@17.0.0...@anansi/webpack-config@17.0.1) (2023-12-12)

### 📦 Package

- Update `svgo` to ^3.1.0 ([#2258](https://github.com/ntucker/anansi/issues/2258)) ([9c91034](https://github.com/ntucker/anansi/commit/9c91034566ffc38cd16d47a879fae51d83fcdea4))

## [17.0.0](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@16.0.10...@anansi/webpack-config@17.0.0) (2023-12-09)

### ⚠ 💥 BREAKING CHANGES

- Drop support for linaria 5
  linariaOptions -> inJSOptions

### 🚀 Features

- Use wyw-in-js to support linaria 6 ([09e6fcc](https://github.com/ntucker/anansi/commit/09e6fcc90e7c887940353a5f264a8e33d65f5e47))

### 📦 Package

- Update all non-major dependencies ([#2256](https://github.com/ntucker/anansi/issues/2256)) ([2ae240d](https://github.com/ntucker/anansi/commit/2ae240df65372c9e03065fd53261e68873a6117e))

### [16.0.10](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@16.0.9...@anansi/webpack-config@16.0.10) (2023-12-04)

### 📦 Package

- Update webpack packages ([#2249](https://github.com/ntucker/anansi/issues/2249)) ([81afbc5](https://github.com/ntucker/anansi/commit/81afbc5295fed1beb8232762f14b6b3e20459c2e))

### [16.0.9](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@16.0.8...@anansi/webpack-config@16.0.9) (2023-11-30)

### 📦 Package

- Update all non-major dependencies ([#2245](https://github.com/ntucker/anansi/issues/2245)) ([d1413a1](https://github.com/ntucker/anansi/commit/d1413a106fb9b5864b1ee8d173c7a6406f5cbe5d))

### [16.0.8](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@16.0.7...@anansi/webpack-config@16.0.8) (2023-11-19)

### 📦 Package

- Update `svgo` to ^3.0.4 ([#2239](https://github.com/ntucker/anansi/issues/2239)) ([1a075fd](https://github.com/ntucker/anansi/commit/1a075fdb1c74f4fb0bab276c137a1cf79c1f33ef))

### [16.0.7](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@16.0.6...@anansi/webpack-config@16.0.7) (2023-11-18)

### 📦 Package

- Update `domain-browser` to ^5.1.0 ([#2232](https://github.com/ntucker/anansi/issues/2232)) ([8e2c9cd](https://github.com/ntucker/anansi/commit/8e2c9cd52b047b9c53a7127e80edf57ad749a4ab))
- Update `domain-browser` to v5 ([#2227](https://github.com/ntucker/anansi/issues/2227)) ([e527772](https://github.com/ntucker/anansi/commit/e5277722753f058ace1f09d43fc57d75458205b7))
- Update `webpack-bundle-analyzer` to ^4.10.0 ([#2231](https://github.com/ntucker/anansi/issues/2231)) ([985d33d](https://github.com/ntucker/anansi/commit/985d33dfefe6c73f21721b14c0231081ecbb414f))
- Update `webpack-bundle-analyzer` to ^4.10.1 ([#2238](https://github.com/ntucker/anansi/issues/2238)) ([4385904](https://github.com/ntucker/anansi/commit/4385904b4959cbc7fb81076a16ffc484d5629ac6))
- Update all non-major dependencies ([#2235](https://github.com/ntucker/anansi/issues/2235)) ([be97ab1](https://github.com/ntucker/anansi/commit/be97ab1838ad7580b1e59032a88716c446016a50))
- Update linting packages ([#2228](https://github.com/ntucker/anansi/issues/2228)) ([4782f92](https://github.com/ntucker/anansi/commit/4782f92a579ca1254ae7a0c422e3578790e5e415))

### [16.0.6](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@16.0.5...@anansi/webpack-config@16.0.6) (2023-11-10)

### 📦 Package

- Update `postcss-preset-env` to ^9.3.0 ([#2218](https://github.com/ntucker/anansi/issues/2218)) ([c81019c](https://github.com/ntucker/anansi/commit/c81019c4278ecca35d9127d0d888d181c72a7635))
- Update all non-major dependencies ([#2216](https://github.com/ntucker/anansi/issues/2216)) ([b7d76ee](https://github.com/ntucker/anansi/commit/b7d76eecb88caea2096bacc5b6c9a51822e6cc9f))
- Update all non-major dependencies ([#2225](https://github.com/ntucker/anansi/issues/2225)) ([3b68fbb](https://github.com/ntucker/anansi/commit/3b68fbbdde94619b814f4f5931b5851931997882))
- Update webpack packages ([#2222](https://github.com/ntucker/anansi/issues/2222)) ([b9e9d8e](https://github.com/ntucker/anansi/commit/b9e9d8e43ae9de9971290de48b9a18d3bb9ecf41))

### [16.0.5](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@16.0.4...@anansi/webpack-config@16.0.5) (2023-10-28)

### 📦 Package

- Update all non-major dependencies ([#2200](https://github.com/ntucker/anansi/issues/2200)) ([ad0ca8d](https://github.com/ntucker/anansi/commit/ad0ca8d65b4e90fc08d4e897093c1d5395690b7f))

### [16.0.4](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@16.0.3...@anansi/webpack-config@16.0.4) (2023-10-15)

### 📦 Package

- Update webpack packages ([#2198](https://github.com/ntucker/anansi/issues/2198)) ([d589be2](https://github.com/ntucker/anansi/commit/d589be239708b6abc211c3ad01ec6729fd355286))

### [16.0.3](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@16.0.2...@anansi/webpack-config@16.0.3) (2023-10-08)

### 📦 Package

- Update all non-major dependencies ([#2195](https://github.com/ntucker/anansi/issues/2195)) ([0defb99](https://github.com/ntucker/anansi/commit/0defb99883f1a369f925a82907a76ddf6c762596))
- Update webpack packages ([#2193](https://github.com/ntucker/anansi/issues/2193)) ([18cf8b2](https://github.com/ntucker/anansi/commit/18cf8b2d2e225e271e7ec420e834399e33b79af6))

### [16.0.2](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@16.0.1...@anansi/webpack-config@16.0.2) (2023-09-28)

### 📦 Package

- Update webpack packages ([#2187](https://github.com/ntucker/anansi/issues/2187)) ([c811303](https://github.com/ntucker/anansi/commit/c8113033e0105eec3063188ad1f9bc23ba68f2c5))

### [16.0.1](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@16.0.0...@anansi/webpack-config@16.0.1) (2023-09-26)

### 📦 Package

- Update `@linaria/webpack5-loader` to v5.0.2 ([#2180](https://github.com/ntucker/anansi/issues/2180)) ([6cf099e](https://github.com/ntucker/anansi/commit/6cf099e53a4f7ca26b58bf9cf8325e83fb15c54b))
- Update all non-major dependencies ([#2183](https://github.com/ntucker/anansi/issues/2183)) ([1eeea98](https://github.com/ntucker/anansi/commit/1eeea989173a9009a3828ccc9d36af39be53ad86))

## [16.0.0](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@15.0.35...@anansi/webpack-config@16.0.0) (2023-09-23)

### ⚠ 💥 BREAKING CHANGES

- Requires @linaria/babel-preset peerDep as v5

### 📦 Package

- Update all non-major dependencies ([#2175](https://github.com/ntucker/anansi/issues/2175)) ([8c6e708](https://github.com/ntucker/anansi/commit/8c6e7088c31cd73b5e7147fe2359d56746bcac65))
- Update webpack packages ([#2177](https://github.com/ntucker/anansi/issues/2177)) ([2d1c9bd](https://github.com/ntucker/anansi/commit/2d1c9bddad67b909035279a8e6b9f6ee38609524))
- Upgrade linaria to 5 ([bd1934e](https://github.com/ntucker/anansi/commit/bd1934e4a9d3823ed41a28c78969f2355e034ab2))

### [15.0.35](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@15.0.34...@anansi/webpack-config@15.0.35) (2023-09-15)

### 📦 Package

- Update all non-major dependencies ([#2162](https://github.com/ntucker/anansi/issues/2162)) ([f122cae](https://github.com/ntucker/anansi/commit/f122caef403347caef4614352187cfb044f97a12))
- Update all non-major dependencies ([#2169](https://github.com/ntucker/anansi/issues/2169)) ([619d85d](https://github.com/ntucker/anansi/commit/619d85da3e69e49487a2a72e9cbf8bdb194a9c47))

### [15.0.34](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@15.0.33...@anansi/webpack-config@15.0.34) (2023-09-04)

### 📦 Package

- Update webpack packages ([#2157](https://github.com/ntucker/anansi/issues/2157)) ([e352eb8](https://github.com/ntucker/anansi/commit/e352eb80814a2e84661f5deae951e61170d958fd))

### [15.0.33](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@15.0.32...@anansi/webpack-config@15.0.33) (2023-08-30)

### 📦 Package

- Update all non-major dependencies ([#2151](https://github.com/ntucker/anansi/issues/2151)) ([5e4936a](https://github.com/ntucker/anansi/commit/5e4936ab7c0c23a6d9cd4f9c37f08ef5f84d241c))
- Update linting packages ([#2150](https://github.com/ntucker/anansi/issues/2150)) ([c6c508d](https://github.com/ntucker/anansi/commit/c6c508d883eea7ffdd760bff90021a873810227c))
- Update webpack packages ([#2152](https://github.com/ntucker/anansi/issues/2152)) ([ec97fd4](https://github.com/ntucker/anansi/commit/ec97fd4fa84ebc6f278a844e45a95926258bce6e))

### [15.0.32](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@15.0.31...@anansi/webpack-config@15.0.32) (2023-08-27)

### 📦 Package

- Update all non-major dependencies ([#2124](https://github.com/ntucker/anansi/issues/2124)) ([4e88719](https://github.com/ntucker/anansi/commit/4e88719ae80e76867e16846c1162e111d7c3a85c))
- Update webpack packages ([#2148](https://github.com/ntucker/anansi/issues/2148)) ([5b51ff0](https://github.com/ntucker/anansi/commit/5b51ff094ed2f2f843e2025e388eeef55634ea80))

### [15.0.31](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@15.0.30...@anansi/webpack-config@15.0.31) (2023-07-29)

### 🐛 Bug Fix

- Revert linaria to working version ([#2106](https://github.com/ntucker/anansi/issues/2106)) ([7d2054d](https://github.com/ntucker/anansi/commit/7d2054d9357d6c471815effe2fb18d98eeca3ef5))

### [15.0.30](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@15.0.29...@anansi/webpack-config@15.0.30) (2023-07-26)

### 📦 Package

- Update webpack packages ([#2099](https://github.com/ntucker/anansi/issues/2099)) ([c5f8b83](https://github.com/ntucker/anansi/commit/c5f8b83e7a53ab5007af1c7bfc2a964495d977ed))

### [15.0.29](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@15.0.28...@anansi/webpack-config@15.0.29) (2023-07-23)

### 📦 Package

- Update webpack packages ([#2093](https://github.com/ntucker/anansi/issues/2093)) ([6acc723](https://github.com/ntucker/anansi/commit/6acc7234fe3bfd691e84efc2831694e758f0fd6c))

### [15.0.28](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@15.0.27...@anansi/webpack-config@15.0.28) (2023-07-14)

### 📦 Package

- Update all non-major dependencies ([#2090](https://github.com/ntucker/anansi/issues/2090)) ([6551922](https://github.com/ntucker/anansi/commit/65519226f99f68215720ac1609ce701a8dcfe69e))
- Update webpack packages ([#2092](https://github.com/ntucker/anansi/issues/2092)) ([4129f3c](https://github.com/ntucker/anansi/commit/4129f3cae8efb21b97c70e9dee64c4a888c8cbaa))
- Update webpack packages to v4.5.0 ([#2091](https://github.com/ntucker/anansi/issues/2091)) ([630a8a2](https://github.com/ntucker/anansi/commit/630a8a265974768f21894e715e4d4025a69bcdb4))

### [15.0.27](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@15.0.26...@anansi/webpack-config@15.0.27) (2023-07-11)

### 📦 Package

- Update all non-major dependencies ([#2087](https://github.com/ntucker/anansi/issues/2087)) ([ef41e71](https://github.com/ntucker/anansi/commit/ef41e71d0dbbb98dedb6aecf04a7e25af2651215))
- Update prettier (major) ([#2085](https://github.com/ntucker/anansi/issues/2085)) ([cb88722](https://github.com/ntucker/anansi/commit/cb887226e2084d045010db441c980a09eecd4bad))

### [15.0.26](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@15.0.25...@anansi/webpack-config@15.0.26) (2023-07-06)

### 📦 Package

- Update `postcss` to ^8.4.25 ([#2083](https://github.com/ntucker/anansi/issues/2083)) ([3b52b14](https://github.com/ntucker/anansi/commit/3b52b14848fc8bcf937972732c891ed1d4530287))

### [15.0.25](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@15.0.24...@anansi/webpack-config@15.0.25) (2023-07-04)

### 📦 Package

- Update `postcss-preset-env` to v9 ([#2068](https://github.com/ntucker/anansi/issues/2068)) ([d8cd84c](https://github.com/ntucker/anansi/commit/d8cd84c5f773d9bcd066d4abb4bb2810acd4f109))
- Update all non-major dependencies ([#2070](https://github.com/ntucker/anansi/issues/2070)) ([40f8ae9](https://github.com/ntucker/anansi/commit/40f8ae919cbba80c7d41400c4aab0b282aa041ab))

### [15.0.24](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@15.0.23...@anansi/webpack-config@15.0.24) (2023-06-29)

### 📦 Package

- Update all non-major dependencies ([#2063](https://github.com/ntucker/anansi/issues/2063)) ([eb8529b](https://github.com/ntucker/anansi/commit/eb8529b30decf543ec6f7a9f50607066d238baf4))
- Update webpack packages ([#2058](https://github.com/ntucker/anansi/issues/2058)) ([d9a77c1](https://github.com/ntucker/anansi/commit/d9a77c1c526dcf85c23b370e057fdbe29ef497e8))

### [15.0.23](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@15.0.22...@anansi/webpack-config@15.0.23) (2023-06-18)

### 📦 Package

- Update all non-major dependencies ([#2047](https://github.com/ntucker/anansi/issues/2047)) ([f60424e](https://github.com/ntucker/anansi/commit/f60424e5082d255b4f064d53a9ac4ebfddb1be2a))
- Update all non-major dependencies ([#2053](https://github.com/ntucker/anansi/issues/2053)) ([2fa2d4f](https://github.com/ntucker/anansi/commit/2fa2d4f26925f45f8b035e98cb082491a0f11f7d))
- Update webpack packages ([#2048](https://github.com/ntucker/anansi/issues/2048)) ([a24c9f6](https://github.com/ntucker/anansi/commit/a24c9f6043d803705abf3da05b0775e91ffeb24a))

### [15.0.22](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@15.0.21...@anansi/webpack-config@15.0.22) (2023-06-11)

### 📦 Package

- Update all non-major dependencies ([#2045](https://github.com/ntucker/anansi/issues/2045)) ([6c270e3](https://github.com/ntucker/anansi/commit/6c270e35cd1f304b03e4b1bb1a6051d1ad426c6b))
- Update webpack packages ([#2044](https://github.com/ntucker/anansi/issues/2044)) ([8451823](https://github.com/ntucker/anansi/commit/8451823c2cefd0045a2d435201f3acc593536b47))

### [15.0.21](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@15.0.20...@anansi/webpack-config@15.0.21) (2023-06-08)

### 📦 Package

- Update all non-major dependencies ([#2039](https://github.com/ntucker/anansi/issues/2039)) ([f917614](https://github.com/ntucker/anansi/commit/f9176144f4a9fb05a114c9624a33940a27f1dc91))

### [15.0.20](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@15.0.19...@anansi/webpack-config@15.0.20) (2023-06-02)

### 📦 Package

- Update webpack packages ([#2035](https://github.com/ntucker/anansi/issues/2035)) ([ce39720](https://github.com/ntucker/anansi/commit/ce39720614c1f8234a7346d5304be6e3a057debf))

### [15.0.19](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@15.0.18...@anansi/webpack-config@15.0.19) (2023-06-01)

### 📦 Package

- Update `postcss` to ^8.4.24 ([#2029](https://github.com/ntucker/anansi/issues/2029)) ([ac03de4](https://github.com/ntucker/anansi/commit/ac03de47559a69ed3fe40f5e313496b68c7274b9))
- Update webpack packages ([#2028](https://github.com/ntucker/anansi/issues/2028)) ([eebfc68](https://github.com/ntucker/anansi/commit/eebfc685df15693c87050bc0ac5a515f788ce025))

### [15.0.18](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@15.0.17...@anansi/webpack-config@15.0.18) (2023-05-27)

### 📦 Package

- Update webpack packages ([#2025](https://github.com/ntucker/anansi/issues/2025)) ([3f4023e](https://github.com/ntucker/anansi/commit/3f4023e9b5e8da421df34e6006751020416ecffb))

### [15.0.17](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@15.0.16...@anansi/webpack-config@15.0.17) (2023-05-24)

### 📦 Package

- Update `node-sass` to v9 ([#2018](https://github.com/ntucker/anansi/issues/2018)) ([5ff9add](https://github.com/ntucker/anansi/commit/5ff9add4a4c4e63911760cfc16403f7e21467c6f))
- Update `sass-loader` to ^13.3.0 ([#2016](https://github.com/ntucker/anansi/issues/2016)) ([83bb53d](https://github.com/ntucker/anansi/commit/83bb53d1140846b5439106469bef950c7990f6ed))

### [15.0.16](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@15.0.15...@anansi/webpack-config@15.0.16) (2023-05-19)

### 📦 Package

- Update webpack packages ([#2013](https://github.com/ntucker/anansi/issues/2013)) ([b1e61c8](https://github.com/ntucker/anansi/commit/b1e61c87617aa04fe00ab999bef1f7f7164d8a81))

### [15.0.15](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@15.0.14...@anansi/webpack-config@15.0.15) (2023-05-17)

### 📦 Package

- Update all non-major dependencies ([#2009](https://github.com/ntucker/anansi/issues/2009)) ([6effe5d](https://github.com/ntucker/anansi/commit/6effe5d94018dd840ca4401ef83fdc48f92368f0))

### [15.0.14](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@15.0.13...@anansi/webpack-config@15.0.14) (2023-05-09)

### 📦 Package

- Update `@svgr/webpack` to v8 ([#2002](https://github.com/ntucker/anansi/issues/2002)) ([fd86c82](https://github.com/ntucker/anansi/commit/fd86c82518bbd7ee98af38c09093f73eee1df937))
- Update all non-major dependencies ([#1999](https://github.com/ntucker/anansi/issues/1999)) ([59f73d4](https://github.com/ntucker/anansi/commit/59f73d40167f94cc1c323238a5245d4bb52a68b7))

### [15.0.13](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@15.0.12...@anansi/webpack-config@15.0.13) (2023-05-07)

### 📦 Package

- Update `@types/node` to v20 ([#1994](https://github.com/ntucker/anansi/issues/1994)) ([379a614](https://github.com/ntucker/anansi/commit/379a61487a585c9618c80a6d436e581931040c7f))
- Update webpack packages ([#1991](https://github.com/ntucker/anansi/issues/1991)) ([241c2ee](https://github.com/ntucker/anansi/commit/241c2ee0bd1fa86db588803c85741ca4d5955273))
- Update webpack packages ([#1993](https://github.com/ntucker/anansi/issues/1993)) ([bbb5a81](https://github.com/ntucker/anansi/commit/bbb5a81c5b100eefec8309334c3b2987fdf608db))

### [15.0.12](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@15.0.11...@anansi/webpack-config@15.0.12) (2023-04-29)

### 📦 Package

- Update webpack packages ([#1985](https://github.com/ntucker/anansi/issues/1985)) ([9c12012](https://github.com/ntucker/anansi/commit/9c12012425bf3b55ed999588bb8d11d65851047c))

### [15.0.11](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@15.0.10...@anansi/webpack-config@15.0.11) (2023-04-25)

### 📦 Package

- Update `postcss` to ^8.4.23 ([#1973](https://github.com/ntucker/anansi/issues/1973)) ([dc0606e](https://github.com/ntucker/anansi/commit/dc0606e424f0dffb5c26df7432ed0a783a127847))
- Update all non-major dependencies ([#1979](https://github.com/ntucker/anansi/issues/1979)) ([0a126e1](https://github.com/ntucker/anansi/commit/0a126e15571f605b6280a51619a801e3f85e3012))
- Update webpack packages ([#1978](https://github.com/ntucker/anansi/issues/1978)) ([c807ff4](https://github.com/ntucker/anansi/commit/c807ff4565034a1b68e399df7fd3a88e4a8b876d))

### [15.0.10](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@15.0.9...@anansi/webpack-config@15.0.10) (2023-04-19)

### 📦 Package

- Update all non-major dependencies ([#1971](https://github.com/ntucker/anansi/issues/1971)) ([770166d](https://github.com/ntucker/anansi/commit/770166dc832cec4bb6beea5445176b29ecfb4536))
- Update webpack packages ([#1970](https://github.com/ntucker/anansi/issues/1970)) ([e72ce9e](https://github.com/ntucker/anansi/commit/e72ce9ec11d0345debfd021626e0b988570f308c))

### [15.0.9](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@15.0.8...@anansi/webpack-config@15.0.9) (2023-04-16)

### 📦 Package

- Update `html-webpack-plugin` to ^5.5.1 ([#1964](https://github.com/ntucker/anansi/issues/1964)) ([65a81e4](https://github.com/ntucker/anansi/commit/65a81e4055770987ab4b06053c9c941e3ba63144))
- Update `postcss` to ^8.4.22 ([#1965](https://github.com/ntucker/anansi/issues/1965)) ([105f215](https://github.com/ntucker/anansi/commit/105f21551ecf890d9c8d394251449c740147e3c4))

### [15.0.8](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@15.0.7...@anansi/webpack-config@15.0.8) (2023-04-11)

### 📦 Package

- Update `mkdirp` to v3 ([#1952](https://github.com/ntucker/anansi/issues/1952)) ([319f564](https://github.com/ntucker/anansi/commit/319f56454313af143bdee934e58e029e14079963))
- Update `postcss-preset-env` to ^8.3.1 ([#1954](https://github.com/ntucker/anansi/issues/1954)) ([65294f2](https://github.com/ntucker/anansi/commit/65294f214065a355bc64419a7a75775821fc9f27))
- Update all non-major dependencies ([#1950](https://github.com/ntucker/anansi/issues/1950)) ([3ae7c30](https://github.com/ntucker/anansi/commit/3ae7c306d039916d02b8a3be7dfebcf568b3a251))
- Update all non-major dependencies ([#1955](https://github.com/ntucker/anansi/issues/1955)) ([66570ec](https://github.com/ntucker/anansi/commit/66570ec5f9236adb4d0c81c2d477bbfa1d1183ca))

### [15.0.7](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@15.0.6...@anansi/webpack-config@15.0.7) (2023-04-05)

### 📦 Package

- Update `postcss-loader` to ^7.2.4 ([#1944](https://github.com/ntucker/anansi/issues/1944)) ([f0a2726](https://github.com/ntucker/anansi/commit/f0a2726a3e0c761e14ae53a9a6daf52895cb17d8))

### [15.0.6](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@15.0.5...@anansi/webpack-config@15.0.6) (2023-04-04)

### 📦 Package

- Update webpack packages ([#1941](https://github.com/ntucker/anansi/issues/1941)) ([41e2df6](https://github.com/ntucker/anansi/commit/41e2df6fc0f475da703aee0a1e0c717c85283927))

### [15.0.5](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@15.0.4...@anansi/webpack-config@15.0.5) (2023-04-03)

### 📦 Package

- Update `postcss-preset-env` to ^8.3.0 ([#1936](https://github.com/ntucker/anansi/issues/1936)) ([5a31f7a](https://github.com/ntucker/anansi/commit/5a31f7a8909ad30804281ade3fc44a39bbf6eac6))
- Update all non-major dependencies ([#1937](https://github.com/ntucker/anansi/issues/1937)) ([3d6f79a](https://github.com/ntucker/anansi/commit/3d6f79a4a5f6be191f01451b98a205214b43dcf7))

### [15.0.4](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@15.0.3...@anansi/webpack-config@15.0.4) (2023-03-31)

### 📦 Package

- Update `postcss-preset-env` to ^8.2.0 ([#1927](https://github.com/ntucker/anansi/issues/1927)) ([4a2547a](https://github.com/ntucker/anansi/commit/4a2547a93bc24fb7f60e0dadf3698a84f2c4fef7))

### [15.0.3](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@15.0.2...@anansi/webpack-config@15.0.3) (2023-03-28)

### 📦 Package

- Update `css-minimizer-webpack-plugin` to v5 ([#1924](https://github.com/ntucker/anansi/issues/1924)) ([79af9c3](https://github.com/ntucker/anansi/commit/79af9c3cc6ed7d900d308cf7af7d71e883de3891))
- Update `sass-loader` to ^13.2.2 ([#1923](https://github.com/ntucker/anansi/issues/1923)) ([b8a2c87](https://github.com/ntucker/anansi/commit/b8a2c879aee11384b2d1e259c53379aee0d3c9d5))

### [15.0.2](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@15.0.1...@anansi/webpack-config@15.0.2) (2023-03-27)

**Note:** Version bump only for package @anansi/webpack-config

### [15.0.1](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@15.0.0...@anansi/webpack-config@15.0.1) (2023-03-26)

### 📦 Package

- Add missing packages ([1193aa4](https://github.com/ntucker/anansi/commit/1193aa4a64da33b9588606f194eb729b60d84747))
- Remove prerelease ranges ([1699480](https://github.com/ntucker/anansi/commit/169948070ab28c4a1038398459cc7f61d6b28800))
- Remove unused deps ([#1918](https://github.com/ntucker/anansi/issues/1918)) ([e53c994](https://github.com/ntucker/anansi/commit/e53c99453c732ff5b7e588966b039b4f44730e07))
- Update `postcss-preset-env` to ^8.1.0 ([#1917](https://github.com/ntucker/anansi/issues/1917)) ([80c0f7a](https://github.com/ntucker/anansi/commit/80c0f7a2efaf1f7622a27a246622f762455447fd))

## [15.0.0](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@14.3.10...@anansi/webpack-config@15.0.0) (2023-03-24)

### ⚠ 💥 BREAKING CHANGES

- Switched to SVGO 3, see its breaking changes: https://github.com/svg/svgo/releases/tag/v3.0.0

### 📦 Package

- Make svgo peerdep 3 ([046f326](https://github.com/ntucker/anansi/commit/046f326e886a76dc4dc91d62864a0386bcf33428))
- Update all non-major dependencies ([#1913](https://github.com/ntucker/anansi/issues/1913)) ([ac1bfc0](https://github.com/ntucker/anansi/commit/ac1bfc09c229e48fdacd17c69456ea542d9d123a))
- Update svg processors (major) ([#1897](https://github.com/ntucker/anansi/issues/1897)) ([0cc8079](https://github.com/ntucker/anansi/commit/0cc80793c33c07afac85f422a23fa1c753183a85))

### [14.3.10](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@14.3.9...@anansi/webpack-config@14.3.10) (2023-03-21)

### 📦 Package

- Update webpack packages ([#1901](https://github.com/ntucker/anansi/issues/1901)) ([234beef](https://github.com/ntucker/anansi/commit/234beeff5c7f2be6086ca39af5b95c3095b79a17))

### [14.3.9](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@14.3.8...@anansi/webpack-config@14.3.9) (2023-03-18)

**Note:** Version bump only for package @anansi/webpack-config

### [14.3.8](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@14.3.7...@anansi/webpack-config@14.3.8) (2023-03-18)

### 💅 Enhancement

- Document new worker recommendation ([f6a8508](https://github.com/ntucker/anansi/commit/f6a85083b1d19afc417fa4bc04075bd5773231c4))
- Update worker types ([6997bb0](https://github.com/ntucker/anansi/commit/6997bb0b22c6fabd7cb9f433e1af872aba896da9))

### 📦 Package

- Update `mini-css-extract-plugin` to ^2.7.5 ([#1896](https://github.com/ntucker/anansi/issues/1896)) ([1888955](https://github.com/ntucker/anansi/commit/188895500f813a307b91885c6607aeb19075895f))
- Update webpack packages ([#1890](https://github.com/ntucker/anansi/issues/1890)) ([82cfbe8](https://github.com/ntucker/anansi/commit/82cfbe803496d649507971fbbce5dd77c7ab9e89))
- Upgrade to Storybook 7 ([#1888](https://github.com/ntucker/anansi/issues/1888)) ([547775a](https://github.com/ntucker/anansi/commit/547775a26fcf27ceaffb522de7e941afd0b091b7))

### [14.3.7](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@14.3.6...@anansi/webpack-config@14.3.7) (2023-03-15)

### 📦 Package

- Update babel packages ([#1879](https://github.com/ntucker/anansi/issues/1879)) ([6edf54a](https://github.com/ntucker/anansi/commit/6edf54a08da22a5b092e162b2d5c6a057f7153b8))

### [14.3.6](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@14.3.5...@anansi/webpack-config@14.3.6) (2023-03-13)

### 📦 Package

- Update all non-major dependencies ([#1875](https://github.com/ntucker/anansi/issues/1875)) ([c05360b](https://github.com/ntucker/anansi/commit/c05360bb7a058feb6324d2736fbff5a59bdfa7e0))

### [14.3.5](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@14.3.4...@anansi/webpack-config@14.3.5) (2023-03-09)

### 📦 Package

- Update `mini-css-extract-plugin` to ^2.7.3 ([#1871](https://github.com/ntucker/anansi/issues/1871)) ([f0a3597](https://github.com/ntucker/anansi/commit/f0a3597373848be3267bf9edc6aa9fe9c917a1cd))
- Update `rimraf` to v4.3.1 ([#1870](https://github.com/ntucker/anansi/issues/1870)) ([5dbf9b6](https://github.com/ntucker/anansi/commit/5dbf9b660e42b8105789722ac16ae8fb2f9dc023))
- Update all non-major dependencies ([#1874](https://github.com/ntucker/anansi/issues/1874)) ([42d2d5c](https://github.com/ntucker/anansi/commit/42d2d5c7ed2c73fe79ceabd9c140f25f56766c79))
- Update webpack packages ([#1872](https://github.com/ntucker/anansi/issues/1872)) ([d868841](https://github.com/ntucker/anansi/commit/d868841390c288e99dcd81a130e67dfaaa1df7d8))

### [14.3.4](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@14.3.3...@anansi/webpack-config@14.3.4) (2023-03-05)

### 📦 Package

- Update all non-major dependencies ([#1863](https://github.com/ntucker/anansi/issues/1863)) ([20a34cc](https://github.com/ntucker/anansi/commit/20a34cce18310ac3164d5fdc709367d798df71ab))
- Update all non-major dependencies ([#1865](https://github.com/ntucker/anansi/issues/1865)) ([6592098](https://github.com/ntucker/anansi/commit/6592098fce49bddd5585503a8e52b96cafd4d3cb))

### [14.3.3](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@14.3.2...@anansi/webpack-config@14.3.3) (2023-02-28)

**Note:** Version bump only for package @anansi/webpack-config

### [14.3.2](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@14.3.1...@anansi/webpack-config@14.3.2) (2023-02-28)

**Note:** Version bump only for package @anansi/webpack-config

### [14.3.1](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@14.3.0...@anansi/webpack-config@14.3.1) (2023-02-28)

### 🐛 Bug Fix

- Don't bundle react with commonjs bundles ([941f078](https://github.com/ntucker/anansi/commit/941f0782129bcf6b37c5550b7a2d3e019804bf26))

## [14.3.0](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@14.2.1...@anansi/webpack-config@14.3.0) (2023-02-28)

### 🚀 Features

- We support node 12+ therefore, dynamicImports ([be1a608](https://github.com/ntucker/anansi/commit/be1a60851a54ab6d6d4ddefeb443a990a8512d07))

### 💅 Enhancement

- Remove redundant config ([5d22f59](https://github.com/ntucker/anansi/commit/5d22f595dbb9f772c0425db34633afe00f904c6f))

### [14.2.1](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@14.2.0...@anansi/webpack-config@14.2.1) (2023-02-26)

### 🐛 Bug Fix

- Exclude externals when library option is specified ([c951e51](https://github.com/ntucker/anansi/commit/c951e5131a13f6d14d0981ab9e9fa7f06197a756))

## [14.2.0](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@14.1.5...@anansi/webpack-config@14.2.0) (2023-02-26)

### 🚀 Features

- Add library option ([cb59120](https://github.com/ntucker/anansi/commit/cb59120ba1ce85ebec366e1abb1d2c72002b195d))

### 📦 Package

- Update babel packages ([#1852](https://github.com/ntucker/anansi/issues/1852)) ([cc5d1e5](https://github.com/ntucker/anansi/commit/cc5d1e5b6cca483a1681b844892b5d850669490e))
- Update webpack packages ([#1856](https://github.com/ntucker/anansi/issues/1856)) ([44a06e1](https://github.com/ntucker/anansi/commit/44a06e124fc2cbde08bd6d3a98d3b152365da77d))

### [14.1.5](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@14.1.4...@anansi/webpack-config@14.1.5) (2023-02-14)

### 💅 Enhancement

- Don't mangle class names by default ([a92c53e](https://github.com/ntucker/anansi/commit/a92c53ef4571d5ab9784d1e4852e2247d5fd09fa))

### 📦 Package

- Update `webpack-bundle-analyzer` to ^4.8.0 ([#1849](https://github.com/ntucker/anansi/issues/1849)) ([55be6f2](https://github.com/ntucker/anansi/commit/55be6f2da82ad21a1efcac520c88af7538925e82))

### [14.1.4](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@14.1.3...@anansi/webpack-config@14.1.4) (2023-02-10)

### 🐛 Bug Fix

- Compatibility with ESM exports packages ([#1845](https://github.com/ntucker/anansi/issues/1845)) ([8c21961](https://github.com/ntucker/anansi/commit/8c219613d4c9d5ee58a6813c0556854ad81a573c))

### [14.1.3](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@14.1.2...@anansi/webpack-config@14.1.3) (2023-02-09)

### 💅 Enhancement

- Add support for tsconfig 'nodenext' | 'node16' ([32bd97b](https://github.com/ntucker/anansi/commit/32bd97b7d3b2f9ff0697602a9747927a4fbf7ffc))

### 📦 Package

- Update webpack packages ([#1840](https://github.com/ntucker/anansi/issues/1840)) ([090f00f](https://github.com/ntucker/anansi/commit/090f00f91969eaa1e96401495d4264e0e8bc7a97))

### [14.1.2](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@14.1.1...@anansi/webpack-config@14.1.2) (2023-01-29)

### 📦 Package

- Update `postcss-preset-env` to v8 ([#1829](https://github.com/ntucker/anansi/issues/1829)) ([c3239e6](https://github.com/ntucker/anansi/commit/c3239e619b221138f44d0368fe3f7ab0cc71b9d9))
- Update all non-major dependencies ([#1831](https://github.com/ntucker/anansi/issues/1831)) ([0abe80e](https://github.com/ntucker/anansi/commit/0abe80ef359ee1ca4dd6760e9e39174541208c61))

### [14.1.1](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@14.1.0...@anansi/webpack-config@14.1.1) (2023-01-22)

### 📦 Package

- Update all non-major dependencies ([#1821](https://github.com/ntucker/anansi/issues/1821)) ([c554b53](https://github.com/ntucker/anansi/commit/c554b53d849a4b0135e1a78a69bbf14cd7085e0c))

## [14.1.0](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@14.0.7...@anansi/webpack-config@14.1.0) (2023-01-18)

### 🚀 Features

- Add option `cssExtractOptions` to control MiniCssExtractPlugin ([#1810](https://github.com/ntucker/anansi/issues/1810)) ([15525db](https://github.com/ntucker/anansi/commit/15525dba67f38c719593f4b00b47ea9fcdcfea34))

### 📦 Package

- Update `mkdirp` to v2 ([#1816](https://github.com/ntucker/anansi/issues/1816)) ([7d99bc8](https://github.com/ntucker/anansi/commit/7d99bc827a02696455a97390ea82bdc2ff9cb759))
- Update `rimraf` to v4 ([#1817](https://github.com/ntucker/anansi/issues/1817)) ([1de7e67](https://github.com/ntucker/anansi/commit/1de7e67da2669bfe09f1c7ef5cd1f884dcf6ef60))
- Update all non-major dependencies ([#1808](https://github.com/ntucker/anansi/issues/1808)) ([9db0adf](https://github.com/ntucker/anansi/commit/9db0adf6c856d981cd32f40775b202244b42a763))
- Update linting packages ([#1811](https://github.com/ntucker/anansi/issues/1811)) ([51b95e6](https://github.com/ntucker/anansi/commit/51b95e64a755d64c6bc546602603f5a3fb175b59))

### [14.0.7](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@14.0.6...@anansi/webpack-config@14.0.7) (2023-01-07)

### 📦 Package

- Update webpack packages ([#1806](https://github.com/ntucker/anansi/issues/1806)) ([524c9a4](https://github.com/ntucker/anansi/commit/524c9a4a3a4d5c97eaae91d82180e71963e4cb43))

### [14.0.6](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@14.0.5...@anansi/webpack-config@14.0.6) (2023-01-05)

### 📦 Package

- Update `@babel/core` to v7.20.12 ([#1802](https://github.com/ntucker/anansi/issues/1802)) ([9074ddf](https://github.com/ntucker/anansi/commit/9074ddfad34ef219db99a29ed4941d4da56238c2))
- Update `babel-loader` to v9.1.2 ([#1803](https://github.com/ntucker/anansi/issues/1803)) ([1feb69b](https://github.com/ntucker/anansi/commit/1feb69b2b9a7cfe7d96443b4e56feb1e1807cc99))
- Update all non-major dependencies ([#1801](https://github.com/ntucker/anansi/issues/1801)) ([6fef87d](https://github.com/ntucker/anansi/commit/6fef87df57ddfa1ae278a4e15371bd1326924b2a))

### [14.0.5](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@14.0.4...@anansi/webpack-config@14.0.5) (2022-12-22)

### 📦 Package

- Update babel packages to v7.20.7 ([#1797](https://github.com/ntucker/anansi/issues/1797)) ([fb4e177](https://github.com/ntucker/anansi/commit/fb4e17750bb5cde5b5fb1a7cd8e7b3c508e9bda9))

### [14.0.4](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@14.0.3...@anansi/webpack-config@14.0.4) (2022-12-17)

### 📦 Package

- Update webpack packages ([#1794](https://github.com/ntucker/anansi/issues/1794)) ([9492472](https://github.com/ntucker/anansi/commit/9492472f1f89e2e349dbe7a9586e4133fea0570b))

### [14.0.3](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@14.0.2...@anansi/webpack-config@14.0.3) (2022-12-06)

### 📦 Package

- Update `mini-css-extract-plugin` to ^2.7.2 ([#1789](https://github.com/ntucker/anansi/issues/1789)) ([0070726](https://github.com/ntucker/anansi/commit/0070726d32654b308390e559f2ccd87a90b9f457))
- Update webpack packages ([#1787](https://github.com/ntucker/anansi/issues/1787)) ([d297255](https://github.com/ntucker/anansi/commit/d29725594e94e3f30b7648c62715eb863534261f))

### [14.0.2](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@14.0.1...@anansi/webpack-config@14.0.2) (2022-12-02)

### 💅 Enhancement

- Switch back to @babel/runtime ([5bc1a67](https://github.com/ntucker/anansi/commit/5bc1a67d984d7987540c5b65bac9a6ab5f0e201f))

### [14.0.1](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@14.0.0...@anansi/webpack-config@14.0.1) (2022-12-02)

### 💅 Enhancement

- Use @babel/runtime-corejs3 ([00f0118](https://github.com/ntucker/anansi/commit/00f0118cc713e04465c6eb6f88ea10b14f5cf062))

### 📦 Package

- Update all non-major dependencies ([#1773](https://github.com/ntucker/anansi/issues/1773)) ([cb227d0](https://github.com/ntucker/anansi/commit/cb227d059260700faf2ff9978256cdac5339fd1f))
- Update babel packages to v7.20.5 ([#1776](https://github.com/ntucker/anansi/issues/1776)) ([a231b89](https://github.com/ntucker/anansi/commit/a231b891a77501717db2e0a3ad351d1d9ed55784))
- Update webpack packages ([#1777](https://github.com/ntucker/anansi/issues/1777)) ([cdcd35c](https://github.com/ntucker/anansi/commit/cdcd35c55cc0ecd4b79193496fea26940ffed1ed))
- Update webpack packages ([#1780](https://github.com/ntucker/anansi/issues/1780)) ([cd232aa](https://github.com/ntucker/anansi/commit/cd232aae109d81433107f7ca081b0493d4746a33))

## [14.0.0](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@13.0.27...@anansi/webpack-config@14.0.0) (2022-11-23)

### ⚠ 💥 BREAKING CHANGES

- Install 'sass' package yourself

### 💅 Enhancement

- Don't auto-include sass package ([5a91398](https://github.com/ntucker/anansi/commit/5a91398aa2dcc053c1bd764390d60b3ad68790aa))

### [13.0.27](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@13.0.26...@anansi/webpack-config@13.0.27) (2022-11-17)

### 📦 Package

- Update `mini-css-extract-plugin` to ^2.7.0 ([#1763](https://github.com/ntucker/anansi/issues/1763)) ([fd3a9be](https://github.com/ntucker/anansi/commit/fd3a9bedd1c8827bbe4e494b41c089ef86c7b198))
- Update `webpack-cli` to v5 ([#1718](https://github.com/ntucker/anansi/issues/1718)) ([a1efb72](https://github.com/ntucker/anansi/commit/a1efb72683c3bc43da00502cca9f5a3591784065))

### [13.0.26](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@13.0.25...@anansi/webpack-config@13.0.26) (2022-11-15)

### 📦 Package

- Allow node-sass v8 ([b17c552](https://github.com/ntucker/anansi/commit/b17c5525e2161bcc7ff96bff4381aa4813d9cba5))
- Update `css-loader` to ^6.7.2 ([#1754](https://github.com/ntucker/anansi/issues/1754)) ([3c4a58e](https://github.com/ntucker/anansi/commit/3c4a58ed0eef8e4ae256c1ced60144641d249ebe))
- Update all non-major dependencies ([#1753](https://github.com/ntucker/anansi/issues/1753)) ([82e33a4](https://github.com/ntucker/anansi/commit/82e33a49c0bb63397f6e4ece0fca0b9207f560a6))
- Update all non-major dependencies ([#1758](https://github.com/ntucker/anansi/issues/1758)) ([351d6ac](https://github.com/ntucker/anansi/commit/351d6ac869585cd39b016b94a6c9d39c506f3e66))

### [13.0.25](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@13.0.24...@anansi/webpack-config@13.0.25) (2022-11-10)

### 📦 Package

- Update `@pmmmwh/react-refresh-webpack-plugin` to ^0.5.9 ([#1752](https://github.com/ntucker/anansi/issues/1752)) ([e9ea77b](https://github.com/ntucker/anansi/commit/e9ea77b6c23ba16921194ca30274de67560a68a5))
- Update `sass-loader` to ^13.2.0 ([#1751](https://github.com/ntucker/anansi/issues/1751)) ([6a3aabc](https://github.com/ntucker/anansi/commit/6a3aabcd67a1d3e2270df0858de7e552b0e8b0ff))
- Update webpack packages ([#1747](https://github.com/ntucker/anansi/issues/1747)) ([666c74a](https://github.com/ntucker/anansi/commit/666c74a6b19920293e182526a42b7343dbf25c05))

### [13.0.24](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@13.0.23...@anansi/webpack-config@13.0.24) (2022-11-06)

### 📦 Package

- Update `sass` to ^1.56.0 ([#1737](https://github.com/ntucker/anansi/issues/1737)) ([7b0695d](https://github.com/ntucker/anansi/commit/7b0695daf2134ffcf33eb3b2b2f4b19aedc097c7))
- Update babel packages ([#1736](https://github.com/ntucker/anansi/issues/1736)) ([2ec01f5](https://github.com/ntucker/anansi/commit/2ec01f585dc90f5d366e7d1626a3f8b1cf7b752c))

### [13.0.23](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@13.0.22...@anansi/webpack-config@13.0.23) (2022-11-03)

### 📦 Package

- Update `@svgr/webpack` to ^6.5.1 ([#1729](https://github.com/ntucker/anansi/issues/1729)) ([fd0aff2](https://github.com/ntucker/anansi/commit/fd0aff2bdf5ff48c1ec50f60d628fc81f8ed98fe))
- Update `babel-loader` to v9.0.1 ([#1732](https://github.com/ntucker/anansi/issues/1732)) ([aa3d881](https://github.com/ntucker/anansi/commit/aa3d8814e8066255d2685d1900d0443d16aeb974))
- Update `webpack-stats-plugin` to ^1.1.1 ([#1731](https://github.com/ntucker/anansi/issues/1731)) ([8854904](https://github.com/ntucker/anansi/commit/88549042a3d081398c0ca7b78041b51f4fe088bd))
- Update all non-major dependencies ([#1730](https://github.com/ntucker/anansi/issues/1730)) ([518fab0](https://github.com/ntucker/anansi/commit/518fab0ef935e1783e3d6a3a8573afc98c3fcb72))

### [13.0.22](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@13.0.21...@anansi/webpack-config@13.0.22) (2022-10-27)

### 📦 Package

- Update `babel-loader` to v9 ([#1728](https://github.com/ntucker/anansi/issues/1728)) ([3e663aa](https://github.com/ntucker/anansi/commit/3e663aa897266161a115deaba5fbeca9ec92b341))
- Update `webpack-bundle-analyzer` to ^4.7.0 ([#1726](https://github.com/ntucker/anansi/issues/1726)) ([f2f58af](https://github.com/ntucker/anansi/commit/f2f58af0943dc0043fa2bc48942d25d0e1af5b96))
- Update all non-major dependencies ([#1725](https://github.com/ntucker/anansi/issues/1725)) ([a1fb374](https://github.com/ntucker/anansi/commit/a1fb37430afaf254f97cec452d88c4bb18629a82))

### [13.0.21](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@13.0.20...@anansi/webpack-config@13.0.21) (2022-10-26)

### 📦 Package

- Update all non-major dependencies ([#1722](https://github.com/ntucker/anansi/issues/1722)) ([e80552d](https://github.com/ntucker/anansi/commit/e80552df7463c635935f22a1797dadc72b58f067))
- Update webpack packages ([#1720](https://github.com/ntucker/anansi/issues/1720)) ([d9f4d4a](https://github.com/ntucker/anansi/commit/d9f4d4a7ba3c6e36a888009cb91db62c659b4466))

### [13.0.20](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@13.0.19...@anansi/webpack-config@13.0.20) (2022-10-21)

### 📦 Package

- Update babel packages to v7.19.6 ([#1715](https://github.com/ntucker/anansi/issues/1715)) ([6be2305](https://github.com/ntucker/anansi/commit/6be2305008f4fd7d16dddc2f6b90b88f88372394))
- Update webpack packages ([#1717](https://github.com/ntucker/anansi/issues/1717)) ([f6008ed](https://github.com/ntucker/anansi/commit/f6008ed4a36d6e1718de8cebb57723f47d048894))

### [13.0.19](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@13.0.18...@anansi/webpack-config@13.0.19) (2022-10-19)

### 💅 Enhancement

- Enable terser parallelism in WSL ([#1710](https://github.com/ntucker/anansi/issues/1710)) ([ff8a730](https://github.com/ntucker/anansi/commit/ff8a7303f4488d11b1c770e18032301eb7e35480))

### 🐛 Bug Fix

- Production builds work in node 18 ([#1714](https://github.com/ntucker/anansi/issues/1714)) ([755d3a6](https://github.com/ntucker/anansi/commit/755d3a697bdb6ca786e0c6ee8d6c9e4fa3f2d968))

### 📦 Package

- Update all non-major dependencies ([#1706](https://github.com/ntucker/anansi/issues/1706)) ([34e8025](https://github.com/ntucker/anansi/commit/34e80259fe1452112af2ec5641477e7002e4b9d5))
- Update webpack packages ([#1707](https://github.com/ntucker/anansi/issues/1707)) ([5864e29](https://github.com/ntucker/anansi/commit/5864e291022c59aa14ccd7cd9c91e1a560a35e51))
- Update webpack packages ([#1711](https://github.com/ntucker/anansi/issues/1711)) ([993dc18](https://github.com/ntucker/anansi/commit/993dc18171fe776bed364faa03ae354bcd323c31))

### [13.0.18](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@13.0.17...@anansi/webpack-config@13.0.18) (2022-10-15)

### 📦 Package

- Update all non-major dependencies ([#1700](https://github.com/ntucker/anansi/issues/1700)) ([0fe001b](https://github.com/ntucker/anansi/commit/0fe001bf74d39778bb01d5f3dac33115bfed343e))
- Update webpack packages ([#1705](https://github.com/ntucker/anansi/issues/1705)) ([71ca63f](https://github.com/ntucker/anansi/commit/71ca63ff7be35d0a0ca79e7eca0d851c94226669))

### [13.0.17](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@13.0.16...@anansi/webpack-config@13.0.17) (2022-10-10)

### 📦 Package

- Update `@pmmmwh/react-refresh-webpack-plugin` to ^0.5.8 ([#1693](https://github.com/ntucker/anansi/issues/1693)) ([8048f91](https://github.com/ntucker/anansi/commit/8048f91af28f65772cc104701be8975ae4bed92f))

### [13.0.16](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@13.0.15...@anansi/webpack-config@13.0.16) (2022-10-07)

### 📦 Package

- Update `@svgr/webpack` to ^6.4.0 ([#1687](https://github.com/ntucker/anansi/issues/1687)) ([b395836](https://github.com/ntucker/anansi/commit/b395836e4f69ccbb7ce592d7175066ffa9a95bc6))
- Update all non-major dependencies ([#1685](https://github.com/ntucker/anansi/issues/1685)) ([3ac2591](https://github.com/ntucker/anansi/commit/3ac2591d0cef167fd0a36d0c6d84c6c5d83462fb))
- Update all non-major dependencies ([#1689](https://github.com/ntucker/anansi/issues/1689)) ([1acc72c](https://github.com/ntucker/anansi/commit/1acc72c4028dab8805db6478e96cfcc235a72dfd))
- Update webpack packages ([#1690](https://github.com/ntucker/anansi/issues/1690)) ([fedbbaf](https://github.com/ntucker/anansi/commit/fedbbaf649d136074574cf454685645d5953f8ce))

### [13.0.15](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@13.0.14...@anansi/webpack-config@13.0.15) (2022-09-30)

### 📦 Package

- Update `postcss` to ^8.4.17 ([#1682](https://github.com/ntucker/anansi/issues/1682)) ([39a587e](https://github.com/ntucker/anansi/commit/39a587e99746ca950d14934dd726f8346c58d14a))
- Update webpack packages ([#1679](https://github.com/ntucker/anansi/issues/1679)) ([45c3c3d](https://github.com/ntucker/anansi/commit/45c3c3d33dc121e458678e25d7072aa79725bdd0))

### [13.0.14](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@13.0.13...@anansi/webpack-config@13.0.14) (2022-09-29)

### 📦 Package

- Update babel packages ([#1673](https://github.com/ntucker/anansi/issues/1673)) ([75fe563](https://github.com/ntucker/anansi/commit/75fe563f44777a379845c85201c7d0ef663e940b))

### [13.0.13](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@13.0.12...@anansi/webpack-config@13.0.13) (2022-09-25)

### 📦 Package

- Update all non-major dependencies ([#1664](https://github.com/ntucker/anansi/issues/1664)) ([818cc40](https://github.com/ntucker/anansi/commit/818cc4092187a8c9a08251a5a4e2d34b4b4a3ce6))
- Update all non-major dependencies ([#1671](https://github.com/ntucker/anansi/issues/1671)) ([8a7ae7e](https://github.com/ntucker/anansi/commit/8a7ae7e9798a92ff5e260f1b000fe63abb6478e0))
- Update webpack packages ([#1669](https://github.com/ntucker/anansi/issues/1669)) ([acf6b15](https://github.com/ntucker/anansi/commit/acf6b15d09aab2fed5e778a691a0629b50a52ae7))

### [13.0.12](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@13.0.11...@anansi/webpack-config@13.0.12) (2022-09-17)

### 🐛 Bug Fix

- Add @types/react as optional peerDep ([c30c36c](https://github.com/ntucker/anansi/commit/c30c36c3b024beb54a06576ab00e3d41b2ee1bfc))
- **types:** Update svg types for recent react type deprecations ([cbc3ade](https://github.com/ntucker/anansi/commit/cbc3adeaed04042dd2ecb0f9688ad109caff409d))

### 📦 Package

- Update all non-major dependencies ([#1663](https://github.com/ntucker/anansi/issues/1663)) ([dfbf979](https://github.com/ntucker/anansi/commit/dfbf9796cb82bdb62baabc10099eac58c0accc10))

### [13.0.11](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@13.0.10...@anansi/webpack-config@13.0.11) (2022-09-14)

### 📦 Package

- Update babel packages to v7.19.1 ([#1662](https://github.com/ntucker/anansi/issues/1662)) ([28c2a3f](https://github.com/ntucker/anansi/commit/28c2a3f10b72f3474092a8f2fa51318941336d5b))

### [13.0.10](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@13.0.9...@anansi/webpack-config@13.0.10) (2022-09-14)

### 📦 Package

- Update `autoprefixer` to ^10.4.10 ([#1658](https://github.com/ntucker/anansi/issues/1658)) ([fdbb517](https://github.com/ntucker/anansi/commit/fdbb5171a5b5b97a7f3ade8759c8bcbd4ff5410b))
- Update `css-minimizer-webpack-plugin` to ^4.1.0 ([#1653](https://github.com/ntucker/anansi/issues/1653)) ([ca90ac3](https://github.com/ntucker/anansi/commit/ca90ac304ca6ab2abf74be6ee532b812587a66aa))
- Update `webpack-remove-empty-scripts` to v1 ([#1655](https://github.com/ntucker/anansi/issues/1655)) ([bca1eb8](https://github.com/ntucker/anansi/commit/bca1eb8ff81df687075187c18c05fe828218156b))
- Update all non-major dependencies ([#1657](https://github.com/ntucker/anansi/issues/1657)) ([7ba73d3](https://github.com/ntucker/anansi/commit/7ba73d31db314f42157cac0012524b6654f2aaba))

### [13.0.9](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@13.0.8...@anansi/webpack-config@13.0.9) (2022-09-08)

### 📦 Package

- Update all non-major dependencies ([#1646](https://github.com/ntucker/anansi/issues/1646)) ([f6afb7c](https://github.com/ntucker/anansi/commit/f6afb7c2b398ac6741b21bdbe68e9506c9475956))
- Update webpack packages ([#1645](https://github.com/ntucker/anansi/issues/1645)) ([3c5ff7a](https://github.com/ntucker/anansi/commit/3c5ff7a84adebc91cb49a9d259ec8aad5249edf1))

### [13.0.8](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@13.0.7...@anansi/webpack-config@13.0.8) (2022-09-06)

### 📦 Package

- Update `sass` to ^1.54.8 ([#1643](https://github.com/ntucker/anansi/issues/1643)) ([a47733d](https://github.com/ntucker/anansi/commit/a47733d6e3c5212d32cebacd043fe1907403e499))
- Update all non-major dependencies ([#1642](https://github.com/ntucker/anansi/issues/1642)) ([8fc92a0](https://github.com/ntucker/anansi/commit/8fc92a0888bb62b7b534f447faefb5240e7f93e9))
- Update babel packages to v7.19.0 ([#1638](https://github.com/ntucker/anansi/issues/1638)) ([b7438d1](https://github.com/ntucker/anansi/commit/b7438d107b7785aad2f7a336a6121f7a78217b3b))

### [13.0.7](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@13.0.6...@anansi/webpack-config@13.0.7) (2022-08-31)

### 📦 Package

- sass, terser-webpack-plugin ([#1635](https://github.com/ntucker/anansi/issues/1635)) ([26496ce](https://github.com/ntucker/anansi/commit/26496ce4bf362b4e0bdf07cbb000b560282dcfa2))

### [13.0.6](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@13.0.5...@anansi/webpack-config@13.0.6) (2022-08-25)

### 📦 Package

- Update `@babel/core` to v7.18.13 ([#1622](https://github.com/ntucker/anansi/issues/1622)) ([431a2b4](https://github.com/ntucker/anansi/commit/431a2b49453e8937c5f9e376a5f26395117a1d35))
- Update `webpack-bundle-analyzer` to ^4.6.1 ([#1623](https://github.com/ntucker/anansi/issues/1623)) ([718ad5f](https://github.com/ntucker/anansi/commit/718ad5fceb1ef1b577e3978cc09ff0ebf3acbbab))
- Update all non-major dependencies ([#1626](https://github.com/ntucker/anansi/issues/1626)) ([05b1837](https://github.com/ntucker/anansi/commit/05b1837691fd0796ce3141c8535013bdc3996bc3))

### [13.0.5](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@13.0.4...@anansi/webpack-config@13.0.5) (2022-08-21)

### 📦 Package

- sass, pacote ([#1621](https://github.com/ntucker/anansi/issues/1621)) ([668d60d](https://github.com/ntucker/anansi/commit/668d60dc88224acd9ee7c7defca640ebbfc6cf62))
- Update `prettier-eslint-cli` to v7 ([#1620](https://github.com/ntucker/anansi/issues/1620)) ([0adda87](https://github.com/ntucker/anansi/commit/0adda877e3b4d0afa9412bedc57e2babd3aa51d6))
- Update `terser-webpack-plugin` to ^5.3.5 ([#1617](https://github.com/ntucker/anansi/issues/1617)) ([83832f5](https://github.com/ntucker/anansi/commit/83832f564acd2a56e6af90756b28b7c660488539))
- Update `webpack-bundle-analyzer` to ^4.6.0 ([#1618](https://github.com/ntucker/anansi/issues/1618)) ([c1f4f6a](https://github.com/ntucker/anansi/commit/c1f4f6acb3906b4d9ab7d66dc9927f34c08862b0))
- Update all non-major dependencies ([#1616](https://github.com/ntucker/anansi/issues/1616)) ([00e5885](https://github.com/ntucker/anansi/commit/00e588516d58f736f780ac0ef3469c3f69a48360))

### [13.0.4](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@13.0.3...@anansi/webpack-config@13.0.4) (2022-08-13)

### 📦 Package

- Pin dependencies ([#1608](https://github.com/ntucker/anansi/issues/1608)) ([42cd020](https://github.com/ntucker/anansi/commit/42cd020d19ada65f62db0c0f95041acbe0212a50))
- sass, webpack-stats, postcss ([#1611](https://github.com/ntucker/anansi/issues/1611)) ([7c49064](https://github.com/ntucker/anansi/commit/7c49064e6e0364958c2a79252978a97c8c9700b4))
- Update `terser-webpack-plugin` to ^5.3.4 ([#1613](https://github.com/ntucker/anansi/issues/1613)) ([5b78dfb](https://github.com/ntucker/anansi/commit/5b78dfbdad423d0f29aa19640661e771b238f3e8))

### [13.0.3](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@13.0.2...@anansi/webpack-config@13.0.3) (2022-08-04)

### 💅 Enhancement

- Node 16+18 compat + perf improvement ([8608e1d](https://github.com/ntucker/anansi/commit/8608e1d8589fc4cbb158729956255c3dedc81040))

### 📦 Package

- mem-fs-editor, sass ([#1606](https://github.com/ntucker/anansi/issues/1606)) ([5466f13](https://github.com/ntucker/anansi/commit/5466f13e92b808259e51fda6e50fa96bd41df81d))

### [13.0.2](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@13.0.1...@anansi/webpack-config@13.0.2) (2022-08-01)

### 📦 Package

- Update babel packages to v7.18.10 ([#1603](https://github.com/ntucker/anansi/issues/1603)) ([bbaa15c](https://github.com/ntucker/anansi/commit/bbaa15c9e9c1e07479568acfb8e91a6ec4692833))
- Update webpack packages ([#1601](https://github.com/ntucker/anansi/issues/1601)) ([1f909e2](https://github.com/ntucker/anansi/commit/1f909e28641906e3712616a7fa17aed00280ff84))

### [13.0.1](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@13.0.0...@anansi/webpack-config@13.0.1) (2022-07-30)

### 📦 Package

- autoprefixer, yeoman-environment, yeoman-generator ([#1596](https://github.com/ntucker/anansi/issues/1596)) ([79dbc39](https://github.com/ntucker/anansi/commit/79dbc39d66394cf01e7bb8ed656b4a0a5adac2aa))
- Update `style-loader` to v3 ([#1598](https://github.com/ntucker/anansi/issues/1598)) ([c0b2d0d](https://github.com/ntucker/anansi/commit/c0b2d0d3dc421c8109123159d064cf6e5e5b6ec0))
- Update `tsconfig-paths-webpack-plugin` to v4 ([#1595](https://github.com/ntucker/anansi/issues/1595)) ([0f4a50e](https://github.com/ntucker/anansi/commit/0f4a50e96dc98dcbbcd9d23a3969c5749451ab7f))

## [13.0.0](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@12.0.3...@anansi/webpack-config@13.0.0) (2022-07-28)

### ⚠ 💥 BREAKING CHANGES

- Require Linaria 4

Co-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>
Co-authored-by: Nathaniel Tucker <me@ntucker.me>

### 📦 Package

- Update linaria to v4 (major) ([#1591](https://github.com/ntucker/anansi/issues/1591)) ([1aab741](https://github.com/ntucker/anansi/commit/1aab74172d68728db5aa443edc7cdad074cbbf9c))

### [12.0.3](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@12.0.2...@anansi/webpack-config@12.0.3) (2022-07-26)

**Note:** Version bump only for package @anansi/webpack-config

### [12.0.2](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@12.0.1...@anansi/webpack-config@12.0.2) (2022-07-23)

### 📦 Package

- @svgr/webpack, sass, core-js-compat, ts-jest, rest-hooks ([#1588](https://github.com/ntucker/anansi/issues/1588)) ([2fb6d6a](https://github.com/ntucker/anansi/commit/2fb6d6ae39f547689e4d482d935bad06fb80124f))
- Remove critters until it is compatible ([5969f04](https://github.com/ntucker/anansi/commit/5969f04a2d6fcd74d549240faa3acde3d8d876de))

### [12.0.1](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@12.0.0...@anansi/webpack-config@12.0.1) (2022-07-19)

### 📦 Package

- Update babel monorepo to v7.18.9 ([#1583](https://github.com/ntucker/anansi/issues/1583)) ([f49c211](https://github.com/ntucker/anansi/commit/f49c211c633b6bbabdf50e4c8dd62cfd13015e22))

## [12.0.0](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@11.6.8...@anansi/webpack-config@12.0.0) (2022-07-16)

### ⚠ 💥 BREAKING CHANGES

- minimum supported Node.js version is 14.15.0

Co-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>

### 📦 Package

- commander, postcss-loader, readable-stream, ts-jest ([#1581](https://github.com/ntucker/anansi/issues/1581)) ([02e7eb8](https://github.com/ntucker/anansi/commit/02e7eb876e14e8a9ec9d453d4d19e6b5a0c81bee))
- Update `html-loader` to v4 ([#1578](https://github.com/ntucker/anansi/issues/1578)) ([48d8a1c](https://github.com/ntucker/anansi/commit/48d8a1c7180ba65bb5ba47121502d7cb7c035d6c))

### [11.6.8](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@11.6.7...@anansi/webpack-config@11.6.8) (2022-07-08)

### 🐛 Bug Fix

- Allow importing directly from global style dir ([d05106b](https://github.com/ntucker/anansi/commit/d05106bb3f09776a8eb3e6c323f753e1628b3810))

### [11.6.7](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@11.6.6...@anansi/webpack-config@11.6.7) (2022-06-29)

### 📦 Package

- eslint-plugin-prettier, sass-loader ([#1565](https://github.com/ntucker/anansi/issues/1565)) ([981dd8b](https://github.com/ntucker/anansi/commit/981dd8b5f4645d62b05f05bc858d5e64cc5d5ff6))
- eslint-plugin-react, sass-loader ([#1562](https://github.com/ntucker/anansi/issues/1562)) ([809bd03](https://github.com/ntucker/anansi/commit/809bd03ac4e383b2138660c012ff9a1070108584))
- Update babel monorepo to v7.18.6 ([#1566](https://github.com/ntucker/anansi/issues/1566)) ([1634f13](https://github.com/ntucker/anansi/commit/1634f1358de98ba724433ffb462094ad17f88b72))

### [11.6.6](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@11.6.5...@anansi/webpack-config@11.6.6) (2022-06-23)

### 📦 Package

- linaria ([#1558](https://github.com/ntucker/anansi/issues/1558)) ([33b1441](https://github.com/ntucker/anansi/commit/33b144157ba3efe576c59e9f0dc8cb9901d5da0b))
- sass, babel-plugin-ramda, pacote ([#1560](https://github.com/ntucker/anansi/issues/1560)) ([8d959de](https://github.com/ntucker/anansi/commit/8d959def13bb4d185c1617ef2380b61da1024e26))
- Update `readable-stream` to v4 ([#1555](https://github.com/ntucker/anansi/issues/1555)) ([4cfe47d](https://github.com/ntucker/anansi/commit/4cfe47d0b62a3b69e20fc961d65b44f1137f756c))

### [11.6.5](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@11.6.4...@anansi/webpack-config@11.6.5) (2022-06-15)

### 📦 Package

- babel-plugin-ramda, prettier, svgo-loader, webpack-remove-empty-scripts ([#1548](https://github.com/ntucker/anansi/issues/1548)) ([3188449](https://github.com/ntucker/anansi/commit/3188449fa1cb126bd2e97d38f1ad2920b74fd062))
- html-loader, mini-css-extract-plugin ([#1552](https://github.com/ntucker/anansi/issues/1552)) ([45d7b69](https://github.com/ntucker/anansi/commit/45d7b691bf3b68b14567a09cd3f99872ffd48fe9))
- Update babel monorepo to v7.18.5 ([#1545](https://github.com/ntucker/anansi/issues/1545)) ([aaaa8bc](https://github.com/ntucker/anansi/commit/aaaa8bcaa4d9188e9671ee31dc09b7aa9e3ce988))
- Update react monorepo ([#1549](https://github.com/ntucker/anansi/issues/1549)) ([7c06c5b](https://github.com/ntucker/anansi/commit/7c06c5b7056e62bdf24005799a918ecf5da2e41b))

### [11.6.4](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@11.6.3...@anansi/webpack-config@11.6.4) (2022-06-09)

### 📦 Package

- Downgrade linaria until fixed ([1df0b64](https://github.com/ntucker/anansi/commit/1df0b647c9afe08eecc2a3f335fcc811be6c0a8c))
- linaria, postcss-preset-env, ts-jest ([#1532](https://github.com/ntucker/anansi/issues/1532)) ([9bc617f](https://github.com/ntucker/anansi/commit/9bc617f664a1217f6a1553e7dabc44706c013429))
- linaria, sass ([#1537](https://github.com/ntucker/anansi/issues/1537)) ([4e9b77a](https://github.com/ntucker/anansi/commit/4e9b77a51aaafb8d8a4bdcb0791315fff984c423))
- Update all non-major dependencies ([#1531](https://github.com/ntucker/anansi/issues/1531)) ([2677241](https://github.com/ntucker/anansi/commit/26772415c2763f35c1720a08bb4b5417214f20d3))

### [11.6.3](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@11.6.2...@anansi/webpack-config@11.6.3) (2022-05-29)

**Note:** Version bump only for package @anansi/webpack-config

### [11.6.2](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@11.6.1...@anansi/webpack-config@11.6.2) (2022-05-29)

**Note:** Version bump only for package @anansi/webpack-config

### [11.6.1](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@11.6.0...@anansi/webpack-config@11.6.1) (2022-05-28)

### 💅 Enhancement

- Exclude minicssextract for node builds ([1fdd03c](https://github.com/ntucker/anansi/commit/1fdd03c57f05ee5d6eac1e9de9b47052b338864a))

### 🐛 Bug Fix

- Repeat compiles in watchmode ([3a08fcd](https://github.com/ntucker/anansi/commit/3a08fcd0fab3fe258a603854cb43c0cd6660bd51))

## [11.6.0](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@11.5.3...@anansi/webpack-config@11.6.0) (2022-05-28)

### 🚀 Features

- env.entrypath override ([a918d32](https://github.com/ntucker/anansi/commit/a918d3247c22ea00d0e1d5395553752280d32d99))

### 🐛 Bug Fix

- Disable lazyCompilation due to compat issues with SSR ([c5618da](https://github.com/ntucker/anansi/commit/c5618daa1937ef7460aaa6360fefa58bb825bc8c))

### 📦 Package

- Update babel monorepo to v7.18.2 ([#1520](https://github.com/ntucker/anansi/issues/1520)) ([e0fe514](https://github.com/ntucker/anansi/commit/e0fe5142b0c308aff24b86faef6d70084c80691f))

### [11.5.3](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@11.5.2...@anansi/webpack-config@11.5.3) (2022-05-24)

### 📦 Package

- Update all non-major dependencies ([#1517](https://github.com/ntucker/anansi/issues/1517)) ([edc5c30](https://github.com/ntucker/anansi/commit/edc5c3064feda2ca876ad0288e8385e4e3d30a71))

### [11.5.2](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@11.5.1...@anansi/webpack-config@11.5.2) (2022-05-21)

### 🐛 Bug Fix

- Dev compilation in stackblitz ([10f9235](https://github.com/ntucker/anansi/commit/10f9235170276bb3c4f2060100eb6b7bb37fdd6c))

### [11.5.1](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@11.5.0...@anansi/webpack-config@11.5.1) (2022-05-20)

### 💅 Enhancement

- Use lazy-compilation in dev mode for faster build times ([#1513](https://github.com/ntucker/anansi/issues/1513)) ([1dcbf4e](https://github.com/ntucker/anansi/commit/1dcbf4ed3658dc90e192d4c7dd6a1d1f66448474))

### 📦 Package

- Update `css-minimizer-webpack-plugin` to v4 ([#1511](https://github.com/ntucker/anansi/issues/1511)) ([5a685ed](https://github.com/ntucker/anansi/commit/5a685edf69183c42a6838e2216295d6d71f4c33a))
- Update `postcss-loader` to v7 ([#1514](https://github.com/ntucker/anansi/issues/1514)) ([b14857d](https://github.com/ntucker/anansi/commit/b14857d4911f1b38adefe8a0636db007dcf7a702))
- Update `postcss` to ^8.4.14 ([#1509](https://github.com/ntucker/anansi/issues/1509)) ([4c11d2b](https://github.com/ntucker/anansi/commit/4c11d2b36be143846f5a58853fc3f441e9d60dea))
- Update `sass-loader` to v13 ([#1510](https://github.com/ntucker/anansi/issues/1510)) ([d83e0f6](https://github.com/ntucker/anansi/commit/d83e0f605408674277fc43f0f806a3bb131fc2c8))
- Update all non-major dependencies ([#1516](https://github.com/ntucker/anansi/issues/1516)) ([5d3e9c7](https://github.com/ntucker/anansi/commit/5d3e9c7e9dffcd2f3904e2bf2113df704ed18ffb))
- Update babel monorepo ([#1515](https://github.com/ntucker/anansi/issues/1515)) ([9d51b13](https://github.com/ntucker/anansi/commit/9d51b13218a67c17cfef56a1be88ac4af7933d03))

## [11.5.0](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@11.4.3...@anansi/webpack-config@11.5.0) (2022-05-18)

### 🚀 Features

- Add commonjs bundles ([#1508](https://github.com/ntucker/anansi/issues/1508)) ([3f1f5a2](https://github.com/ntucker/anansi/commit/3f1f5a2f881d3e314d9fd08d63607e0c8dbd34d1))
- Support TypeScript 4.7 file extensions ([5fb9037](https://github.com/ntucker/anansi/commit/5fb90375884327cf1e88d320323cd0d7f014b54a))

### [11.4.3](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@11.4.2...@anansi/webpack-config@11.4.3) (2022-05-18)

**Note:** Version bump only for package @anansi/webpack-config

### [11.4.2](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@11.4.1...@anansi/webpack-config@11.4.2) (2022-05-18)

**Note:** Version bump only for package @anansi/webpack-config

### [11.4.1](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@11.4.0...@anansi/webpack-config@11.4.1) (2022-05-18)

### 🐛 Bug Fix

- Server compilation ([d8a1c9a](https://github.com/ntucker/anansi/commit/d8a1c9a05718cde13c99d56dcc79a5cc823fa6bb))

## [11.4.0](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@11.3.12...@anansi/webpack-config@11.4.0) (2022-05-17)

### 🚀 Features

- SSR uses webpack devserver and responds to code changes ([#1504](https://github.com/ntucker/anansi/issues/1504)) ([25803a5](https://github.com/ntucker/anansi/commit/25803a5b49316c7e73846efbe774d5cbe3eb28a3))

### 📦 Package

- Update `@pmmmwh/react-refresh-webpack-plugin` to ^0.5.6 ([#1496](https://github.com/ntucker/anansi/issues/1496)) ([1544fa1](https://github.com/ntucker/anansi/commit/1544fa1233284eed03c9ece0a4edee4dc88769ee))
- Update `prettier-eslint-cli` to v6 ([#1498](https://github.com/ntucker/anansi/issues/1498)) ([8817be1](https://github.com/ntucker/anansi/commit/8817be1b186e4495e8de1a9f3e6d2733d7af5419))
- Update babel monorepo to v7.17.12 ([#1505](https://github.com/ntucker/anansi/issues/1505)) ([cdf449c](https://github.com/ntucker/anansi/commit/cdf449c234da377c6968847a500ef77d7340c5bb))

### [11.3.12](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@11.3.11...@anansi/webpack-config@11.3.12) (2022-05-04)

### 📦 Package

- Update all non-major dependencies ([#1490](https://github.com/ntucker/anansi/issues/1490)) ([c333a59](https://github.com/ntucker/anansi/commit/c333a595dd912e67f64e22b4c4af58e825e75cad))
- Update all non-major dependencies ([#1491](https://github.com/ntucker/anansi/issues/1491)) ([c15a3dd](https://github.com/ntucker/anansi/commit/c15a3dd616e9504cc68cdc299dde9ddabff3237a))

### [11.3.11](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@11.3.10...@anansi/webpack-config@11.3.11) (2022-04-30)

### 💅 Enhancement

- Switch back to mainstream linaria loader ([#1483](https://github.com/ntucker/anansi/issues/1483)) ([7a014fb](https://github.com/ntucker/anansi/commit/7a014fb446c690f79d7d574d20128ad72cd30baa))

### 📦 Package

- Update all non-major dependencies ([#1476](https://github.com/ntucker/anansi/issues/1476)) ([d6d2876](https://github.com/ntucker/anansi/commit/d6d28766edb86d743952caa6779cdae0316820ef))
- Update all non-major dependencies ([#1477](https://github.com/ntucker/anansi/issues/1477)) ([3d7e740](https://github.com/ntucker/anansi/commit/3d7e740bb76abc0bd2a4179a97870134202fc1f6))
- Update all non-major dependencies ([#1480](https://github.com/ntucker/anansi/issues/1480)) ([81a8df7](https://github.com/ntucker/anansi/commit/81a8df726666ea6d6ab83b0eac290d4eb650d24f))
- Update babel monorepo to v7.17.10 ([#1487](https://github.com/ntucker/anansi/issues/1487)) ([4cae6b5](https://github.com/ntucker/anansi/commit/4cae6b50855c2307ba1cf4e7293579d51614f978))
- Update react monorepo ([#1482](https://github.com/ntucker/anansi/issues/1482)) ([6c297e0](https://github.com/ntucker/anansi/commit/6c297e0c43dff82d52309915695b6700b367171c))

### [11.3.10](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@11.3.9...@anansi/webpack-config@11.3.10) (2022-04-22)

### 📦 Package

- Update `babel-loader` to v8.2.5 ([#1473](https://github.com/ntucker/anansi/issues/1473)) ([9c86158](https://github.com/ntucker/anansi/commit/9c86158ef3b3ec2a22f31bbe8bf7db99f5f9193a))
- Update all non-major dependencies ([#1474](https://github.com/ntucker/anansi/issues/1474)) ([0c51250](https://github.com/ntucker/anansi/commit/0c5125030474a72dc4dfa6a50fda76154c1662c9))

### 📝 Documentation

- Improve monorepo configuration example ([3f27ae3](https://github.com/ntucker/anansi/commit/3f27ae36682ac3182e9dfe268d7d26bb34739481))

### [11.3.9](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@11.3.8...@anansi/webpack-config@11.3.9) (2022-04-16)

### 📦 Package

- Update all non-major dependencies ([#1468](https://github.com/ntucker/anansi/issues/1468)) ([9c11a58](https://github.com/ntucker/anansi/commit/9c11a589cb06dbb5b0d9d2fc46899f716bf7a198))
- Update all non-major dependencies ([#1470](https://github.com/ntucker/anansi/issues/1470)) ([7989b53](https://github.com/ntucker/anansi/commit/7989b53c38673e9cda2d2c72be3d3f2193ac81d0))

### [11.3.8](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@11.3.7...@anansi/webpack-config@11.3.8) (2022-04-08)

### 📦 Package

- Update all non-major dependencies ([#1460](https://github.com/ntucker/anansi/issues/1460)) ([0e6a89b](https://github.com/ntucker/anansi/commit/0e6a89b3e988f1d2ed039e36a9e306b2e5c85fa1))
- Update all non-major dependencies ([#1464](https://github.com/ntucker/anansi/issues/1464)) ([70d77dd](https://github.com/ntucker/anansi/commit/70d77dd529ca862cc523d0bf2229354605e9a4ac))
- Update babel monorepo to v7.17.9 ([#1459](https://github.com/ntucker/anansi/issues/1459)) ([57a3221](https://github.com/ntucker/anansi/commit/57a3221e07af845ff732c742af83abc5be3da19e))

### [11.3.7](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@11.3.6...@anansi/webpack-config@11.3.7) (2022-04-04)

### 📦 Package

- Update `@pmmmwh/react-refresh-webpack-plugin` to ^0.5.5 ([#1457](https://github.com/ntucker/anansi/issues/1457)) ([14dcbff](https://github.com/ntucker/anansi/commit/14dcbffafa376670b9a3806d6fdfe6c4d2eeacdd))

### [11.3.6](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@11.3.5...@anansi/webpack-config@11.3.6) (2022-04-02)

### 📦 Package

- Update all non-major dependencies ([#1452](https://github.com/ntucker/anansi/issues/1452)) ([354fb41](https://github.com/ntucker/anansi/commit/354fb41e650d2e7c0af0dd8c368718e790899dfe))
- Update all non-major dependencies ([#1454](https://github.com/ntucker/anansi/issues/1454)) ([9ae28ef](https://github.com/ntucker/anansi/commit/9ae28ef72001b2152c74c581e902bae863ef1426))

### [11.3.5](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@11.3.4...@anansi/webpack-config@11.3.5) (2022-03-30)

### 🐛 Bug Fix

- Storybook works with all cache configs ([a7c419e](https://github.com/ntucker/anansi/commit/a7c419eec92486f4d1369152cb78df04750545c3))

### 📦 Package

- Update `babel-loader` to v8.2.4 ([#1448](https://github.com/ntucker/anansi/issues/1448)) ([ea8659b](https://github.com/ntucker/anansi/commit/ea8659bd18d1677f27d2436cba81076c38d3acdb))
- Update react monorepo ([#1451](https://github.com/ntucker/anansi/issues/1451)) ([890a11f](https://github.com/ntucker/anansi/commit/890a11f8a03e57c69a4bc2202550776222dfa2be))

### [11.3.4](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@11.3.3...@anansi/webpack-config@11.3.4) (2022-03-22)

### 🐛 Bug Fix

- Process css files in .storybook dir ([d806928](https://github.com/ntucker/anansi/commit/d806928f79dcf652e6479a1398289c44814438e9))

### [11.3.3](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@11.3.1...@anansi/webpack-config@11.3.3) (2022-03-20)

### 💅 Enhancement

- Split chunks async-only by default ([36cc19b](https://github.com/ntucker/anansi/commit/36cc19b560933a15927730fab4f9d18aeeb45964))

### 🐛 Bug Fix

- linaria hot-reloading ([3d26586](https://github.com/ntucker/anansi/commit/3d2658681a846297d75991bda4ea153faff2322d))
- Still need resolve options sent to linaria ([3d638cc](https://github.com/ntucker/anansi/commit/3d638ccec1e88d30ce6143a9daa5d6af72fe2aff))

### 📦 Package

- Update `@babel/cli` to v7.17.6 ([#1429](https://github.com/ntucker/anansi/issues/1429)) ([3f210d8](https://github.com/ntucker/anansi/commit/3f210d8cdf73156f119833e1e723e9e35e9fdd7e))
- Update all non-major dependencies ([#1441](https://github.com/ntucker/anansi/issues/1441)) ([b4b7be5](https://github.com/ntucker/anansi/commit/b4b7be5c3ef5c9e5ab870a045942c80b0dc6a4e8))
- Update babel monorepo ([#1442](https://github.com/ntucker/anansi/issues/1442)) ([5939396](https://github.com/ntucker/anansi/commit/59393967c70815608c23daf1e5b2a5b7e000d1b7))

### [11.3.2](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@11.3.1...@anansi/webpack-config@11.3.2) (2022-03-09)

### 🐛 Bug Fix

- linaria hot-reloading ([3d26586](https://github.com/ntucker/anansi/commit/3d2658681a846297d75991bda4ea153faff2322d))
- Still need resolve options sent to linaria ([3d638cc](https://github.com/ntucker/anansi/commit/3d638ccec1e88d30ce6143a9daa5d6af72fe2aff))

### 📦 Package

- Update `@babel/cli` to v7.17.6 ([#1429](https://github.com/ntucker/anansi/issues/1429)) ([3f210d8](https://github.com/ntucker/anansi/commit/3f210d8cdf73156f119833e1e723e9e35e9fdd7e))

### [11.3.1](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@11.3.0...@anansi/webpack-config@11.3.1) (2022-02-28)

### 💅 Enhancement

- Support late process.env.WEBPACK_PUBLIC_PATH setting ([6789637](https://github.com/ntucker/anansi/commit/6789637b91bb61a5afe0ab5b2e65b6ba1248b6ec))

### 🐛 Bug Fix

- Do not include hot reloading in node builds ([9e9f5b3](https://github.com/ntucker/anansi/commit/9e9f5b3cc2511007fe8dee4d1d7b64f001b471b8))
- React SSR Doesn't like the new JSX runtime ([65bb1f1](https://github.com/ntucker/anansi/commit/65bb1f1fbb4cf311847303dd0fe5b613f558fcdc))

## [11.3.0](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@11.2.4...@anansi/webpack-config@11.3.0) (2022-02-21)

### 🚀 Features

- Add router and react-18 demo ([#1425](https://github.com/ntucker/anansi/issues/1425)) ([32e922c](https://github.com/ntucker/anansi/commit/32e922cb48d365128699f84adbcfa1a9d3c3f243))

### 📦 Package

- Update `@babel/core` to v7.17.5 ([#1423](https://github.com/ntucker/anansi/issues/1423)) ([cb23726](https://github.com/ntucker/anansi/commit/cb23726f08ef9e0c630b6176eb768d2da89607ea))

### [11.2.4](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@11.2.3...@anansi/webpack-config@11.2.4) (2022-02-16)

### 💅 Enhancement

- Remove thread-loader ([#1421](https://github.com/ntucker/anansi/issues/1421)) ([b6adba5](https://github.com/ntucker/anansi/commit/b6adba589937800bb0b9140866399715ce59c76a))

### 📦 Package

- Update `@babel/core` to v7.17.4 ([#1420](https://github.com/ntucker/anansi/issues/1420)) ([16864d0](https://github.com/ntucker/anansi/commit/16864d039dafc73b139fe8107b42461e1ca3f314))
- Update `@hot-loader/react-dom` to v17 ([#1417](https://github.com/ntucker/anansi/issues/1417)) ([bb63701](https://github.com/ntucker/anansi/commit/bb6370125d51fbf3eef386554459fae7e74a1a3f))
- Update babel monorepo to v7.17.3 ([#1416](https://github.com/ntucker/anansi/issues/1416)) ([606e69f](https://github.com/ntucker/anansi/commit/606e69f48546f982904f0649def9b6c8adc051e9))

### [11.2.3](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@11.2.2...@anansi/webpack-config@11.2.3) (2022-02-14)

### 💅 Enhancement

- Use yarn2 if corepack is enabled ([53abc42](https://github.com/ntucker/anansi/commit/53abc425e4380a0c9547dc1c4607cc82f4604113))

### [11.2.2](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@11.2.1...@anansi/webpack-config@11.2.2) (2022-02-12)

### 💅 Enhancement

- Graceful fallback to http if cert cannot be found ([f37c13a](https://github.com/ntucker/anansi/commit/f37c13a87ca1ca2de97cedd4b5523296cd3c684e))

### [11.2.1](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@11.2.0...@anansi/webpack-config@11.2.1) (2022-02-12)

### 🐛 Bug Fix

- WEBPACK_CACHE='memory' ([cdc96e1](https://github.com/ntucker/anansi/commit/cdc96e1354bec9bf51e3135fcd937238b8cf0e91))

## [11.2.0](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@11.1.6...@anansi/webpack-config@11.2.0) (2022-02-12)

### 🚀 Features

- WEBPACK_CACHE allows full cache type control ([450349f](https://github.com/ntucker/anansi/commit/450349f652fcb5efd9057f6b2ddc573e0ffa03e8))

### 💅 Enhancement

- Move linaria cache to node_modules/.cache ([60aaad0](https://github.com/ntucker/anansi/commit/60aaad0fe32b37ff220213dc9bf40b4f215ebc53))
- Use default cache directories ([85b20ee](https://github.com/ntucker/anansi/commit/85b20ee21e502c83cf5de4518010e184c59537b5))

### 🐛 Bug Fix

- Support webcontainers like stackblitz ([#1392](https://github.com/ntucker/anansi/issues/1392)) ([a74f0c3](https://github.com/ntucker/anansi/commit/a74f0c35965038ac1d8a232507a1ad50c357fe9d))

### [11.1.6](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@11.1.5...@anansi/webpack-config@11.1.6) (2022-02-11)

### 🐛 Bug Fix

- Add back default extensions explicitly for compatibility with linaria ([c5837cd](https://github.com/ntucker/anansi/commit/c5837cd9dee93663a0099162f3159b2812cca911))
- Linaria uses anansi resolution rules when using JS variables ([16ab5cb](https://github.com/ntucker/anansi/commit/16ab5cb9a91764489082f8b51c026cdc0fa70566))

### [11.1.5](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@11.1.4...@anansi/webpack-config@11.1.5) (2022-02-09)

### 🐛 Bug Fix

- Linaria works with svg urls ([#1388](https://github.com/ntucker/anansi/issues/1388)) ([8d24f56](https://github.com/ntucker/anansi/commit/8d24f562ea5a0bc6401e7e705239fb803db4ac45))
- Make svg naming consistent between svgr and non-svgr ([9828b17](https://github.com/ntucker/anansi/commit/9828b17847c325abf8ec14b14945fffabe2e233e))

### 📦 Package

- bump @babel/runtime from 7.17.0 to 7.17.2 ([#1386](https://github.com/ntucker/anansi/issues/1386)) ([6b2fe59](https://github.com/ntucker/anansi/commit/6b2fe59ac1832c099285a896386e7ab9c5daff3f))

### [11.1.4](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@11.1.3...@anansi/webpack-config@11.1.4) (2022-02-07)

### 📦 Package

- @linaria/webpack5-loader to beta.17 ([#1374](https://github.com/ntucker/anansi/issues/1374)) ([8665ff0](https://github.com/ntucker/anansi/commit/8665ff049487f3af648ce14dc26fb57164d55cf6))

### [11.1.3](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@11.1.2...@anansi/webpack-config@11.1.3) (2022-02-07)

### 🐛 Bug Fix

- Fixed output name does not work with runtime entry ([3ab8c2f](https://github.com/ntucker/anansi/commit/3ab8c2f4f4a94374c0c6e3225127fd5a08bc8e0e))

### [11.1.2](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@11.1.1...@anansi/webpack-config@11.1.2) (2022-02-07)

### 🐛 Bug Fix

- devmode file override ([cbb553d](https://github.com/ntucker/anansi/commit/cbb553d211f77b4836cbc534301e86bb2f455c61))
- Fix https cert path ([87160db](https://github.com/ntucker/anansi/commit/87160dbcb4afbd3f4f0a3ee8ee49889298305dd1))

### [11.1.1](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@11.1.0...@anansi/webpack-config@11.1.1) (2022-02-06)

### 💅 Enhancement

- No longer use deprecated onBeforeSetupMiddleware ([76c630e](https://github.com/ntucker/anansi/commit/76c630e75e94b3cd76b654a58c854ae7994a243f))
- Use http2 when SSL is enabled ([eef2053](https://github.com/ntucker/anansi/commit/eef20534eb01be2215f54463d4ae89f6f17d19f9))

### 🐛 Bug Fix

- Still allow globalStyleDir when sass is disabled ([35ef93e](https://github.com/ntucker/anansi/commit/35ef93e03bad7891a21ac6b047143686b655e965))

## [11.1.0](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@11.0.0...@anansi/webpack-config@11.1.0) (2022-02-06)

### ⚠ 💥 BREAKING CHANGES

- Importing scss file requires including the file
  extension

### 🚀 Features

- Add sassOptions ([#1373](https://github.com/ntucker/anansi/issues/1373)) ([5dd7e5d](https://github.com/ntucker/anansi/commit/5dd7e5d23c06deae9f661f7e2501524e4a93e20f))
- dev-server https config via ENV ([#1372](https://github.com/ntucker/anansi/issues/1372)) ([0c528a2](https://github.com/ntucker/anansi/commit/0c528a2f0f3d6205371b4d019486e47d167843c6))

### 💅 Enhancement

- Expand webpack dev server header allowances ([3c7fe81](https://github.com/ntucker/anansi/commit/3c7fe818e9646eb17170bae7ae28159a3f980c29))
- Ignore watching cache directories ([49676e2](https://github.com/ntucker/anansi/commit/49676e2d6b1a3d3889f36ab4fb26b3fb7340da69))
- Only support TypeScript and default webpack extensions ([#1371](https://github.com/ntucker/anansi/issues/1371)) ([2ca7bd2](https://github.com/ntucker/anansi/commit/2ca7bd2b882914094a9dce036e9e50c0e53b00c9))

### 🐛 Bug Fix

- Some cases of hot reloading broke ([86cbf12](https://github.com/ntucker/anansi/commit/86cbf12287722352f08eed5aafcc108272692257))

## [11.0.0](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@10.0.9...@anansi/webpack-config@11.0.0) (2022-02-06)

### ⚠ 💥 BREAKING CHANGES

- Sass implementation now uses https://github.com/sass/dart-sass

### 🐛 Bug Fix

- Storybook integration (after threadloader update) ([8fd07cd](https://github.com/ntucker/anansi/commit/8fd07cd24be7fafce3dd2f0c04587e173a437073))

### 📦 Package

- Switch from node-sass to dart-sass ([31717cd](https://github.com/ntucker/anansi/commit/31717cd49c128013765286f229b3fe07205f2fbc))

### [10.0.9](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@10.0.8...@anansi/webpack-config@10.0.9) (2022-02-06)

### 💅 Enhancement

- Don't hash files in development ([5c7fea7](https://github.com/ntucker/anansi/commit/5c7fea7a60beb0c5ef6fa69418d9a61de1046cc4))
- Improve rebuilds by keeping entry chunk tiny in devmode ([d73a5c8](https://github.com/ntucker/anansi/commit/d73a5c85d3148bf18c44e14f6703eced602e611d))
- Improve worker pool performance due to node-sass bug ([c00ffe3](https://github.com/ntucker/anansi/commit/c00ffe39f6d030c9963e973285bf12fbacc6571d))
- Remove more expensive webpack operations in devmode ([f23b763](https://github.com/ntucker/anansi/commit/f23b763604a89d019a6e17d820fc67ff6c2a5af0))
- Remove pathinfo in dev mode to reduce GC pressure ([1162713](https://github.com/ntucker/anansi/commit/11627132f4b3e02163e25a3dda3165e254f3fbe7))
- Speed up incrmeental builds ([86f4c34](https://github.com/ntucker/anansi/commit/86f4c34763f2a7d443da4f7a66b656fd1852f7ed))

### [10.0.8](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@10.0.7...@anansi/webpack-config@10.0.8) (2022-02-05)

### 🐛 Bug Fix

- Include error overlay so newer buggy version isn't used ([c372399](https://github.com/ntucker/anansi/commit/c37239911d6618b4ea386956fa754a412012370e))

### 📦 Package

- bump postcss-preset-env from 7.3.0 to 7.3.1 ([#1367](https://github.com/ntucker/anansi/issues/1367)) ([b629e08](https://github.com/ntucker/anansi/commit/b629e083faa4618086c8efd746cb05509782ba17))

### [10.0.7](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@10.0.6...@anansi/webpack-config@10.0.7) (2022-02-03)

**Note:** Version bump only for package @anansi/webpack-config

### [10.0.6](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@10.0.5...@anansi/webpack-config@10.0.6) (2022-02-03)

### 🐛 Bug Fix

- Compile error overlay dismiss when hot reload previously already occured ([ab34089](https://github.com/ntucker/anansi/commit/ab340894e5405abebc962587b9470c60928cf2c2))

### 📦 Package

- bump css-loader from 6.5.1 to 6.6.0 ([#1363](https://github.com/ntucker/anansi/issues/1363)) ([7ad4e24](https://github.com/ntucker/anansi/commit/7ad4e24c7beef888bb26a1ed67cf070717a72575))

### [10.0.5](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@10.0.4...@anansi/webpack-config@10.0.5) (2022-02-03)

**Note:** Version bump only for package @anansi/webpack-config

### [10.0.4](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@10.0.3...@anansi/webpack-config@10.0.4) (2022-02-02)

### 🐛 Bug Fix

- Fixed compiler errors should dismiss overlay ([7a07b80](https://github.com/ntucker/anansi/commit/7a07b80997b31d0394c03b96b4575d6e4c4596d8))

### 📦 Package

- bump @svgr/webpack from 6.2.0 to 6.2.1 ([#1349](https://github.com/ntucker/anansi/issues/1349)) ([de0c01d](https://github.com/ntucker/anansi/commit/de0c01dd0f1d689ebfe1fcec594d518b5a6a564c))
- bump core-js from 3.20.3 to 3.21.0 ([#1356](https://github.com/ntucker/anansi/issues/1356)) ([6bee03a](https://github.com/ntucker/anansi/commit/6bee03a5327d8475d0a7d571d5a537fedbd9941c))
- bump postcss from 8.4.5 to 8.4.6 ([#1355](https://github.com/ntucker/anansi/issues/1355)) ([72d8f84](https://github.com/ntucker/anansi/commit/72d8f845b11a3b9f3eb391eb0ee1e5eaf6d39772))
- bump postcss-preset-env from 7.2.3 to 7.3.0 ([#1343](https://github.com/ntucker/anansi/issues/1343)) ([257403d](https://github.com/ntucker/anansi/commit/257403d39e5e6235ab9ae94eccbd8ec971f08903))
- bump terser-webpack-plugin from 5.3.0 to 5.3.1 ([#1350](https://github.com/ntucker/anansi/issues/1350)) ([525a3a8](https://github.com/ntucker/anansi/commit/525a3a864dd3d16a9f316fadf9a57df4ec5ab547))
- bump webpack-remove-empty-scripts from 0.7.2 to 0.7.3 ([#1347](https://github.com/ntucker/anansi/issues/1347)) ([f4ca92d](https://github.com/ntucker/anansi/commit/f4ca92df6e8c27737b218de3439026f3b924345a))

### [10.0.3](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@10.0.2...@anansi/webpack-config@10.0.3) (2022-01-28)

### 📦 Package

- bump markdown-loader from 6.0.0 to 8.0.0 ([#1330](https://github.com/ntucker/anansi/issues/1330)) ([bbc4f95](https://github.com/ntucker/anansi/commit/bbc4f955fb18878d1792cd879f8e4ad10dfc582a))
- bump mini-css-extract-plugin from 2.5.2 to 2.5.3 ([#1318](https://github.com/ntucker/anansi/issues/1318)) ([ebbd190](https://github.com/ntucker/anansi/commit/ebbd190cf16934f6241b772b98790d568a213a87))

### [10.0.2](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@10.0.1...@anansi/webpack-config@10.0.2) (2022-01-21)

### 📦 Package

- bump core-js from 3.20.2 to 3.20.3 ([#1280](https://github.com/ntucker/anansi/issues/1280)) ([31e90e5](https://github.com/ntucker/anansi/commit/31e90e5e5902a3dd1ae177219e54a9c8c97d7e7d))
- bump css-minimizer-webpack-plugin from 3.3.1 to 3.4.1 ([#1293](https://github.com/ntucker/anansi/issues/1293)) ([9f3580e](https://github.com/ntucker/anansi/commit/9f3580e2767b932939ca8c4b1a5443abce9e29c2))
- bump mini-css-extract-plugin from 2.4.6 to 2.4.7 ([#1272](https://github.com/ntucker/anansi/issues/1272)) ([2ea9c58](https://github.com/ntucker/anansi/commit/2ea9c580f166a6b20618480d84276ee43145747b))
- bump mini-css-extract-plugin from 2.5.0 to 2.5.2 ([#1294](https://github.com/ntucker/anansi/issues/1294)) ([e021377](https://github.com/ntucker/anansi/commit/e0213774699229760d9f6e7891ff132fe65271a2))
- bump postcss-preset-env from 7.2.0 to 7.2.3 ([#1269](https://github.com/ntucker/anansi/issues/1269)) ([28e32ec](https://github.com/ntucker/anansi/commit/28e32ec5e5cbf9c3bca56fc579a8c3cf00d0ad99))
- bump ramda from 0.27.2 to 0.28.0 ([#1291](https://github.com/ntucker/anansi/issues/1291)) ([ea99455](https://github.com/ntucker/anansi/commit/ea99455ab0df2bc76454d32071f5d22216113ddb))
- mini-css-extract-plugin, ts-jest, rollup ([#1277](https://github.com/ntucker/anansi/issues/1277)) ([264419a](https://github.com/ntucker/anansi/commit/264419aa034985a17e8bacfaa9ca87c57102a087))

### [10.0.1](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@10.0.0...@anansi/webpack-config@10.0.1) (2022-01-12)

### 📦 Package

- bump @svgr/webpack from 6.1.2 to 6.2.0 ([#1257](https://github.com/ntucker/anansi/issues/1257)) ([d9ce524](https://github.com/ntucker/anansi/commit/d9ce5247dee4e4406000af4641fdbac6ab540fb8))
- bump autoprefixer from 10.4.1 to 10.4.2 ([#1245](https://github.com/ntucker/anansi/issues/1245)) ([8e0f04f](https://github.com/ntucker/anansi/commit/8e0f04f1cba2612b30deec307ee59717c7ecffb2))
- bump html-loader from 3.0.1 to 3.1.0 ([#1261](https://github.com/ntucker/anansi/issues/1261)) ([25d9ec7](https://github.com/ntucker/anansi/commit/25d9ec78f810e4938333a2599063c0fe26315c7c))
- bump mini-css-extract-plugin from 2.4.5 to 2.4.6 ([#1244](https://github.com/ntucker/anansi/issues/1244)) ([97e7a86](https://github.com/ntucker/anansi/commit/97e7a86804ccb19aa5c299a95e59e83589ffbd5e))
- bump ramda from 0.27.1 to 0.27.2 ([#1263](https://github.com/ntucker/anansi/issues/1263)) ([acb7d00](https://github.com/ntucker/anansi/commit/acb7d0082f1525e467737ebaaed72bd5566f6efe))

## [10.0.0](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@9.3.0...@anansi/webpack-config@10.0.0) (2022-01-06)

### ⚠ 💥 BREAKING CHANGES

- svgr uses SVGO 2 config

Bumps [@svgr/webpack](https://github.com/gregberge/svgr) from 5.5.0 to 6.1.2.

- [Release notes](https://github.com/gregberge/svgr/releases)
- [Changelog](https://github.com/gregberge/svgr/blob/main/CHANGELOG.md)
- [Commits](https://github.com/gregberge/svgr/compare/v5.5.0...v6.1.2)

### 💅 Enhancement

- Improve prod scss extraction ([5b1aee6](https://github.com/ntucker/anansi/commit/5b1aee64df0a7ec8d85197e4da4563aef7d495cf))
- Use fallback instead of alias for node polyfills ([1c4424c](https://github.com/ntucker/anansi/commit/1c4424c06a13e430e4e31b00a67aed91c4984c97))

### 🐛 Bug Fix

- fast refresh stops on needed bail outs ([#1240](https://github.com/ntucker/anansi/issues/1240)) ([864f2ff](https://github.com/ntucker/anansi/commit/864f2ff397ffab3450a83407c1d449abae26e72e))

### 📦 Package

- @linaria/webpack-loader fixed to beta.14 until it is fixed ([a45720c](https://github.com/ntucker/anansi/commit/a45720c30d2e9be1fa829703b901da14c6fc48cb))
- bump @babel/runtime from 7.16.5 to 7.16.7 ([#1220](https://github.com/ntucker/anansi/issues/1220)) ([d787e69](https://github.com/ntucker/anansi/commit/d787e6991287f2563272b8401c5434975595f67c))
- bump @pmmmwh/react-refresh-webpack-plugin from 0.5.3 to 0.5.4 ([#1172](https://github.com/ntucker/anansi/issues/1172)) ([7c43245](https://github.com/ntucker/anansi/commit/7c43245946a9ebe226089b05239c8fa74d395cdd))
- bump @svgr/webpack from 5.5.0 to 6.1.2 ([#1156](https://github.com/ntucker/anansi/issues/1156)) ([79ba411](https://github.com/ntucker/anansi/commit/79ba41174f56dab38e63206050d404331423f061))
- bump autoprefixer from 10.4.0 to 10.4.1 ([#1205](https://github.com/ntucker/anansi/issues/1205)) ([df3e619](https://github.com/ntucker/anansi/commit/df3e619a2472031d6164db5e7f6f9c0f7dc1a451))
- bump core-js from 3.19.1 to 3.20.0 ([#1176](https://github.com/ntucker/anansi/issues/1176)) ([accbfa7](https://github.com/ntucker/anansi/commit/accbfa7c140f9a2a95112a5841cf1a55cdb14246))
- bump core-js from 3.20.0 to 3.20.1 ([#1191](https://github.com/ntucker/anansi/issues/1191)) ([0714c8f](https://github.com/ntucker/anansi/commit/0714c8f0d721b533746b7998cce332ce71404cdf))
- bump core-js from 3.20.1 to 3.20.2 ([#1231](https://github.com/ntucker/anansi/issues/1231)) ([09fa118](https://github.com/ntucker/anansi/commit/09fa1181ea886715052957c88b44044a9afe72dd))
- bump critters-webpack-plugin from 3.0.1 to 3.0.2 ([#1241](https://github.com/ntucker/anansi/issues/1241)) ([e1ba6d4](https://github.com/ntucker/anansi/commit/e1ba6d4cff3eca756ecc0a860adff412aa43be0c))
- bump css-minimizer-webpack-plugin from 3.3.0 to 3.3.1 ([#1180](https://github.com/ntucker/anansi/issues/1180)) ([6a00dbe](https://github.com/ntucker/anansi/commit/6a00dbe27fb63ac4ecfa63511e9a24d1dcbd015c))
- bump node-sass from 6.0.1 to 7.0.0 ([#1177](https://github.com/ntucker/anansi/issues/1177)) ([e44b509](https://github.com/ntucker/anansi/commit/e44b509e2652cb4d67ccee9d92fa9bd025bb08a3))
- bump node-sass from 7.0.0 to 7.0.1 ([#1195](https://github.com/ntucker/anansi/issues/1195)) ([2fb97c8](https://github.com/ntucker/anansi/commit/2fb97c84433ebc9ed2351ce36faf097bd198ed86))
- bump postcss-preset-env from 7.0.2 to 7.1.0 ([#1183](https://github.com/ntucker/anansi/issues/1183)) ([0ca3337](https://github.com/ntucker/anansi/commit/0ca3337ad2936d208e7c2f3ac1eadc1c24d005a3))
- bump postcss-preset-env from 7.1.0 to 7.2.0 ([#1229](https://github.com/ntucker/anansi/issues/1229)) ([a8e98ce](https://github.com/ntucker/anansi/commit/a8e98cee6da855e60b2789061707ce5008026635))
- bump react-dev-utils from 11.0.4 to 12.0.0 ([#1162](https://github.com/ntucker/anansi/issues/1162)) ([3179b63](https://github.com/ntucker/anansi/commit/3179b6348c28eb8d28671075579078bb9c4952e1))
- linaria to 3-beta.17 ([#1159](https://github.com/ntucker/anansi/issues/1159)) ([c808566](https://github.com/ntucker/anansi/commit/c808566061dd004cf74c1fcda028a6d06e143538))

## [9.3.0](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@9.2.0...@anansi/webpack-config@9.3.0) (2021-12-19)

### 🚀 Features

- Storybook 6.4 compatibility ([#1158](https://github.com/ntucker/anansi/issues/1158)) ([dda4247](https://github.com/ntucker/anansi/commit/dda42471bfe43f9511a868f17a7eb594e3180c08))

### 📦 Package

- bump css-minimizer-webpack-plugin from 3.1.4 to 3.2.0 ([#1120](https://github.com/ntucker/anansi/issues/1120)) ([147e874](https://github.com/ntucker/anansi/commit/147e87451cdd28c7a2e5d643451af0751a8c3638))
- bump postcss from 8.3.11 to 8.4.1 ([#1123](https://github.com/ntucker/anansi/issues/1123)) ([480b8fd](https://github.com/ntucker/anansi/commit/480b8fdc77483670ffc48223192b7f2227213dc9))
- bump postcss from 8.4.1 to 8.4.3 ([#1129](https://github.com/ntucker/anansi/issues/1129)) ([8f1f25f](https://github.com/ntucker/anansi/commit/8f1f25f048dc8a2f8e2f0fec9328068df2f2d5e8))
- bump postcss-loader from 6.2.0 to 6.2.1 ([#1128](https://github.com/ntucker/anansi/issues/1128)) ([987ed55](https://github.com/ntucker/anansi/commit/987ed55d6a44e42b53515a98518a40b783e53803))
- css-minimizer-webpack-plugin, sass-loader ([7c3c154](https://github.com/ntucker/anansi/commit/7c3c1549b6c1743deef1e43c1690cb2804617c30))

## [9.2.0](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@9.1.3...@anansi/webpack-config@9.2.0) (2021-11-21)

### 🚀 Features

- Use CrittersPlugin again ([757e38c](https://github.com/ntucker/anansi/commit/757e38c989f6692313239ee42df32ae81d4566db))

### 🐛 Bug Fix

- Prod build css; class properties for modern targets ([637a405](https://github.com/ntucker/anansi/commit/637a405986e2e68a9269278e2c69f227f9096db5))

### 📦 Package

- bump @babel/runtime from 7.15.4 to 7.16.0 ([#1044](https://github.com/ntucker/anansi/issues/1044)) ([7e4e3cd](https://github.com/ntucker/anansi/commit/7e4e3cdcc8896c5c6cf86fe83017d386b3d3d41a))
- bump @babel/runtime from 7.16.0 to 7.16.3 ([#1079](https://github.com/ntucker/anansi/issues/1079)) ([7508841](https://github.com/ntucker/anansi/commit/7508841fadc1df1adf15a0ca055cfe20fc19c9eb))
- bump autoprefixer from 10.3.7 to 10.4.0 ([#1038](https://github.com/ntucker/anansi/issues/1038)) ([6792e5a](https://github.com/ntucker/anansi/commit/6792e5a21ff81c6e5b2abdf2a4833b7dab451b3e))
- bump babel-loader from 8.2.2 to 8.2.3 ([#1018](https://github.com/ntucker/anansi/issues/1018)) ([e24d649](https://github.com/ntucker/anansi/commit/e24d649537ef29360186923991498c885325f57b))
- bump core-js from 3.18.3 to 3.19.0 ([#1030](https://github.com/ntucker/anansi/issues/1030)) ([657795c](https://github.com/ntucker/anansi/commit/657795c1c60bb660940c89b55083b206d903409e))
- bump core-js from 3.19.0 to 3.19.1 ([#1066](https://github.com/ntucker/anansi/issues/1066)) ([f82521f](https://github.com/ntucker/anansi/commit/f82521f16a8e24a69d5885b281d793a6555a190d))
- bump css-loader from 6.4.0 to 6.5.0 ([#1035](https://github.com/ntucker/anansi/issues/1035)) ([78639d9](https://github.com/ntucker/anansi/commit/78639d9e06f6457dd61e1223deb225f23e1d08a8))
- bump css-loader from 6.5.0 to 6.5.1 ([#1069](https://github.com/ntucker/anansi/issues/1069)) ([2ee7415](https://github.com/ntucker/anansi/commit/2ee74151ea0f8ca67420c4aa1185989cc917de2c))
- bump css-minimizer-webpack-plugin from 3.1.1 to 3.1.2 ([#1077](https://github.com/ntucker/anansi/issues/1077)) ([ee5f637](https://github.com/ntucker/anansi/commit/ee5f637da12a65c06d0572c8f4476903917c53bb))
- bump css-minimizer-webpack-plugin from 3.1.2 to 3.1.3 ([#1086](https://github.com/ntucker/anansi/issues/1086)) ([7cd35da](https://github.com/ntucker/anansi/commit/7cd35da119d449d20ade81e79e784217eb9d7efd))
- bump css-minimizer-webpack-plugin from 3.1.3 to 3.1.4 ([#1102](https://github.com/ntucker/anansi/issues/1102)) ([12f244e](https://github.com/ntucker/anansi/commit/12f244e1d5a574d23f077c8d70dde7d301412a47))
- bump html-loader from 2.1.2 to 3.0.0 ([#1020](https://github.com/ntucker/anansi/issues/1020)) ([0b42f85](https://github.com/ntucker/anansi/commit/0b42f85b240fb3e7efc72516e0a4dbfe58e2701a))
- bump html-loader from 3.0.0 to 3.0.1 ([#1067](https://github.com/ntucker/anansi/issues/1067)) ([0cd60c1](https://github.com/ntucker/anansi/commit/0cd60c1c1794b6f383a9579096e0b38805f684d4))
- bump html-webpack-plugin from 5.4.0 to 5.5.0 ([#1028](https://github.com/ntucker/anansi/issues/1028)) ([44881c9](https://github.com/ntucker/anansi/commit/44881c9f0084fe7c31eaef59b7c91f4cc69b15f2))
- bump mini-css-extract-plugin from 2.4.2 to 2.4.3 ([#1016](https://github.com/ntucker/anansi/issues/1016)) ([8b82f2f](https://github.com/ntucker/anansi/commit/8b82f2f28040eed36f98f5eabfd5c192336784dc))
- bump mini-css-extract-plugin from 2.4.3 to 2.4.4 ([#1072](https://github.com/ntucker/anansi/issues/1072)) ([942cc25](https://github.com/ntucker/anansi/commit/942cc25308928bfdd357e4547b1f7be115478475))
- bump mini-css-extract-plugin from 2.4.4 to 2.4.5 ([#1104](https://github.com/ntucker/anansi/issues/1104)) ([5185410](https://github.com/ntucker/anansi/commit/5185410b350a481e1e3d36807951b9df3bbf4a6f))
- bump postcss from 8.3.10 to 8.3.11 ([#1019](https://github.com/ntucker/anansi/issues/1019)) ([fba6b06](https://github.com/ntucker/anansi/commit/fba6b06d0a284d23ca37e329a0f4176ae82ec454))
- bump postcss from 8.3.9 to 8.3.10 ([#1013](https://github.com/ntucker/anansi/issues/1013)) ([ad7ab21](https://github.com/ntucker/anansi/commit/ad7ab2163fa00f344ba3b876111764d2bb60ea9b))
- bump postcss-preset-env from 6.7.0 to 7.0.1 ([#1108](https://github.com/ntucker/anansi/issues/1108)) ([a7f9117](https://github.com/ntucker/anansi/commit/a7f91173c552dd8dc3ad98ae6c9d5709773069af))
- bump sass-loader from 12.2.0 to 12.3.0 ([#1036](https://github.com/ntucker/anansi/issues/1036)) ([5503d91](https://github.com/ntucker/anansi/commit/5503d91fa13686e067d67d6c77b523aae354c8da))
- bump svgo from 2.7.0 to 2.8.0 ([#1065](https://github.com/ntucker/anansi/issues/1065)) ([ecae554](https://github.com/ntucker/anansi/commit/ecae554ab7fc0ffe8f10a331d6b960838c92129d))
- bump tsconfig-paths-webpack-plugin from 3.5.1 to 3.5.2 ([#1093](https://github.com/ntucker/anansi/issues/1093)) ([07b57a8](https://github.com/ntucker/anansi/commit/07b57a83ee5c02dce5033b0e2695c31603e4343d))

### [9.1.3](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@9.1.2...@anansi/webpack-config@9.1.3) (2021-10-19)

**Note:** Version bump only for package @anansi/webpack-config

### [9.1.2](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@9.1.1...@anansi/webpack-config@9.1.2) (2021-10-18)

### 🐛 Bug Fix

- Resolve buffer package ([5521dc6](https://github.com/ntucker/anansi/commit/5521dc66503b1ef69ba39cd22519e5a8a5296b95))

### 📦 Package

- bump html-webpack-plugin from 5.3.2 to 5.4.0 ([#998](https://github.com/ntucker/anansi/issues/998)) ([7891a0a](https://github.com/ntucker/anansi/commit/7891a0a569e90a42051a2e7fee908da896b70552))

### [9.1.1](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@9.1.0...@anansi/webpack-config@9.1.1) (2021-10-14)

### 🐛 Bug Fix

- Worker modules should follow nohash name rules ([53d17ff](https://github.com/ntucker/anansi/commit/53d17ffde35f13c406f24890478f0272a5dd0502))

### 📦 Package

- bump autoprefixer from 10.3.4 to 10.3.5 ([#896](https://github.com/ntucker/anansi/issues/896)) ([9ddc17c](https://github.com/ntucker/anansi/commit/9ddc17c13f19d2065f083c5382a404d6c99e16f2))
- bump autoprefixer from 10.3.5 to 10.3.6 ([#903](https://github.com/ntucker/anansi/issues/903)) ([8cf22a4](https://github.com/ntucker/anansi/commit/8cf22a41839d0226188b1858e8b4c2d151bcf1d9))
- bump autoprefixer from 10.3.6 to 10.3.7 ([#930](https://github.com/ntucker/anansi/issues/930)) ([abec784](https://github.com/ntucker/anansi/commit/abec784908b65444bd100bfe46babb2ac24236b3))
- bump core-js from 3.17.3 to 3.18.0 ([#883](https://github.com/ntucker/anansi/issues/883)) ([8c1f252](https://github.com/ntucker/anansi/commit/8c1f2524d03b37125207e19f737998ed7ed2fa63))
- bump core-js from 3.18.0 to 3.18.1 ([#911](https://github.com/ntucker/anansi/issues/911)) ([7d63887](https://github.com/ntucker/anansi/commit/7d638872481ac01fc3f8c754e98da3fead97d0ea))
- bump core-js from 3.18.1 to 3.18.2 ([#941](https://github.com/ntucker/anansi/issues/941)) ([b52355a](https://github.com/ntucker/anansi/commit/b52355a0f839763cc96621e45d02cbc1225f1728))
- bump core-js from 3.18.2 to 3.18.3 ([#969](https://github.com/ntucker/anansi/issues/969)) ([fc79210](https://github.com/ntucker/anansi/commit/fc79210d1ee7448344dfb231448e533d967ba766))
- bump css-minimizer-webpack-plugin from 3.0.2 to 3.1.0 ([#932](https://github.com/ntucker/anansi/issues/932)) ([fdf07a7](https://github.com/ntucker/anansi/commit/fdf07a7119c5e9fce5bcb880d1c705431cd2a7b1))
- bump css-minimizer-webpack-plugin from 3.1.0 to 3.1.1 ([#939](https://github.com/ntucker/anansi/issues/939)) ([99043cf](https://github.com/ntucker/anansi/commit/99043cf46793c97f6dc1f0fc42caca67efc5ce1e))
- bump mini-css-extract-plugin from 2.3.0 to 2.4.1 ([#940](https://github.com/ntucker/anansi/issues/940)) ([f675c6a](https://github.com/ntucker/anansi/commit/f675c6aacca8ccbae8e2f6fb693febde1d9d4dc8))
- bump mini-css-extract-plugin from 2.4.1 to 2.4.2 ([#960](https://github.com/ntucker/anansi/issues/960)) ([fcd5dcf](https://github.com/ntucker/anansi/commit/fcd5dcf0c9228ee004ec27a740c1b73204f3428c))
- bump postcss from 8.3.6 to 8.3.7 ([#894](https://github.com/ntucker/anansi/issues/894)) ([13d4266](https://github.com/ntucker/anansi/commit/13d42666f4a0647ca43e289d80d655ed8f0526e6))
- bump postcss from 8.3.7 to 8.3.8 ([#901](https://github.com/ntucker/anansi/issues/901)) ([8d62808](https://github.com/ntucker/anansi/commit/8d628082888e32038530f21115a8951ec17890cd))
- bump postcss from 8.3.8 to 8.3.9 ([#935](https://github.com/ntucker/anansi/issues/935)) ([3d4eae9](https://github.com/ntucker/anansi/commit/3d4eae909b5a6aa9ddf6a7972dabb38b4969869b))
- bump postcss-loader from 6.1.1 to 6.2.0 ([#984](https://github.com/ntucker/anansi/issues/984)) ([5b28bb5](https://github.com/ntucker/anansi/commit/5b28bb529fdce208d1d39f270ff87686d01c636a))
- bump sass-loader from 12.1.0 to 12.2.0 ([#980](https://github.com/ntucker/anansi/issues/980)) ([130de56](https://github.com/ntucker/anansi/commit/130de56f2ed8af127452864e7ff9b2f213e2d25d))
- bump svgo from 2.6.1 to 2.7.0 ([#897](https://github.com/ntucker/anansi/issues/897)) ([ddad4ef](https://github.com/ntucker/anansi/commit/ddad4ef3f17e7f880c6445b997c484a417aac465))
- bump webpack-bundle-analyzer from 4.4.2 to 4.5.0 ([#977](https://github.com/ntucker/anansi/issues/977)) ([b795b66](https://github.com/ntucker/anansi/commit/b795b66a7f42e2804f9fa56de758b752db9c53fc))

## [9.1.0](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@9.0.7...@anansi/webpack-config@9.1.0) (2021-09-17)

### 🚀 Features

- Add WEBPACK_NO_CACHE env & vary cache for storybook ([8d69ede](https://github.com/ntucker/anansi/commit/8d69ede556ef9e382cb1a69a1ee6da57febd1354))

### 💅 Enhancement

- Don't compile linaria-cache ([1d578f5](https://github.com/ntucker/anansi/commit/1d578f5556a1427f64c5797ed134ffb99b344123))
- Show errors for children modules ([26a43f1](https://github.com/ntucker/anansi/commit/26a43f1fc48b34c811515cd4cd531182761ea108))
- Use 'oneOf' for loader rules ([bcd7f2d](https://github.com/ntucker/anansi/commit/bcd7f2d60852a658cfd9f4845d067cb218c8c3ac))
- Vary cache by hot reload env ([71f98d9](https://github.com/ntucker/anansi/commit/71f98d96e048b7198a1e1e2d1c1e79acfff7a366))

### 📦 Package

- bump @pmmmwh/react-refresh-webpack-plugin from 0.5.0 to 0.5.1 ([#874](https://github.com/ntucker/anansi/issues/874)) ([68e3e5d](https://github.com/ntucker/anansi/commit/68e3e5dd3093c1a35e291a9b3d89e6ea7c19e5df))
- bump svgo from 2.6.0 to 2.6.1 ([#875](https://github.com/ntucker/anansi/issues/875)) ([2b13cc7](https://github.com/ntucker/anansi/commit/2b13cc7a6e16a8672295ce281be3d9e849518bf8))

### [9.0.7](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@9.0.6...@anansi/webpack-config@9.0.7) (2021-09-15)

### 📦 Package

- @pmmmwh/react-refresh-webpack-plugin 0.5.0 final ([379854c](https://github.com/ntucker/anansi/commit/379854cc360250b7138b2a328e724ee7ed9421d7))
- bump @linaria/webpack-loader from 3.0.0-beta.12 to 3.0.0-beta.13 ([#866](https://github.com/ntucker/anansi/issues/866)) ([9293c7d](https://github.com/ntucker/anansi/commit/9293c7da88c68cf2cf4836b8390778754643c524))
- bump svgo from 2.5.0 to 2.6.0 ([#862](https://github.com/ntucker/anansi/issues/862)) ([2f296f7](https://github.com/ntucker/anansi/commit/2f296f74197809e57c0cec1457cc06a0b47f5361))

### [9.0.6](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@9.0.5...@anansi/webpack-config@9.0.6) (2021-09-11)

### 📦 Package

- bump @babel/runtime from 7.15.3 to 7.15.4 ([#827](https://github.com/ntucker/anansi/issues/827)) ([2ab26b4](https://github.com/ntucker/anansi/commit/2ab26b40eef66b8c9a0c673ff4c0f9703a96a793))
- bump autoprefixer from 10.3.3 to 10.3.4 ([#828](https://github.com/ntucker/anansi/issues/828)) ([c5e4fb4](https://github.com/ntucker/anansi/commit/c5e4fb4eff299c64d9bcebfbf642eee5c16a8f1a))
- bump core-js from 3.17.2 to 3.17.3 ([#850](https://github.com/ntucker/anansi/issues/850)) ([e629c60](https://github.com/ntucker/anansi/commit/e629c6065600283574f16eb26bcdb25aea140dff))
- mini-css-extract-plugin 2.3 ([9cb2808](https://github.com/ntucker/anansi/commit/9cb28088c4392f546b0a2a70aded3a5c4c74417e))

### [9.0.5](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@9.0.4...@anansi/webpack-config@9.0.5) (2021-09-03)

### 📦 Package

- bump core-js from 3.17.1 to 3.17.2 ([#815](https://github.com/ntucker/anansi/issues/815)) ([3d2caa4](https://github.com/ntucker/anansi/commit/3d2caa407bdd707ff932f02312cf858ca623a78d))
- bump terser-webpack-plugin from 5.2.1 to 5.2.2 ([#811](https://github.com/ntucker/anansi/issues/811)) ([582bf01](https://github.com/ntucker/anansi/commit/582bf01d1c378a22564116edfe3abbdb03cfe6b4))

### [9.0.4](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@9.0.3...@anansi/webpack-config@9.0.4) (2021-09-02)

### 💅 Enhancement

- Adding webpack HMR is redundant with current cli ([41b858d](https://github.com/ntucker/anansi/commit/41b858d0058ba940a727382087058765c5624930))

### 📦 Package

- bump clean-webpack-plugin from 4.0.0-alpha.0 to 4.0.0 ([#807](https://github.com/ntucker/anansi/issues/807)) ([2e8cfbd](https://github.com/ntucker/anansi/commit/2e8cfbd61f9b8278d4c9f58347a8d7f6ff077b6a))
- bump core-js from 3.16.4 to 3.17.1 ([#808](https://github.com/ntucker/anansi/issues/808)) ([bad6b91](https://github.com/ntucker/anansi/commit/bad6b9105f043d30b93e25526613a471a981d70e))
- bump mini-css-extract-plugin from 2.2.1 to 2.2.2 ([#806](https://github.com/ntucker/anansi/issues/806)) ([ae60a57](https://github.com/ntucker/anansi/commit/ae60a57e8c76b695f0777585aae4899e873ff581))
- terser-webpack, webpack patch ([6d2f900](https://github.com/ntucker/anansi/commit/6d2f900a8a58dec17f2fc1b8552fb1cc1882559f))

### [9.0.3](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@9.0.2...@anansi/webpack-config@9.0.3) (2021-09-01)

### 📦 Package

- bump @linaria/webpack-loader from 3.0.0-beta.7 to 3.0.0-beta.12 ([#804](https://github.com/ntucker/anansi/issues/804)) ([fd05cc8](https://github.com/ntucker/anansi/commit/fd05cc8e9104a1d9efad22e3cb505c31343c933b))
- bump core-js from 3.16.3 to 3.16.4 ([#797](https://github.com/ntucker/anansi/issues/797)) ([7b93bfb](https://github.com/ntucker/anansi/commit/7b93bfb1eb589116f1733189023adf396f1dd433))
- bump mini-css-extract-plugin from 2.2.0 to 2.2.1 ([#802](https://github.com/ntucker/anansi/issues/802)) ([d4b79b2](https://github.com/ntucker/anansi/commit/d4b79b20300e4f51eec6bafc06e08f4ad59832ad))
- bump svgo from 2.4.0 to 2.5.0 ([#795](https://github.com/ntucker/anansi/issues/795)) ([adbb8a4](https://github.com/ntucker/anansi/commit/adbb8a4f41da95d6653ee23c0ce19d7f650ecb76))

### [9.0.2](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@9.0.1...@anansi/webpack-config@9.0.2) (2021-08-31)

### 📦 Package

- @pmmmwh/react-refresh-webpack-plugin ([2fb8ac1](https://github.com/ntucker/anansi/commit/2fb8ac1e0ef7b62ba31acc222fe7b9d485fb46ae))
- bump autoprefixer from 10.3.2 to 10.3.3 ([#784](https://github.com/ntucker/anansi/issues/784)) ([b2f5a57](https://github.com/ntucker/anansi/commit/b2f5a57130e0966b2096c20916de422b111cb73a))
- bump core-js from 3.16.2 to 3.16.3 ([#776](https://github.com/ntucker/anansi/issues/776)) ([0acf43a](https://github.com/ntucker/anansi/commit/0acf43a582fafd22024b04687433c257729101f5))

### [9.0.1](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@9.0.0...@anansi/webpack-config@9.0.1) (2021-08-24)

### 🐛 Bug Fix

- build-storybook no longer deletes storybook manager ui ([c8b633c](https://github.com/ntucker/anansi/commit/c8b633c0d9cecade53e2f4ea34dddea2a8a7c493))

### 📦 Package

- bump @pmmmwh/react-refresh-webpack-plugin ([#763](https://github.com/ntucker/anansi/issues/763)) ([e12b751](https://github.com/ntucker/anansi/commit/e12b7511b24442c2371c794a9b58247978dfcae6))
- bump autoprefixer from 10.3.1 to 10.3.2 ([#764](https://github.com/ntucker/anansi/issues/764)) ([258705e](https://github.com/ntucker/anansi/commit/258705edee3c15d82d5ce38f2eb8ba24d4601ead))

## [9.0.0](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@8.0.4...@anansi/webpack-config@9.0.0) (2021-08-21)

### ⚠ 💥 BREAKING CHANGES

- Requires webpack-dev-server >=4

Bumps [webpack-dev-server](https://github.com/webpack/webpack-dev-server) from 3.11.2 to 4.0.0.

- [Release notes](https://github.com/webpack/webpack-dev-server/releases)
- [Changelog](https://github.com/webpack/webpack-dev-server/blob/master/CHANGELOG.md)
- [Commits](https://github.com/webpack/webpack-dev-server/compare/v3.11.2...v4.0.0)

### 📦 Package

- bump @pmmmwh/react-refresh-webpack-plugin ([#753](https://github.com/ntucker/anansi/issues/753)) ([2a73cb5](https://github.com/ntucker/anansi/commit/2a73cb5b954add6160dbada05fcd056fe64bf06c))
- bump core-js from 3.16.1 to 3.16.2 ([#749](https://github.com/ntucker/anansi/issues/749)) ([572e776](https://github.com/ntucker/anansi/commit/572e77642408f2aaf761f89117dc4a162360c5ae))
- bump webpack-dev-server from 3.11.2 to 4.0.0 ([#754](https://github.com/ntucker/anansi/issues/754)) ([7f68b5d](https://github.com/ntucker/anansi/commit/7f68b5dc8466b04c5c3f13a1f32dd2660e09546c))

### [8.0.4](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@8.0.3...@anansi/webpack-config@8.0.4) (2021-08-16)

### 📦 Package

- bump @babel/runtime from 7.14.8 to 7.15.3 ([#729](https://github.com/ntucker/anansi/issues/729)) ([2ef12ee](https://github.com/ntucker/anansi/commit/2ef12eeef998bf4ff68b07f9c25035c26ac9acf7))
- bump @pmmmwh/react-refresh-webpack-plugin ([#731](https://github.com/ntucker/anansi/issues/731)) ([804e7b9](https://github.com/ntucker/anansi/commit/804e7b9c77491f0ed08c3c35b7679009b7787802))
- bump core-js from 3.16.0 to 3.16.1 ([#714](https://github.com/ntucker/anansi/issues/714)) ([74b5df0](https://github.com/ntucker/anansi/commit/74b5df0947ba4756972c62db86d6b2ce2dbaf8ec))
- bump svgo from 2.3.1 to 2.4.0 ([#742](https://github.com/ntucker/anansi/issues/742)) ([e7176f8](https://github.com/ntucker/anansi/commit/e7176f884c37aeb406438a63c8b0f7aad6e7617a))

### [8.0.3](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@8.0.2...@anansi/webpack-config@8.0.3) (2021-08-05)

### 📦 Package

- bump core-js from 3.15.2 to 3.16.0 ([#683](https://github.com/ntucker/anansi/issues/683)) ([974f93f](https://github.com/ntucker/anansi/commit/974f93f0169ad194d244da3b0e34fb510d676595))
- bump domain-browser from 4.21.0 to 4.22.0 ([#680](https://github.com/ntucker/anansi/issues/680)) ([4b7c05b](https://github.com/ntucker/anansi/commit/4b7c05bd697ee34f1fe05a9873ede3fe3c7a4f18))
- bump mini-css-extract-plugin from 2.1.0 to 2.2.0 ([#705](https://github.com/ntucker/anansi/issues/705)) ([a71b201](https://github.com/ntucker/anansi/commit/a71b201226f4e164ff535d32aca4b7c2b960cf66))
- rollup, @types/node, domain-browser ([#676](https://github.com/ntucker/anansi/issues/676)) ([46325f2](https://github.com/ntucker/anansi/commit/46325f2b91405378da0b2f259456b37e80b51436))
- sass-resources-loader ([ee5fb74](https://github.com/ntucker/anansi/commit/ee5fb74ede993ac7bec3217797aedddcb810980b))

### [8.0.2](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@8.0.1...@anansi/webpack-config@8.0.2) (2021-07-28)

### 🐛 Bug Fix

- Don't crash if terserOptions is not specified ([d86d2a6](https://github.com/ntucker/anansi/commit/d86d2a6bc0967fc98b138e353f80c31c8633aa16))

### [8.0.1](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@8.0.0...@anansi/webpack-config@8.0.1) (2021-07-28)

### 🐛 Bug Fix

- Allow keep_classnames, keep_fnames overrides ([9ff303f](https://github.com/ntucker/anansi/commit/9ff303f259c0f5560cd7cb6753719042fb154427))

### 📦 Package

- @types/node, domain-browser, mem-fs-editor ([#672](https://github.com/ntucker/anansi/issues/672)) ([fcf453a](https://github.com/ntucker/anansi/commit/fcf453af038180e5f899dda9f79a0ce217b1823a))
- rollup, postcss, ts-jest ([#642](https://github.com/ntucker/anansi/issues/642)) ([35937e1](https://github.com/ntucker/anansi/commit/35937e127ebbe8c40a18e4391deb2d147157a67c))

## [8.0.0](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@7.4.6...@anansi/webpack-config@8.0.0) (2021-07-20)

### ⚠ 💥 BREAKING CHANGES

- cssModuleOptions should conform to https://github.com/webpack-contrib/css-loader/releases/tag/v6.0.0

Bumps [css-loader](https://github.com/webpack-contrib/css-loader) from 5.2.7 to 6.0.0.

- [Release notes](https://github.com/webpack-contrib/css-loader/releases)
- [Changelog](https://github.com/webpack-contrib/css-loader/blob/master/CHANGELOG.md)
- [Commits](https://github.com/webpack-contrib/css-loader/compare/v5.2.7...v6.0.0)

### 📦 Package

- babel patch upgrades ([#637](https://github.com/ntucker/anansi/issues/637)) ([49a9c1a](https://github.com/ntucker/anansi/commit/49a9c1abf724c3d0733f15f15d39fbad8d97be0a))
- bump css-loader from 5.2.7 to 6.0.0 ([#620](https://github.com/ntucker/anansi/issues/620)) ([72b3057](https://github.com/ntucker/anansi/commit/72b305767e8b978c2a69869821c6dec95dc10e59))
- bump css-loader from 6.0.0 to 6.2.0 ([#636](https://github.com/ntucker/anansi/issues/636)) ([c6dd9ee](https://github.com/ntucker/anansi/commit/c6dd9ee32dde8386c6773de72705144a8b261250))

### 📝 Documentation

- Add NO_HOT_RELOAD ([f74b897](https://github.com/ntucker/anansi/commit/f74b897de313573b37eb88ba002e0248217d13b1))

### [7.4.6](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@7.4.5...@anansi/webpack-config@7.4.6) (2021-07-14)

### 📦 Package

- @pmmmwh/react-refresh-webpack-plugin patch ([dae01c2](https://github.com/ntucker/anansi/commit/dae01c20ce576ff9b49c8e415b7b9bc5a90926b4))
- bump autoprefixer from 10.3.0 to 10.3.1 ([#607](https://github.com/ntucker/anansi/issues/607)) ([4282136](https://github.com/ntucker/anansi/commit/428213659628354a322764d8d887aae5253f74cd))
- bump css-loader from 5.2.6 to 5.2.7 ([#612](https://github.com/ntucker/anansi/issues/612)) ([32f9327](https://github.com/ntucker/anansi/commit/32f9327bc8d97c9585a2b418fdee87a8ee8f4603))

### [7.4.5](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@7.4.4...@anansi/webpack-config@7.4.5) (2021-07-12)

### 💅 Enhancement

- Env options accept true or (string or bool) ([8aaabb8](https://github.com/ntucker/anansi/commit/8aaabb800ff00cfedde3b46a0ffe8cd32ee190e9))

### [7.4.4](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@7.4.3...@anansi/webpack-config@7.4.4) (2021-07-11)

### 📦 Package

- autoprefixer, react-refresh-webpack-plugin minor ([e97aa97](https://github.com/ntucker/anansi/commit/e97aa97ea93a60c8923dc7d1fa95185a2f75b0b4))
- bump @types/webpack-bundle-analyzer from 4.4.0 to 4.4.1 ([#560](https://github.com/ntucker/anansi/issues/560)) ([3cdfc18](https://github.com/ntucker/anansi/commit/3cdfc1843f413cb70d8b03c1e74ce9fbe02a4a78))
- bump debug from 4.3.1 to 4.3.2 ([#569](https://github.com/ntucker/anansi/issues/569)) ([43edfb0](https://github.com/ntucker/anansi/commit/43edfb0221026b6deac0a3cb5ce68b2df3f5d9eb))
- bump mini-css-extract-plugin from 2.0.0 to 2.1.0 ([#567](https://github.com/ntucker/anansi/issues/567)) ([41de28e](https://github.com/ntucker/anansi/commit/41de28e5567dbd9057e0f42057e89c8f8601d678))
- bump postcss-loader from 6.1.0 to 6.1.1 ([#550](https://github.com/ntucker/anansi/issues/550)) ([c3b89a1](https://github.com/ntucker/anansi/commit/c3b89a1ff1bbd79ac221505bd64c7e77f98a83c5))

### [7.4.3](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@7.4.2...@anansi/webpack-config@7.4.3) (2021-07-01)

### 📦 Package

- bump core-js from 3.15.1 to 3.15.2 ([#533](https://github.com/ntucker/anansi/issues/533)) ([4a6b4c8](https://github.com/ntucker/anansi/commit/4a6b4c8d9f69e05f10a2fc8f3433290a20b56b82))
- bump mini-css-extract-plugin from 1.6.2 to 2.0.0 ([#547](https://github.com/ntucker/anansi/issues/547)) ([c0125dd](https://github.com/ntucker/anansi/commit/c0125dddaaf67a19f3b97e23043f92cd4f7534da))

### [7.4.2](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@7.4.1...@anansi/webpack-config@7.4.2) (2021-06-29)

### 📦 Package

- bump css-minimizer-webpack-plugin from 3.0.1 to 3.0.2 ([#524](https://github.com/ntucker/anansi/issues/524)) ([328f991](https://github.com/ntucker/anansi/commit/328f991d9e2c3fb03507a9a87a43d2c147d946f2))
- bump mini-css-extract-plugin from 1.6.0 to 1.6.2 ([#527](https://github.com/ntucker/anansi/issues/527)) ([ce71426](https://github.com/ntucker/anansi/commit/ce714263e967f4b1b7f7769161de9f26cb558d4d))
- bump svgo from 2.3.0 to 2.3.1 ([#532](https://github.com/ntucker/anansi/issues/532)) ([669471f](https://github.com/ntucker/anansi/commit/669471f9a196232e8bebf4320efd108b793cdeaa))
- bump terser-webpack-plugin from 5.1.3 to 5.1.4 ([#522](https://github.com/ntucker/anansi/issues/522)) ([961005a](https://github.com/ntucker/anansi/commit/961005a2f58756c2e20b7e1777b23f39cd748234))

### [7.4.1](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@7.4.0...@anansi/webpack-config@7.4.1) (2021-06-25)

### 💅 Enhancement

- Improve babel detection ([#521](https://github.com/ntucker/anansi/issues/521)) ([eb59b70](https://github.com/ntucker/anansi/commit/eb59b700e5649f26da4c9bbd2672046f79d0f8a5))

### 📦 Package

- bump node-sass from 6.0.0 to 6.0.1 ([#519](https://github.com/ntucker/anansi/issues/519)) ([1c8b8ee](https://github.com/ntucker/anansi/commit/1c8b8eee6b889e9ec46e194a890711dabdbf4d96))
- Linaria ([1503c77](https://github.com/ntucker/anansi/commit/1503c7785b2752fe443463b666789a368df5d219))
- Storybook 6.3 ([#516](https://github.com/ntucker/anansi/issues/516)) ([162cefa](https://github.com/ntucker/anansi/commit/162cefa4b098784a1f68709576efa3f34a056d1b))

## [7.4.0](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@7.3.0...@anansi/webpack-config@7.4.0) (2021-06-23)

### 🚀 Features

- Users can choose svgo and node-sass version by installing it themselves ([63344a1](https://github.com/ntucker/anansi/commit/63344a195eefbf472827dd661768f7cb5ede9b55))

### 📦 Package

- bump core-js from 3.14.0 to 3.15.0 ([#500](https://github.com/ntucker/anansi/issues/500)) ([d64f458](https://github.com/ntucker/anansi/commit/d64f458c446f4334a8c00e68c7eab3ac051e907c))
- bump core-js from 3.15.0 to 3.15.1 ([#508](https://github.com/ntucker/anansi/issues/508)) ([cd22706](https://github.com/ntucker/anansi/commit/cd227065ca4f9b0b5228e575b5fea97a6971a28a))
- bump html-webpack-plugin from 5.3.1 to 5.3.2 ([#503](https://github.com/ntucker/anansi/issues/503)) ([1e53f55](https://github.com/ntucker/anansi/commit/1e53f55da95c6e203732d4235803edf1a06d0604))
- bump sass-resources-loader from 2.2.2 to 2.2.3 ([#506](https://github.com/ntucker/anansi/issues/506)) ([f0b772a](https://github.com/ntucker/anansi/commit/f0b772a62d2fecb824092413df0a7d62a90ed3d8))

## [7.3.0](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@7.2.2...@anansi/webpack-config@7.3.0) (2021-06-19)

### 🚀 Features

- Add terserOptions ([4feea82](https://github.com/ntucker/anansi/commit/4feea8263314e8a4fde6e9aeb0970b68a7f20c07))

### 📦 Package

- bump @babel/runtime from 7.14.5 to 7.14.6 ([#474](https://github.com/ntucker/anansi/issues/474)) ([52c95e0](https://github.com/ntucker/anansi/commit/52c95e0f00e3f252087f6d0a0684adfba556a38e))
- bump postcss from 8.3.2 to 8.3.4 ([#476](https://github.com/ntucker/anansi/issues/476)) ([31109ed](https://github.com/ntucker/anansi/commit/31109edc8115384ab0cda677b1c008e9c7fc072f))
- bump postcss from 8.3.4 to 8.3.5 ([#491](https://github.com/ntucker/anansi/issues/491)) ([67a6cc0](https://github.com/ntucker/anansi/commit/67a6cc0277052a35e74a971fcd799661bee91c2c))
- bump sass-resources-loader from 2.2.1 to 2.2.2 ([#489](https://github.com/ntucker/anansi/issues/489)) ([3ad3b4c](https://github.com/ntucker/anansi/commit/3ad3b4cc3ad6300db2ea3dee448d26cdf42f4892))

### [7.2.2](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@7.2.1...@anansi/webpack-config@7.2.2) (2021-06-13)

### 🐛 Bug Fix

- svog added as dependency to ensure correct version imported ([4ff633e](https://github.com/ntucker/anansi/commit/4ff633ef78f2d7e81065b0bdcb4005c6203dce6a))

### [7.2.1](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@7.2.0...@anansi/webpack-config@7.2.1) (2021-06-11)

### 📦 Package

- bump @babel/runtime from 7.14.0 to 7.14.5 ([#459](https://github.com/ntucker/anansi/issues/459)) ([7b2d6c5](https://github.com/ntucker/anansi/commit/7b2d6c5c7a60ea8349540f0f92f467b190576672))
- bump sass-loader from 12.0.0 to 12.1.0 ([#463](https://github.com/ntucker/anansi/issues/463)) ([562b15c](https://github.com/ntucker/anansi/commit/562b15c3bc42918f6cd4852bb04864964ea6cf29))
- postcss, postcss-loader, @babel/eslint-parser ([925bff7](https://github.com/ntucker/anansi/commit/925bff78022744a0d9e01bff6dbafc286d8afb2a))

## [7.2.0](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@7.1.8...@anansi/webpack-config@7.2.0) (2021-06-10)

### 🚀 Features

- Support react 18 ([#449](https://github.com/ntucker/anansi/issues/449)) ([14ec576](https://github.com/ntucker/anansi/commit/14ec57633b76b5c5ed45dff0a716e83fe0fe49dc))

### [7.1.8](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@7.1.7...@anansi/webpack-config@7.1.8) (2021-06-09)

### 🐛 Bug Fix

- Proper defaults for svgr's svgo integration ([4e3e9eb](https://github.com/ntucker/anansi/commit/4e3e9ebd8a0564c6e902ce1c9dca413e6314e3a8))

### 📦 Package

- bump @linaria/webpack-loader from 3.0.0-beta.4 to 3.0.0-beta.6 ([#441](https://github.com/ntucker/anansi/issues/441)) ([f7b7fb0](https://github.com/ntucker/anansi/commit/f7b7fb0eb4595411709743d5a8f531248a934d0b))
- bump @pmmmwh/react-refresh-webpack-plugin ([#429](https://github.com/ntucker/anansi/issues/429)) ([8022b8e](https://github.com/ntucker/anansi/commit/8022b8e1fc920e8ec7b08eb5a10ad78bbf7311b3))
- bump core-js from 3.13.1 to 3.14.0 ([#435](https://github.com/ntucker/anansi/issues/435)) ([88358a3](https://github.com/ntucker/anansi/commit/88358a3dc9208ae93842def510e9a6b8effe921d))

### [7.1.7](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@7.1.6...@anansi/webpack-config@7.1.7) (2021-06-04)

### 🐛 Bug Fix

- SVGR triggers svgo for more context ([#423](https://github.com/ntucker/anansi/issues/423)) ([f18daa3](https://github.com/ntucker/anansi/commit/f18daa38e2e53bd34b7a050772bfd8e6425797e7))

### [7.1.6](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@7.1.5...@anansi/webpack-config@7.1.6) (2021-06-02)

### 📦 Package

- bump sass-loader from 11.1.1 to 12.0.0 ([#415](https://github.com/ntucker/anansi/issues/415)) ([5942114](https://github.com/ntucker/anansi/commit/59421147b92e95a17f7258cd4fc9cc220ae2c061))

### [7.1.5](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@7.1.4...@anansi/webpack-config@7.1.5) (2021-06-02)

### 💅 Enhancement

- Improve compatibility with node packages ([57d457a](https://github.com/ntucker/anansi/commit/57d457a4fdd4dfef9c5410a45bde9c7ac26dd43c))

### 📦 Package

- bump @pmmmwh/react-refresh-webpack-plugin ([#412](https://github.com/ntucker/anansi/issues/412)) ([1ac8350](https://github.com/ntucker/anansi/commit/1ac8350b9487a9b4828790857f9389e24b500add))
- bump css-minimizer-webpack-plugin from 3.0.0 to 3.0.1 ([#402](https://github.com/ntucker/anansi/issues/402)) ([2d9acd3](https://github.com/ntucker/anansi/commit/2d9acd3e02b493e32b2a64ff06308bb734bc8c74))
- bump terser-webpack-plugin from 5.1.2 to 5.1.3 ([#401](https://github.com/ntucker/anansi/issues/401)) ([c1af1ca](https://github.com/ntucker/anansi/commit/c1af1caa55712a58cbd2aedbbf78cd233a8e81b7))

### [7.1.4](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@7.1.3...@anansi/webpack-config@7.1.4) (2021-05-29)

### 💅 Enhancement

- Detect core-js version to support max proposals ([bf1341b](https://github.com/ntucker/anansi/commit/bf1341b748a6d75680da50a24cee1ed1981a7059))

### [7.1.3](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@7.1.2...@anansi/webpack-config@7.1.3) (2021-05-29)

### 💅 Enhancement

- Improve error handler for compile errors ([96e5ddf](https://github.com/ntucker/anansi/commit/96e5ddf4d85b12f92af1427d09cd7e46afb4c538))

### [7.1.2](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@7.1.1...@anansi/webpack-config@7.1.2) (2021-05-29)

**Note:** Version bump only for package @anansi/webpack-config

### [7.1.1](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@7.1.0...@anansi/webpack-config@7.1.1) (2021-05-29)

### 💅 Enhancement

- Disable InlineChunks until nonce is added ([1014c91](https://github.com/ntucker/anansi/commit/1014c910bbf719d414daa9d0f52ffc061fe27726))

### 📦 Package

- @pmmmwh/react-refresh-webpack-plugin 0.5 ([6d38090](https://github.com/ntucker/anansi/commit/6d38090a3b7b47ebf20261e7a05685d08739fee0))

## [7.1.0](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@7.0.5...@anansi/webpack-config@7.1.0) (2021-05-28)

### 🚀 Features

- Add better error overlay ([#392](https://github.com/ntucker/anansi/issues/392)) ([b1a383c](https://github.com/ntucker/anansi/commit/b1a383c1bdac657721470db4742a3db9ce89cfb6))
- NO_HOT_RELOAD to disable hotreloading ([7285017](https://github.com/ntucker/anansi/commit/728501730928918ab3783fd90d66b0774933cc86))

### 💅 Enhancement

- Don't hotreload workers ([50f0966](https://github.com/ntucker/anansi/commit/50f0966e13e1b4af6dec958ce53ec9798001835b))

### [7.0.5](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@7.0.4...@anansi/webpack-config@7.0.5) (2021-05-28)

### 🐛 Bug Fix

- Don't override mode behavior with NODE_ENV ([25f0429](https://github.com/ntucker/anansi/commit/25f0429d91fe7d27bb3cea7a504a4290313e8a74))
- Only disable svgr's svgo in prod when we use our own svgo ([3fc3403](https://github.com/ntucker/anansi/commit/3fc3403a7eb8f38cc68a9cf5579b04c8616f2663))

### 📦 Package

- util patch ([9b9972d](https://github.com/ntucker/anansi/commit/9b9972d26367c6e1e5c9fcbbca33690a1eb49f04))

### [7.0.4](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@7.0.3...@anansi/webpack-config@7.0.4) (2021-05-28)

### 💅 Enhancement

- Add prefixIds svgo plugin ([9887237](https://github.com/ntucker/anansi/commit/988723779c5cf5d45a2a3b0230c5a708806080af))
- Only override NODE_ENV if not already set ([8dafb0b](https://github.com/ntucker/anansi/commit/8dafb0b1388405f02ab45ced605c8c0cc9017e70))
- Use EnvironmentPlugin instead of DefinePlugin ([c24b48a](https://github.com/ntucker/anansi/commit/c24b48afaea83129e5aba6aabb6b6b4e79f0b44a))

### [7.0.3](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@7.0.2...@anansi/webpack-config@7.0.3) (2021-05-28)

### 💅 Enhancement

- css classes don't have hash when testing ([e4b2eec](https://github.com/ntucker/anansi/commit/e4b2eeca7933db659a05cfd426334abdd4c981c9))
- Run svgo in testing to add ids ([2437df7](https://github.com/ntucker/anansi/commit/2437df72ab592600befa04521b5dbb22e0e965ec))

### 📦 Package

- bump autoprefixer from 10.2.5 to 10.2.6 ([#386](https://github.com/ntucker/anansi/issues/386)) ([c315dbb](https://github.com/ntucker/anansi/commit/c315dbbceaf4e6ba45d8da4c8b6c4f030c276ac8))

### [7.0.2](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@7.0.1...@anansi/webpack-config@7.0.2) (2021-05-26)

### 📦 Package

- bump core-js from 3.12.1 to 3.13.0 ([#376](https://github.com/ntucker/anansi/issues/376)) ([c6da6f5](https://github.com/ntucker/anansi/commit/c6da6f50f03ccb4f71cf4d67501f09bc6a541512))

### [7.0.1](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@7.0.0...@anansi/webpack-config@7.0.1) (2021-05-25)

### 📦 Package

- Remove react-dev-utils ([#373](https://github.com/ntucker/anansi/issues/373)) ([5ad50d0](https://github.com/ntucker/anansi/commit/5ad50d0ad25ffa8446c6692b3772e4c7bdd823e9))

## [7.0.0](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@6.8.4...@anansi/webpack-config@7.0.0) (2021-05-22)

### ⚠ 💥 BREAKING CHANGES

- Min node version 12

### 💅 Enhancement

- Enforce node version used in updated packages ([315c93d](https://github.com/ntucker/anansi/commit/315c93de95a6cf1969ac4486f16acd52b41756b6))

### 📦 Package

- clean-webpack-plugin - webpack5 compat ([1ee36e5](https://github.com/ntucker/anansi/commit/1ee36e5d4308f99f9af5c7c516a1f222c2b8d9db))

### 📝 Documentation

- Reorder advanced config ([355cefa](https://github.com/ntucker/anansi/commit/355cefa6f5f50021e2ab67cc1439fe9b1947f561))

### [6.8.4](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@6.8.3...@anansi/webpack-config@6.8.4) (2021-05-22)

### 💅 Enhancement

- Get rid of webpack 5 deprecation problem ([2f84d7b](https://github.com/ntucker/anansi/commit/2f84d7b87ecc1cdd75aefb5530fdb30fcfbcad33))

### 📦 Package

- bump postcss from 8.2.15 to 8.3.0 ([#362](https://github.com/ntucker/anansi/issues/362)) ([6f6667f](https://github.com/ntucker/anansi/commit/6f6667ff1e76fe450671a92b8ab5cd430113875a))

### [6.8.3](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@6.8.2...@anansi/webpack-config@6.8.3) (2021-05-22)

### 📦 Package

- bump css-loader from 5.2.4 to 5.2.5 ([#361](https://github.com/ntucker/anansi/issues/361)) ([b395ec9](https://github.com/ntucker/anansi/commit/b395ec9334f6364876a5340163b3cafbeee330c7))

### [6.8.2](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@6.8.1...@anansi/webpack-config@6.8.2) (2021-05-18)

### 📦 Package

- bump webpack-bundle-analyzer from 4.4.1 to 4.4.2 ([#346](https://github.com/ntucker/anansi/issues/346)) ([b3270c5](https://github.com/ntucker/anansi/commit/b3270c55f53f72388cd03c6937b36c3868ff4cc0))

### [6.8.1](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@6.8.0...@anansi/webpack-config@6.8.1) (2021-05-15)

### 📦 Package

- bump postcss-loader from 5.2.0 to 5.3.0 ([#339](https://github.com/ntucker/anansi/issues/339)) ([208d322](https://github.com/ntucker/anansi/commit/208d322e64576e2fde4f4d9873a1fbaa20cf94c7))

### 📝 Documentation

- Fix ordering of storybook instructions ([25809ca](https://github.com/ntucker/anansi/commit/25809ca78dd50074ea79dbfa3227584d367631c3))

## [6.8.0](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@6.7.7...@anansi/webpack-config@6.8.0) (2021-05-14)

### 🚀 Features

- Add @anansi/jest-preset ([#337](https://github.com/ntucker/anansi/issues/337)) ([a836ec5](https://github.com/ntucker/anansi/commit/a836ec583b61d0afe764a35de88994517d9ff444))

### 📦 Package

- bump css-minimizer-webpack-plugin from 2.0.0 to 3.0.0 ([#326](https://github.com/ntucker/anansi/issues/326)) ([1c787eb](https://github.com/ntucker/anansi/commit/1c787eb0c578572de25130166710d96cee395a37))
- bump sass-loader from 11.1.0 to 11.1.1 ([#335](https://github.com/ntucker/anansi/issues/335)) ([0412c71](https://github.com/ntucker/anansi/commit/0412c7117fe4dc3b7d8e4aedaa568b4ebb9d275d))

### [6.7.7](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@6.7.6...@anansi/webpack-config@6.7.7) (2021-05-12)

**Note:** Version bump only for package @anansi/webpack-config

### [6.7.6](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@6.7.5...@anansi/webpack-config@6.7.6) (2021-05-11)

### 💅 Enhancement

- Watch ignore map files ([1e0346a](https://github.com/ntucker/anansi/commit/1e0346ad97b9d2c7ada3c2659418c3641ebc562a))

### 🐛 Bug Fix

- Infinite loop storybook devmode ([50dc295](https://github.com/ntucker/anansi/commit/50dc295f2c350f90b7ce4ba9eb7481b6d5ec7cf7))
- Storybook build infinite loop ([16d3cf5](https://github.com/ntucker/anansi/commit/16d3cf506641d8a5b65215a0c1c834111ee5a177))

### 📦 Package

- bump core-js from 3.12.0 to 3.12.1 ([#312](https://github.com/ntucker/anansi/issues/312)) ([e8172f2](https://github.com/ntucker/anansi/commit/e8172f2e092dd8b2be1d816461b89b7b3b3c099a))
- bump node-sass from 5.0.0 to 6.0.0 ([#316](https://github.com/ntucker/anansi/issues/316)) ([5f18626](https://github.com/ntucker/anansi/commit/5f186261b81b0a117d2436e3b40d5a4876e3531a))
- bump prettier from 2.2.1 to 2.3.0 ([#314](https://github.com/ntucker/anansi/issues/314)) ([431d113](https://github.com/ntucker/anansi/commit/431d113fca3318b21970447819ccb0bb1cc61121))
- postcss, thread-loader ([463cac6](https://github.com/ntucker/anansi/commit/463cac61da7173739136f35dd99699aaf6e93eb8))
- sass-loader 11.1 ([f299276](https://github.com/ntucker/anansi/commit/f29927653c5db371069fe04c615a1751ac5d61d7))

### [6.7.5](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@6.7.4...@anansi/webpack-config@6.7.5) (2021-05-07)

### 🐛 Bug Fix

- Need polyfills that are included by babel ([471d4ad](https://github.com/ntucker/anansi/commit/471d4ada97f652df5ce5f7886dafd8fedb4b901a))

### [6.7.4](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@6.7.3...@anansi/webpack-config@6.7.4) (2021-05-07)

### 📦 Package

- Bump linaria ([e94a42f](https://github.com/ntucker/anansi/commit/e94a42f981db01ea7a1c06399b3d38d22371707b))
- bump postcss from 8.2.13 to 8.2.14 ([#305](https://github.com/ntucker/anansi/issues/305)) ([bdbd239](https://github.com/ntucker/anansi/commit/bdbd239b897a2a36b01d2c97b09e7150f2150e19))

### [6.7.3](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@6.7.2...@anansi/webpack-config@6.7.3) (2021-05-05)

### 🐛 Bug Fix

- peerDeps ([da1a5a5](https://github.com/ntucker/anansi/commit/da1a5a50c8fbc0f578c3d01b36d89f79cebee3c3))

### [6.7.2](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@6.7.1...@anansi/webpack-config@6.7.2) (2021-05-05)

**Note:** Version bump only for package @anansi/webpack-config

### [6.7.1](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@6.7.0...@anansi/webpack-config@6.7.1) (2021-05-03)

**Note:** Version bump only for package @anansi/webpack-config

## [6.7.0](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@6.6.0...@anansi/webpack-config@6.7.0) (2021-05-03)

### 🚀 Features

- Leaving opening browser up to context of user ([3acbef3](https://github.com/ntucker/anansi/commit/3acbef36776091695d1a483e0bb270d2a10d02ab))

## [6.6.0](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@6.5.6...@anansi/webpack-config@6.6.0) (2021-05-03)

### 🚀 Features

- Add types ([b7968c4](https://github.com/ntucker/anansi/commit/b7968c4e54099dc3c7510a6930b7ab0536bc8130))

### 💅 Enhancement

- peerDep to full release ([6353809](https://github.com/ntucker/anansi/commit/6353809110ecb8f7f2d2413d533289fc7ed51cec))

### [6.5.6](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@6.5.5...@anansi/webpack-config@6.5.6) (2021-05-01)

### 🐛 Bug Fix

- dev-middleware must be v3 for now ([55e030d](https://github.com/ntucker/anansi/commit/55e030dd54622ee0ef17ee16c62c6facea7a5f4e))

### 📝 Documentation

- Add package resolutions to storybook directions ([47bede5](https://github.com/ntucker/anansi/commit/47bede581e36f91d5433a4809aff94cbc86e360e))
- Improve wording ([a28f16e](https://github.com/ntucker/anansi/commit/a28f16edd40c4b95021ae01b637fcb7f9e413bd4))
- More webpack explanations ([abd4336](https://github.com/ntucker/anansi/commit/abd4336a105a10d707b0b21154871ee96724c52f))
- Update style instructions ([168207b](https://github.com/ntucker/anansi/commit/168207bf16b94d3b4a94cadec73ab10dfe5dcb26))

### [6.5.5](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@6.5.4...@anansi/webpack-config@6.5.5) (2021-04-30)

### 🐛 Bug Fix

- Remove unused error overlay plugin as it is incompatible with webpack5 ([a3b6780](https://github.com/ntucker/anansi/commit/a3b67809baccd8f29863b51c53c9a308922d3003))

### [6.5.4](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@6.5.3...@anansi/webpack-config@6.5.4) (2021-04-30)

### 📦 Package

- bump mini-css-extract-plugin from 1.5.1 to 1.6.0 ([#283](https://github.com/ntucker/anansi/issues/283)) ([c1ac1d1](https://github.com/ntucker/anansi/commit/c1ac1d178306600a33824907fbffef4b66a0a460))

### [6.5.3](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@6.5.2...@anansi/webpack-config@6.5.3) (2021-04-29)

### 💅 Enhancement

- Support icss in global style dir ([37b747f](https://github.com/ntucker/anansi/commit/37b747ffbf841f2cdf7a95a0ed859551df38f200))
- Treat .module.scss found in global style folder as css modules ([9db8a7a](https://github.com/ntucker/anansi/commit/9db8a7a86728c639077e96e79746170f5d2a973d))

### [6.5.2](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@6.5.1...@anansi/webpack-config@6.5.2) (2021-04-29)

### 🐛 Bug Fix

- Only add module resolve for globalStyleDir if it is defined ([c3ef706](https://github.com/ntucker/anansi/commit/c3ef70656f02522cce9335a73c7621572e202ba0))

### [6.5.1](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@6.5.0...@anansi/webpack-config@6.5.1) (2021-04-29)

### 💅 Enhancement

- Don't do special publicPath for devmode ([f2c67b7](https://github.com/ntucker/anansi/commit/f2c67b714e855077bd5ed7e3e051164ee2398cca))

### 🐛 Bug Fix

- Avoid recursive watching by moving cache dir out of node_modules ([3e27040](https://github.com/ntucker/anansi/commit/3e270409082b75a622146babf263c96425ed06d8))
- Resolve globalStyleDir ([75e7e9c](https://github.com/ntucker/anansi/commit/75e7e9cd7973b3f081407d919021a400e5bbe863))

### 📦 Package

- bump mini-css-extract-plugin from 1.5.0 to 1.5.1 ([#276](https://github.com/ntucker/anansi/issues/276)) ([70401cb](https://github.com/ntucker/anansi/commit/70401cbf658954460c7c462188e72c98092bd102))

## [6.5.0](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@6.4.1...@anansi/webpack-config@6.5.0) (2021-04-28)

### 🚀 Features

- Add globalStyleDir option ([#272](https://github.com/ntucker/anansi/issues/272)) ([5803312](https://github.com/ntucker/anansi/commit/5803312198bee6fa3e0a75c04dd01bec902dc430))

### 🐛 Bug Fix

- Typo in error message ([0042040](https://github.com/ntucker/anansi/commit/0042040f878491ce69138f56894860503e0ecf74))

### 📝 Documentation

- Document tsconfigPathOptions ([3ba837b](https://github.com/ntucker/anansi/commit/3ba837becaa28d47c30b69f1f8696ebce8f0597f))

### [6.4.1](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@6.4.0...@anansi/webpack-config@6.4.1) (2021-04-27)

### 🐛 Bug Fix

- Include buffer pkg ([eafce6d](https://github.com/ntucker/anansi/commit/eafce6d902e1050572c55c84de32bd6e42c05c9e))

## [6.4.0](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@6.3.5...@anansi/webpack-config@6.4.0) (2021-04-27)

### 🚀 Features

- Add svgrOptions to configure svgr ([d4a6564](https://github.com/ntucker/anansi/commit/d4a6564e0e44fb4ca55f11703ad51898a06c74e8))

### 💅 Enhancement

- Use postcss on [@import](https://github.com/import) from css ([ae40f98](https://github.com/ntucker/anansi/commit/ae40f989930cc5f2cee39b92a0a0231f58966266))

### 📦 Package

- bump postcss from 8.2.12 to 8.2.13 ([#262](https://github.com/ntucker/anansi/issues/262)) ([ae1e860](https://github.com/ntucker/anansi/commit/ae1e86005dda1c8061dd7e9494a92c3fe31ac7a1))

### [6.3.5](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@6.3.4...@anansi/webpack-config@6.3.5) (2021-04-24)

### 📦 Package

- bump postcss from 8.2.10 to 8.2.12 ([#255](https://github.com/ntucker/anansi/issues/255)) ([9913554](https://github.com/ntucker/anansi/commit/9913554da7aa3f9e2f8c51cc2e955bcb0a008f0e))

### [6.3.4](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@6.3.3...@anansi/webpack-config@6.3.4) (2021-04-22)

### 📦 Package

- linaria to beta 3 ([948e9ab](https://github.com/ntucker/anansi/commit/948e9ab20cc741f4526f9235e523ac506509486d))

### [6.3.3](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@6.3.2...@anansi/webpack-config@6.3.3) (2021-04-21)

### 📦 Package

- css-loader, mini-css-extract-plugin ([f5058e2](https://github.com/ntucker/anansi/commit/f5058e27f5bea2668b9447fa0a2e3cb5858a19e5))
- webpack-node-externals major ([c072aba](https://github.com/ntucker/anansi/commit/c072aba9a60e2b52ec659281dfeb699b732f4f7b))

### [6.3.2](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@6.3.1...@anansi/webpack-config@6.3.2) (2021-04-15)

**Note:** Version bump only for package @anansi/webpack-config

### [6.3.1](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@6.3.0...@anansi/webpack-config@6.3.1) (2021-04-15)

### 💅 Enhancement

- Improve chunk naming during analyze and nohash ([df234a7](https://github.com/ntucker/anansi/commit/df234a7788b1ba59b87ba307c0539ea92a9fb2e0))
- Vary webpack cache on browserslist ([9912e5e](https://github.com/ntucker/anansi/commit/9912e5e244d7b6cf5ea8e78c2d33a038912e20ad))

### 📦 Package

- sass-resources-loader ([e79fe8b](https://github.com/ntucker/anansi/commit/e79fe8ba5723472c6e6a950c02b003fa2f93b6c9))

### 📝 Documentation

- Typos in readme ([7e0b4ca](https://github.com/ntucker/anansi/commit/7e0b4ca6ef2a3284a07fe7621175bc0d22660dee))

## [6.3.0](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@6.2.12...@anansi/webpack-config@6.3.0) (2021-04-14)

### 🚀 Features

- Add --env nohash option ([#232](https://github.com/ntucker/anansi/issues/232)) ([71f912c](https://github.com/ntucker/anansi/commit/71f912ca9989d7f823bb7ba7bd6b72d8a4a8a029))

### 📦 Package

- thread-loader, webpack-bundle-analyzer ([bb994f2](https://github.com/ntucker/anansi/commit/bb994f24301c2da5f647e703d0832ded5f4ced1a))

### [6.2.12](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@6.2.11...@anansi/webpack-config@6.2.12) (2021-04-12)

### 📦 Package

- mini-css-extract-plugin ([072e48a](https://github.com/ntucker/anansi/commit/072e48ad8fe9972fdf269ee0918d38fd660d6dad))

### [6.2.11](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@6.2.10...@anansi/webpack-config@6.2.11) (2021-04-11)

### 📦 Package

- Bump linaria to 3-beta.2 ([273b04b](https://github.com/ntucker/anansi/commit/273b04bc49ea2554e0b2b87221edc89aaca2d6e4))
- css-loader, css-minimizer (major), postcss ([be9d829](https://github.com/ntucker/anansi/commit/be9d82952a72e2f7a6a8a7768313b272fa8a2657))

### [6.2.10](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@6.2.9...@anansi/webpack-config@6.2.10) (2021-04-11)

**Note:** Version bump only for package @anansi/webpack-config

### [6.2.9](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@6.2.8...@anansi/webpack-config@6.2.9) (2021-04-06)

**Note:** Version bump only for package @anansi/webpack-config

### [6.2.8](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@6.2.7...@anansi/webpack-config@6.2.8) (2021-04-01)

**Note:** Version bump only for package @anansi/webpack-config

### [6.2.7](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@6.2.6...@anansi/webpack-config@6.2.7) (2021-04-01)

### 📦 Package

- core-js minor ([b1cb302](https://github.com/ntucker/anansi/commit/b1cb3028b3dc5e87f0643b53e1028eb8baff87c6))

### [6.2.6](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@6.2.5...@anansi/webpack-config@6.2.6) (2021-03-29)

**Note:** Version bump only for package @anansi/webpack-config

### [6.2.5](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@6.2.4...@anansi/webpack-config@6.2.5) (2021-03-29)

### 💅 Enhancement

- Invalidate webpack cache based on config version ([80d73ee](https://github.com/ntucker/anansi/commit/80d73ee9b7427af953f78a2859dc3de1d2c4a024))
- Remove extraneous dep ([771a3da](https://github.com/ntucker/anansi/commit/771a3daf211c0eaafcdd851567d8b06c5e3b53c9))
- Webpack 5 recommended config ([037d36f](https://github.com/ntucker/anansi/commit/037d36f6f8dff75fa2a848e32b3925fb7bbb8842))

### 📝 Documentation

- Reorder and make more clear ([c7823e2](https://github.com/ntucker/anansi/commit/c7823e2bbc7b527091ee2649ada08611ee685e27))

### [6.2.4](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@6.2.3...@anansi/webpack-config@6.2.4) (2021-03-28)

### 💅 Enhancement

- Use css-minimizer-webpack-plugin ([3ebe0a3](https://github.com/ntucker/anansi/commit/3ebe0a33553b64eda5e843b853c04ee94210c8fd))

### [6.2.3](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@6.2.2...@anansi/webpack-config@6.2.3) (2021-03-28)

### 🐛 Bug Fix

- readable-stream mapping for current (3.6) version ([77b3c0b](https://github.com/ntucker/anansi/commit/77b3c0badb93c9600aafaad300bc6d7f5e7b7976))
- Storybook resolve.plugins building ([9b8adb6](https://github.com/ntucker/anansi/commit/9b8adb6081800472decad74cdc883805273a25b1))

### 📝 Documentation

- Update project titles ([9e248a4](https://github.com/ntucker/anansi/commit/9e248a4c697f567cd1a92688878c0965f9c95f7c))

### [6.2.2](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@6.2.1...@anansi/webpack-config@6.2.2) (2021-03-28)

### 💅 Enhancement

- Make scripts use more consistent naming ([67d8130](https://github.com/ntucker/anansi/commit/67d8130ca0b135288c1e094728ad50cac8a0903f))

### 🐛 Bug Fix

- Correct peerDep version for storybook ([0e1696d](https://github.com/ntucker/anansi/commit/0e1696d52cd8832869fc1796bae0db1819662502))

### [6.2.1](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@6.2.0...@anansi/webpack-config@6.2.1) (2021-03-28)

### 📝 Documentation

- Note about webpack-cli compatibility ([7f2532f](https://github.com/ntucker/anansi/commit/7f2532fd23e503c5cf01eca13556caf7bc5dc646))
- Update scripts example ([474d26e](https://github.com/ntucker/anansi/commit/474d26ef2119c339c95dc2d7584662519d5f5b83))
- Update tags ([2df65e3](https://github.com/ntucker/anansi/commit/2df65e318ea6e422021188780fb1777a59b37520))

## [6.2.0](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@6.1.6...@anansi/webpack-config@6.2.0) (2021-03-28)

### 🚀 Features

- .html typings ([c038b95](https://github.com/ntucker/anansi/commit/c038b95d55114200d833e090507fd364a3c1d83d))
- Automatic module resolution based on tsconfig ([61bc307](https://github.com/ntucker/anansi/commit/61bc307d0e0fcd8281c54e4913df0a31777636c5))
- Resolve wasm files ([607530b](https://github.com/ntucker/anansi/commit/607530b1043e87038f51f61f77d229cf1774a49f))
- Support .html files ([3591086](https://github.com/ntucker/anansi/commit/35910863e1844da0fed68e9ad56fd3e5286375bb))

### 💅 Enhancement

- More chances to bust babel cache ([44d0bca](https://github.com/ntucker/anansi/commit/44d0bca5e151e75ef5bf36a108b89f4c2678153c))

### [6.1.6](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@6.1.5...@anansi/webpack-config@6.1.6) (2021-03-28)

### 🐛 Bug Fix

- Node builds ([670c297](https://github.com/ntucker/anansi/commit/670c297f5dfddd699863ea5d9a357d500bf9efdf))

### 📦 Package

- css-loader, mini-css-extract-plugin, svgo minor ([c9bfd17](https://github.com/ntucker/anansi/commit/c9bfd1772c6b0a96d888db4dfa03553891323660))

### [6.1.5](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@6.1.4...@anansi/webpack-config@6.1.5) (2021-03-28)

### 💅 Enhancement

- Explicit types inclusion for storybook loaders ([e6077c9](https://github.com/ntucker/anansi/commit/e6077c9e88c3139aaec5c490c03db219617e073a))

### 📦 Package

- readable-stream explicit dep ([17e6635](https://github.com/ntucker/anansi/commit/17e6635864f8606e7b54893114402f2b446af88a))

### 📝 Documentation

- Explain how to work with webpack 4 ([fee5e87](https://github.com/ntucker/anansi/commit/fee5e87337a2289bd6dbc3aeead9785af69669cd))

### [6.1.4](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@6.1.3...@anansi/webpack-config@6.1.4) (2021-03-28)

### 💅 Enhancement

- Improve storybook rules detection to ignore ([96e7028](https://github.com/ntucker/anansi/commit/96e7028f5fcf75bb65182dc94cea20faff800570))

### [6.1.3](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@6.1.2...@anansi/webpack-config@6.1.3) (2021-03-25)

### 🐛 Bug Fix

- Latest storybook config with hoisted node_modules ([77cc13f](https://github.com/ntucker/anansi/commit/77cc13f92d002fd6f6f2798c13768239e39a6f61))

### 📝 Documentation

- Webpack supports only 5 now ([86eca63](https://github.com/ntucker/anansi/commit/86eca6308ab8d9cb11140f337d4d8d0dae43d2a1))

### [6.1.2](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@6.1.1...@anansi/webpack-config@6.1.2) (2021-03-25)

### 🐛 Bug Fix

- Hot reloading in dev mode with dev-server v3 ([e716c9d](https://github.com/ntucker/anansi/commit/e716c9de459f2abdbd4f7642d8496ae50a7b1fb8))

### [6.1.1](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@6.1.0...@anansi/webpack-config@6.1.1) (2021-03-22)

### 💅 Enhancement

- Use default webpack targets (browserslist if found, then web) ([f28d1ed](https://github.com/ntucker/anansi/commit/f28d1edfa646aeebbb0b25270682ae7bcc0e2581))

## [6.1.0](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@6.0.0...@anansi/webpack-config@6.1.0) (2021-03-21)

### 🚀 Features

- Enable linaria out of the box ([#157](https://github.com/ntucker/anansi/issues/157)) ([473ca19](https://github.com/ntucker/anansi/commit/473ca193753a3f0bf26f18717666f2913931ce8a))

### 💅 Enhancement

- Detect apng, cur, ani for PreloadWebpackPlugin ([8c86483](https://github.com/ntucker/anansi/commit/8c8648339014e5dbba1a174e53feabe51f542e2d))
- Handle case where react cannot be imported ([afb0d5a](https://github.com/ntucker/anansi/commit/afb0d5ac55ea98344612dacc3a97473b60867fb0))
- Make process.env more robust ([8b87227](https://github.com/ntucker/anansi/commit/8b8722783a29aad3d1c69b1b88a09ce59c9ee8f2))
- Only predefine process for non-node ([40084ee](https://github.com/ntucker/anansi/commit/40084ee67e99b4148c28611ef888a351a4129e85))
- Use webpack 5 asset modules ([#158](https://github.com/ntucker/anansi/issues/158)) ([06baa85](https://github.com/ntucker/anansi/commit/06baa856a77d7b28737df9a5359b46b5b6bf4f5f))
- Use webpack5 recommendations ([cff4dc7](https://github.com/ntucker/anansi/commit/cff4dc7dd81ed4d5623b9fbe5895038bff7437f9))

## [6.0.0](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@6.0.0-rc.0...@anansi/webpack-config@6.0.0) (2021-03-21)

### 💅 Enhancement

- Remove webpack 4 conditionals ([#156](https://github.com/ntucker/anansi/issues/156)) ([cc0e28b](https://github.com/ntucker/anansi/commit/cc0e28b04bc18ad52ee61a95e9965c97cc41e314))

## [6.0.0-rc.0](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@5.4.1...@anansi/webpack-config@6.0.0-rc.0) (2021-03-21)

### ⚠ 💥 BREAKING CHANGES

- - drop support for webpack 4

* remove ~ prefix in sass imports (should still work without it)

### 📦 Package

- Major webpack plugin upgrades for v5 support ([#75](https://github.com/ntucker/anansi/issues/75)) ([ff04988](https://github.com/ntucker/anansi/commit/ff049881d4a5894af4ceecc88de97c32fd7c5115))

### [5.4.1](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@5.4.0...@anansi/webpack-config@5.4.1) (2021-03-21)

### 🐛 Bug Fix

- No more infinite loop in 6.2 storybook ([19c26db](https://github.com/ntucker/anansi/commit/19c26dbd7512abad5ddb55dd997cb89d132ce997))
- process ENV needed to use node polyfills ([de53ee7](https://github.com/ntucker/anansi/commit/de53ee727d0431b7a8b1f2d99f0997cc1b824be8))

## [5.4.0](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@5.3.0...@anansi/webpack-config@5.4.0) (2021-03-21)

### 🚀 Features

- Support apng, cur, ani files ([48e4087](https://github.com/ntucker/anansi/commit/48e4087270225518450e0ee4533c86e940b11e11))

### 💅 Enhancement

- Simplify issuer regex ([5ebd06f](https://github.com/ntucker/anansi/commit/5ebd06f7c336f6dea0fe6036b9e01d63845e2701))

### 🐛 Bug Fix

- Global css might have side effects ([8d53c9e](https://github.com/ntucker/anansi/commit/8d53c9ed330d9f3217e7b81f320f0cc7ee8aca82))

### 📦 Package

- mini-css-extract-plugin, postcss, svgo patch ([b01a7b8](https://github.com/ntucker/anansi/commit/b01a7b88c1128d55c7e5be3365830973c9082a6a))

## [5.3.0](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@5.2.4...@anansi/webpack-config@5.3.0) (2021-03-08)

### 🚀 Features

- Add svgoOptions to override SVGO optimization ([021d427](https://github.com/ntucker/anansi/commit/021d42700f1efebd1adf6086aff8fec6bec2d730))

### [5.2.4](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@5.2.3...@anansi/webpack-config@5.2.4) (2021-03-06)

### 📦 Package

- SVGO and loader major ([dd7c594](https://github.com/ntucker/anansi/commit/dd7c594f50d25a7e59287d291f4ac23b0bf98972))

### [5.2.3](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@5.2.2...@anansi/webpack-config@5.2.3) (2021-03-04)

**Note:** Version bump only for package @anansi/webpack-config

### [5.2.2](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@5.2.1...@anansi/webpack-config@5.2.2) (2021-02-24)

### 💅 Enhancement

- Remove need for fancy loader resolution ([#110](https://github.com/ntucker/anansi/issues/110)) ([85d7a1c](https://github.com/ntucker/anansi/commit/85d7a1cf12037a919a1738285201e22535a2f28c))

### 🐛 Bug Fix

- Storybook ([9f6d526](https://github.com/ntucker/anansi/commit/9f6d52636e13e224aac024fcddfde00a970e2a71))

### 📦 Package

- mini-css-extract-plugin, react-dev-utils patch ([1959f32](https://github.com/ntucker/anansi/commit/1959f3260c7e7db322c131fead460fd1c6a51ea2))

### [5.2.1](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@5.2.0...@anansi/webpack-config@5.2.1) (2021-02-20)

### 📦 Package

- bump autoprefixer from 10.2.3 to 10.2.4 ([#97](https://github.com/ntucker/anansi/issues/97)) ([123dd86](https://github.com/ntucker/anansi/commit/123dd86167b297fbfcdc7d775aa6cd5bd594cd34))
- bump postcss from 8.2.3 to 8.2.6 ([#93](https://github.com/ntucker/anansi/issues/93)) ([4190b40](https://github.com/ntucker/anansi/commit/4190b405c7bf2f83604dc93b639f4601d638b538))
- bump react-dev-utils from 10.2.1 to 11.0.2 ([#94](https://github.com/ntucker/anansi/issues/94)) ([a38c7c4](https://github.com/ntucker/anansi/commit/a38c7c4aad67fc455d5a52eff0fbb153270422a2))
- bump rimraf from 3.0.0 to 3.0.2 ([#96](https://github.com/ntucker/anansi/issues/96)) ([d3a9f95](https://github.com/ntucker/anansi/commit/d3a9f95c401c72941b0fc2e4dd76a95c4039ab08))

### 📝 Documentation

- Add upgrade guide to changelog ([63128c0](https://github.com/ntucker/anansi/commit/63128c03fc5c71b056c9e7673ecabea6aae7e1e6))

## [5.2.0](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@5.1.14...@anansi/webpack-config@5.2.0) (2021-02-13)

### 🚀 Features

- Option to preload fonts ([#92](https://github.com/ntucker/anansi/issues/92)) ([8976436](https://github.com/ntucker/anansi/commit/8976436466b9627ef2ac370acc7ab105466f9f17))

### 📝 Documentation

- Add htmlOptions to readme ([3231fbd](https://github.com/ntucker/anansi/commit/3231fbde6ea7f793b1bce7be88b12a90180cc111))
- Formatting improvements ([245e59b](https://github.com/ntucker/anansi/commit/245e59b07ee551ba3c80207c176151c13078ee01))

### [5.1.14](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@5.1.13...@anansi/webpack-config@5.1.14) (2021-02-13)

### 💅 Enhancement

- Move NoEmitOnErrorsPlugin to non-deprecated method ([b25bdfb](https://github.com/ntucker/anansi/commit/b25bdfb12b56474a8051467ab57cd201d5c25bb5))

### 📦 Package

- error-overlay-webpack-plugin, mini-css-extract-plugin patch ([89af772](https://github.com/ntucker/anansi/commit/89af772810d2d664ca63f5d24d724b89e3245854))

### 📝 Documentation

- Update linaria instructions ([b0092b8](https://github.com/ntucker/anansi/commit/b0092b8bb0fe9424860387bacdfa5eb02c98458a))

### [5.1.13](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@5.1.12...@anansi/webpack-config@5.1.13) (2021-02-13)

**Note:** Version bump only for package @anansi/webpack-config

### [5.1.12](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@5.1.11...@anansi/webpack-config@5.1.12) (2021-02-13)

### 🐛 Bug Fix

- Include webpack config types ([6d2f0e2](https://github.com/ntucker/anansi/commit/6d2f0e2d3bbeb99ee5fc756c8023e29bd1efc05f))

### [5.1.11](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@5.1.10...@anansi/webpack-config@5.1.11) (2021-02-13)

### 📦 Package

- Bump babel (patch) ([22152c5](https://github.com/ntucker/anansi/commit/22152c51fce5534890a8737fc285a35228ee90ba))
- bump worker-loader from 3.0.7 to 3.0.8 ([#91](https://github.com/ntucker/anansi/issues/91)) ([c260de8](https://github.com/ntucker/anansi/commit/c260de83a85e7085f7e8afe980533428dbbcb152))

### [5.1.10](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@5.1.9...@anansi/webpack-config@5.1.10) (2021-02-05)

### 📦 Package

- bump ramda from 0.26.1 to 0.27.1 ([#78](https://github.com/ntucker/anansi/issues/78)) ([498e327](https://github.com/ntucker/anansi/commit/498e32768f195c8cc3b0e7aa37f24c63739467e4))
- webpack-fix-style-only-entries patch ([4881852](https://github.com/ntucker/anansi/commit/4881852c2e73bd3c12d2c2eacc3ea05c38d20a1b))

### [5.1.9](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@5.1.8...@anansi/webpack-config@5.1.9) (2021-02-03)

**Note:** Version bump only for package @anansi/webpack-config

### [5.1.8](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@5.1.7...@anansi/webpack-config@5.1.8) (2021-01-23)

### 📦 Package

- autoprefixer, html-webpack-plugin, mini-css-extract-plugin, worker-loader ([8dd7bd0](https://github.com/ntucker/anansi/commit/8dd7bd07f3929c1ea0a832cfe682b2700065ef05))

### [5.1.7](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@5.1.6...@anansi/webpack-config@5.1.7) (2021-01-18)

### 📦 Package

- minor post-css ([2b7d3a1](https://github.com/ntucker/anansi/commit/2b7d3a1f9f512cc2d4f0fa5bcfdaf83c8366f5a4))
- Require 5.12 webpack for html-plugin compat ([52d628c](https://github.com/ntucker/anansi/commit/52d628cb5afcbb7a94087085b433bd58c8dabadc))

### [5.1.6](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@5.1.5...@anansi/webpack-config@5.1.6) (2020-12-29)

### 💅 Enhancement

- Improve storybook support ([#58](https://github.com/ntucker/anansi/issues/58)) ([8d1d572](https://github.com/ntucker/anansi/commit/8d1d572a1574be83fc02e923378d81f5e3972c1c))

### [5.1.5](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@5.1.4...@anansi/webpack-config@5.1.5) (2020-12-17)

**Note:** Version bump only for package @anansi/webpack-config

### [5.1.4](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@5.1.3...@anansi/webpack-config@5.1.4) (2020-12-04)

### 📦 Package

- many patch updates, node-sass major ([7747784](https://github.com/ntucker/anansi/commit/774778458a1a7261902fc2afc14793a7dfb8c9fc))

### [5.1.3](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@5.1.2...@anansi/webpack-config@5.1.3) (2020-11-14)

### 🐛 Bug Fix

- Use normal node resolution ([#55](https://github.com/ntucker/anansi/issues/55)) ([96a90b7](https://github.com/ntucker/anansi/commit/96a90b7a1a18c9d5173cb27cf56ba8f530da2c1b))

### 📦 Package

- @pmmmwh/react-refresh-webpack-plugin patch ([a00ee91](https://github.com/ntucker/anansi/commit/a00ee91dbd444bef936b1a869eb4e2d1d904e3cd))
- babel-loader minor, mini-css-extract-plugin patch ([4cb8e71](https://github.com/ntucker/anansi/commit/4cb8e71e805584b30c7f2ed5af0c68b5b2bb4d91))
- mini-css-extract-plugin minor ([47de30e](https://github.com/ntucker/anansi/commit/47de30ebfc9c6b498e11f8c67ce9ff4d5a3e59be))

### [5.1.2](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@5.1.1...@anansi/webpack-config@5.1.2) (2020-10-27)

**Note:** Version bump only for package @anansi/webpack-config

### [5.1.1](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@5.1.0...@anansi/webpack-config@5.1.1) (2020-10-26)

**Note:** Version bump only for package @anansi/webpack-config

## [5.1.0](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@5.0.0...@anansi/webpack-config@5.1.0) (2020-10-24)

### 🚀 Features

- Support new jsx transform for react 17 ([#53](https://github.com/ntucker/anansi/issues/53)) ([44c4a6a](https://github.com/ntucker/anansi/commit/44c4a6a7a60aa58d28ffd889b09841da9adfdb7a))

### 📦 Package

- Babel patch to 7.12.1 ([14db1ab](https://github.com/ntucker/anansi/commit/14db1abf4f2853c30c8baf9a6aec100780d8d578))

## [5.0.0](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@4.2.5...@anansi/webpack-config@5.0.0) (2020-10-24)

### ⚠ 💥 BREAKING CHANGES

- args from period to space
  (e.g., --env readable)

Also requires webpack-cli v4

- --analyze, --profile, --check, --readable
  now use --env. prefix: e.g., --env.analyze
- module resolution now looks in package's node_modules
  before hoisted
- Potential change to css output based on major postcss upgrade.

### 🚀 Features

- Support class static initialization blocks ([#47](https://github.com/ntucker/anansi/issues/47)) ([8625b5b](https://github.com/ntucker/anansi/commit/8625b5bd5b5745aaecfec09e9b09f723b23739a6))

### 💅 Enhancement

- Switch webpack args to use --env. prefix. ([#50](https://github.com/ntucker/anansi/issues/50)) ([11933ef](https://github.com/ntucker/anansi/commit/11933ef4db7322303943c5cf152dff329cfdd935))

### 🐛 Bug Fix

- Improve monorepo package resolution ([#49](https://github.com/ntucker/anansi/issues/49)) ([703af34](https://github.com/ntucker/anansi/commit/703af344c9ca33ce5442b4f86335479314b63f75))

### 📦 Package

- Major: autoprefixer, postcss-loader ([#45](https://github.com/ntucker/anansi/issues/45)) ([1b3ec85](https://github.com/ntucker/anansi/commit/1b3ec851afadd5822bbd5b1ec62c4ceec33c7038))
- Major: markdown-loader, mini-css-extract-plugin ([#44](https://github.com/ntucker/anansi/issues/44)) ([963441d](https://github.com/ntucker/anansi/commit/963441d02ecc7c61e0133eb8006af52f0d4a7f05))
- Require webpack-cli v4 ([#51](https://github.com/ntucker/anansi/issues/51)) ([4cc699f](https://github.com/ntucker/anansi/commit/4cc699ff60e943c69933d5f88368bd2b763a585c))
- Use webpack 5 by default ([#48](https://github.com/ntucker/anansi/issues/48)) ([f1e6631](https://github.com/ntucker/anansi/commit/f1e6631c47cf14360a224cdd8fbd9825179ff47a))

### ⏫ Upgrade Guide

1. Upgrade webpack-cli to v4 `yarn add --dev webpack-cli@4`

2. Update launch scripts to use `--env`

    <details open><summary><b>/package.json</b></summary>

   ```json
   {
     "scripts": {
       "start:dev": "webpack serve --mode=development",
       "build": "webpack --mode=production",
       "build:server": "webpack --mode=production --target=node",
       "analyze": "webpack --mode=production --env analyze",
       "profile": "webpack --mode=production --env profile",
       "pkgcheck": "webpack --env check=nobuild"
     }
   }
   ```

    </details>

### [4.2.5](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@4.2.4...@anansi/webpack-config@4.2.5) (2020-10-02)

### 💅 Enhancement

- Default to gzip when analyzing ([28bfe20](https://github.com/ntucker/anansi/commit/28bfe206f3af9e165d60932c6e1a858023febfa4))
- webpack-dev-server no longer peerDep ([16f8ea0](https://github.com/ntucker/anansi/commit/16f8ea06b1b2372db733602f223a3fc22b11eaff))

### 📦 Package

- minor: css-loader, html-webpack-plugin, thread-loader; patch: mini-css-extract-plugin, worker-loader ([d95c0c9](https://github.com/ntucker/anansi/commit/d95c0c9fa78e4a179b1e5b6d34b5d9c5a8b0c469))

### [4.2.4](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@4.2.3...@anansi/webpack-config@4.2.4) (2020-09-05)

### 🐛 Bug Fix

- Storybook webpack reoslution ([4b00ff1](https://github.com/ntucker/anansi/commit/4b00ff107266472fa95db63d99950fba7608fd18))

### [4.2.3](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@4.2.2...@anansi/webpack-config@4.2.3) (2020-09-05)

### 💅 Enhancement

- Remove redundant postcss optimize, since we're using OptimizeCSSAssetsPlugin ([54e8540](https://github.com/ntucker/anansi/commit/54e85403b252ede003b08c33ef39e2a8744b9444))

### 📦 Package

- react-refresh, optimize-css, autoprefixer patch ([c993d67](https://github.com/ntucker/anansi/commit/c993d6715f02d74e6acd77cebb5fcfa6520160c4))

### [4.2.2](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@4.2.1...@anansi/webpack-config@4.2.2) (2020-09-01)

**Note:** Version bump only for package @anansi/webpack-config

### [4.2.1](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@4.2.0...@anansi/webpack-config@4.2.1) (2020-08-31)

### 💅 Enhancement

- Warn about using unsupported storybook version ([7382a32](https://github.com/ntucker/anansi/commit/7382a32866cb1329d37740cff305efa2fe2209f5))

### 📦 Package

- file-loader, html-webpack-plugin minor ([a7d4aed](https://github.com/ntucker/anansi/commit/a7d4aed2a415df1dbbe40e72dfcee036a0495c1c))

### 📝 Documentation

- Notice about versions supported ([e270145](https://github.com/ntucker/anansi/commit/e270145d1eb4340c7c68ea3478c596ebfa7d15fa))

## [4.2.0](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@4.1.2...@anansi/webpack-config@4.2.0) (2020-08-31)

### 🚀 Features

- Fully support webpack 5 ([a095546](https://github.com/ntucker/anansi/commit/a0955460f27182e68cb3150abce2531cd649ea65))

### [4.1.2](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@4.1.1...@anansi/webpack-config@4.1.2) (2020-08-30)

### 💅 Enhancement

- Increase compatability with webpack 5 ([644a5d2](https://github.com/ntucker/anansi/commit/644a5d2f27eae9947507daffcaacbc7ed7fd771d))

### 🐛 Bug Fix

- Storybook 6 compatibility ([f236cf6](https://github.com/ntucker/anansi/commit/f236cf62cba030abf26fb267cc44f5587b5edd85))

### [4.1.1](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@4.1.0...@anansi/webpack-config@4.1.1) (2020-08-26)

### 💅 Enhancement

- Streamline TypeScript webpack integration ([5ecb8c4](https://github.com/ntucker/anansi/commit/5ecb8c43c6a5b598f5e07bafb1b1c2f6f272d0bf))

### 📝 Documentation

- Add badges to readmes ([e377889](https://github.com/ntucker/anansi/commit/e3778896d0e3f24a7ba4f35592b1de2e51273c85))

## [4.1.0](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@4.0.1...@anansi/webpack-config@4.1.0) (2020-08-26)

### 🚀 Features

- Support more video formats ([ffc03a0](https://github.com/ntucker/anansi/commit/ffc03a0f35fa702bb07625b85bfcf3cc134fd0eb))

### 🐛 Bug Fix

- Don't apply sass to .css files ([c1cf8ca](https://github.com/ntucker/anansi/commit/c1cf8ca33829023c195b878137681a93ccfa6f80))
- Prioritize own loaders over user's for compatibility ([e86a9c9](https://github.com/ntucker/anansi/commit/e86a9c9eb3a58db124db13b93e3d337c57da67e8))
- Symlink no longer set in storybook ([e660d90](https://github.com/ntucker/anansi/commit/e660d90384eab97dfd3fb4a6fcec043699d5b257))

### [4.0.1](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@4.0.0...@anansi/webpack-config@4.0.1) (2020-08-25)

### 📝 Documentation

- Add linaria instructions step about including preset ([6f9bb5d](https://github.com/ntucker/anansi/commit/6f9bb5df2675da8e4bf4fbf5956cee1c8d7de1fe))
- Fix heading level in readme ([fe1ebd1](https://github.com/ntucker/anansi/commit/fe1ebd104a1205bc463a784bc906103993372f5f))

## [4.0.0](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@3.0.1...@anansi/webpack-config@4.0.0) (2020-08-25)

### ⚠ 💥 BREAKING CHANGES

- Path resolution will now resolve to symlink location,
  see https://webpack.js.org/configuration/resolve/#resolvesymlinks
- cssLoaderOptions have changed, see https://github.com/webpack-contrib/css-loader/releases/tag/v4.0.0

node_modules only use cssmodules if .module extension is used

### 🚀 Features

- Add cssModuleOptions to customize how css modules work ([46eaf53](https://github.com/ntucker/anansi/commit/46eaf536a24d837e2134b86e60b2078034548e3e))
- Add extraJsLoaders option ([04e252c](https://github.com/ntucker/anansi/commit/04e252c5f33d78a8f2ce4d7436bce647bb7d5966))
- Support linaria and other css flexibility ([#41](https://github.com/ntucker/anansi/issues/41)) ([00cd6fd](https://github.com/ntucker/anansi/commit/00cd6fd4fe1a973fef4915613bdac372f1f91151))

### 💅 Enhancement

- Remove resolve.symlinks = false ([c89f3e6](https://github.com/ntucker/anansi/commit/c89f3e62d887cc8938e46b58e7e2405bfa06d81c))

### 🐛 Bug Fix

- Consistent css module options when in dev mode ([7a27d96](https://github.com/ntucker/anansi/commit/7a27d96726275a4a165aa96d392f721828af38c5))

### 📦 Package

- Upgrade css-loader to v4 (major) ([32d57d2](https://github.com/ntucker/anansi/commit/32d57d2e885fd2fb129bad732cbbdcbaa513b584))

## <small>3.0.1 (2020-08-14)</small>

- enhance: Upgrade to storybook 6 (major) ([da30bf7](https://github.com/ntucker/anansi/commit/da30bf7))
- pkg: Antd, terser ([ec300c1](https://github.com/ntucker/anansi/commit/ec300c1))

## [3.0.0](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@2.1.1...@anansi/webpack-config@3.0.0) (2020-08-08)

### ⚠ 💥 BREAKING CHANGES

- Set hardCacheOptions={} to re-enable plugin
- Webpack min version 4.43

### 💅 Enhancement

- Disable hard-cache-plugin by default ([d0facde](https://github.com/ntucker/anansi/commit/d0facde55f94ebeb55fbb483a0f9e269ac60e72c))

### 🐛 Bug Fix

- worker-loader integration ([31ca6ac](https://github.com/ntucker/anansi/commit/31ca6ac07ede4d3f6ec2f36a3de8e52e5fe46fa1))

### 📦 Package

- major worker-loader, webpack-node-externals (not affecting our config) ([ef7f8fd](https://github.com/ntucker/anansi/commit/ef7f8fdf59c722f01726dae02d38e0eb7905f5a2))
- react-refresh-webpack-plugin v4 ([9e3e64d](https://github.com/ntucker/anansi/commit/9e3e64d7cc7ef83d2760c399b6cf62488ef49a78))
- Terser major upgrade ([e860b73](https://github.com/ntucker/anansi/commit/e860b73372b229fc3a2f091aab1b4a663dbfa726))

### [2.1.1](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@2.1.0...@anansi/webpack-config@2.1.1) (2020-07-31)

### 🏠 Internal

- Bump internal packages ([f87eb44](https://github.com/ntucker/anansi/commit/f87eb44e59e1481ab8dd16c84d501b922071a919))

## [2.1.0](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@2.0.4...@anansi/webpack-config@2.1.0) (2020-07-31)

### 🚀 Features

- New CLI option --readable ([00beef8](https://github.com/ntucker/anansi/commit/00beef88419175f080d20efebbebb7e26b5c05d0))

### 📦 Package

- Upgrade babel to 7.11 ([9d8cd12](https://github.com/ntucker/anansi/commit/9d8cd124b7cd5d2f31bfda57dccae32bef46af1c))

### [2.0.4](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@2.0.3...@anansi/webpack-config@2.0.4) (2020-07-18)

### 📦 Package

- terser-webpack-plugin, autoprefixer ([94a7f99](https://github.com/ntucker/anansi/commit/94a7f99bb0a8ce15db88439b32afa8d99556165c))

### [2.0.3](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@2.0.2...@anansi/webpack-config@2.0.3) (2020-07-11)

### 📦 Package

- raw-loader, terser-webpack-plugin major ([5d2e5b0](https://github.com/ntucker/anansi/commit/5d2e5b026439c4845f190b767270e44112e1e0af))

### [2.0.2](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@2.0.1...@anansi/webpack-config@2.0.2) (2020-07-11)

### 📦 Package

- react-dev-utils, react-docgen-typescript-loader, sass-loader ([3d7cbc5](https://github.com/ntucker/anansi/commit/3d7cbc59473a9472bb7da940de22df95994ddb43))
- webpack-bundle-analyzer, webpack-fix-style-only-entries ([3f5b85f](https://github.com/ntucker/anansi/commit/3f5b85fd010a7c9a0d7b4b14a4804c8d9233a61d))

### [2.0.1](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@2.0.0...@anansi/webpack-config@2.0.1) (2020-07-01)

### 💅 Enhancement

- Bump style plugins/loaders ([2e25bd3](https://github.com/ntucker/anansi/commit/2e25bd33da6d1aa5230a989388b15fdacab8457c))
- Don't extract global css into js ([82abbdb](https://github.com/ntucker/anansi/commit/82abbdbc31e767a5ef57faf46347b79ba152ffd4))

## [2.0.0](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@1.0.6...@anansi/webpack-config@2.0.0) (2020-07-01)

### ⚠ 💥 BREAKING CHANGES

- export.scss is no longer automatically included.
- To import SVG as Component, use { ReactComponent }

### 🚀 Features

- Add sassResources option. Without it export.scss is not provided ([34901d2](https://github.com/ntucker/anansi/commit/34901d24cdd6ce48da47fbc584439f0abbcbfc6f))
- SVG as component or url string based on import ([#36](https://github.com/ntucker/anansi/issues/36)) ([1497183](https://github.com/ntucker/anansi/commit/14971839054e8dbc352a8ba8267a28f915541369))

### 🐛 Bug Fix

- Optional chaining 'Module parse failed' when targetting newer browsers ([55d7c1e](https://github.com/ntucker/anansi/commit/55d7c1e5ba3ab9d8e22567790173ca868b9536ef))

### [1.0.6](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@1.0.5...@anansi/webpack-config@1.0.6) (2020-06-28)

### 📦 Package

- Minor html-webpack-plugin, patch react-refresh-webpack-plugin ([466462d](https://github.com/ntucker/anansi/commit/466462dc3c5561d61a3504094b575fe245e81838))

### [1.0.5](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@1.0.4...@anansi/webpack-config@1.0.5) (2020-05-28)

### 📦 Package

- Upgrade to babel 7.10 ([b97dca4](https://github.com/ntucker/anansi/commit/b97dca4dcd2eb02bd65a8377b1fea94b466c97ec))

### [1.0.4](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@1.0.3...@anansi/webpack-config@1.0.4) (2020-05-25)

### 📦 Package

- react-refresh patch ([84a4a0a](https://github.com/ntucker/anansi/commit/84a4a0a31c99f4320b0a16774a114cda1c4b4030))

### [1.0.3](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@1.0.2...@anansi/webpack-config@1.0.3) (2020-05-13)

**Note:** Version bump only for package @anansi/webpack-config

### [1.0.2](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@1.0.1...@anansi/webpack-config@1.0.2) (2020-05-11)

### 🐛 Bug Fix

- Security vuln package updates ([#35](https://github.com/ntucker/anansi/issues/35)) ([ce15d09](https://github.com/ntucker/anansi/commit/ce15d09f7c16ce06c0e9d84cd9a8311e55ccdc81))

### 📦 Package

- Upgrade react-refresh webpack plugin to 0.3.1 ([7a47c7e](https://github.com/ntucker/anansi/commit/7a47c7e5b91c7293f2421a1ace7f3104d4178b17))

### [1.0.1](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@1.0.0...@anansi/webpack-config@1.0.1) (2020-05-02)

### 📦 Package

- url-loader (major) ([8a1de61](https://github.com/ntucker/anansi/commit/8a1de61b0cea1af0df3de2bad35996adf04f76a8))

## [1.0.0](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@0.20.2...@anansi/webpack-config@1.0.0) (2020-04-19)

### ⚠ 💥 BREAKING CHANGES

- Use of html plugin has changed. See:
  https://dev.to/jantimon/html-webpack-plugin-4-has-been-released-125d
- Required node 10

### 📦 Package

- Bump a few webpack plugins ([#34](https://github.com/ntucker/anansi/issues/34)) ([7b29fb1](https://github.com/ntucker/anansi/commit/7b29fb1811f66f19dd44d26e7b2bf5f1177dc919))
- Upgrade html-webpack-plugin to 4 series ([044f9ef](https://github.com/ntucker/anansi/commit/044f9ef89bebdfee96e63e7d5b99d3b06a0b56e1))

### 🏠 Internal

- Bump dev webpack for plugin ([f696d31](https://github.com/ntucker/anansi/commit/f696d31d456f855b71cc64a4e0aa55788311be98))

### [0.20.2](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@0.20.1...@anansi/webpack-config@0.20.2) (2020-04-09)

**Note:** Version bump only for package @anansi/webpack-config

### [0.20.1](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@0.20.0...@anansi/webpack-config@0.20.1) (2020-03-22)

**Note:** Version bump only for package @anansi/webpack-config

## [0.20.0](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@0.19.8...@anansi/webpack-config@0.20.0) (2020-03-22)

### 🚀 Features

- Automatically detect webpack target in babel ([#32](https://github.com/ntucker/anansi/issues/32)) ([257b64e](https://github.com/ntucker/anansi/commit/257b64e539c662693d31e1335eade9ad25d5a633))

### [0.19.8](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@0.19.7...@anansi/webpack-config@0.19.8) (2020-03-14)

**Note:** Version bump only for package @anansi/webpack-config

### [0.19.7](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@0.19.6...@anansi/webpack-config@0.19.7) (2020-03-08)

### 📦 Package

- Babel typescript, preset-env ([ec8adcf](https://github.com/ntucker/anansi/commit/ec8adcf96a5001ea734e906d42eb47c6369caaac))

### 📝 Documentation

- Add more keywords ([2a080e5](https://github.com/ntucker/anansi/commit/2a080e5ff3b2498297afd2603a51a8700a2e8100))

### [0.19.6](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@0.19.5...@anansi/webpack-config@0.19.6) (2020-02-17)

### 🏠 Internal

- Update linting configs ([df4447e](https://github.com/ntucker/anansi/commit/df4447eed9401b7d01361c80bcd13cc4fc49f7a1))

### [0.19.5](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@0.19.4...@anansi/webpack-config@0.19.5) (2020-02-16)

**Note:** Version bump only for package @anansi/webpack-config

### [0.19.4](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@0.19.3...@anansi/webpack-config@0.19.4) (2020-01-29)

### 🐛 Bug Fix

- Remove inline chunks until htmlwebpackplugin is v4 ([cbf55c9](https://github.com/ntucker/anansi/commit/cbf55c97a47ca357969a25d34b2b3dc786a12329))

### 📦 Package

- react-refresh, terser-plugin ([e25caad](https://github.com/ntucker/anansi/commit/e25caadc73847006e62497b05cbcaf7df5347b47))

### [0.19.3](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@0.19.2...@anansi/webpack-config@0.19.3) (2020-01-27)

**Note:** Version bump only for package @anansi/webpack-config

### [0.19.2](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@0.19.1...@anansi/webpack-config@0.19.2) (2020-01-13)

### 💅 Enhancement

- Inline webpack runtime chunk in prod ([#22](https://github.com/ntucker/anansi/issues/22)) ([075eed0](https://github.com/ntucker/anansi/commit/075eed00ff65f75701120fb5ca80fddfd13b3602))

### [0.19.1](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@0.19.0...@anansi/webpack-config@0.19.1) (2020-01-07)

### 📦 Package

- lerna, eslint ([ce1eaa3](https://github.com/ntucker/anansi/commit/ce1eaa37a02914ddb6ca83a28dfef1f0ec9e5a38))

## [0.19.0](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@0.18.1...@anansi/webpack-config@0.19.0) (2019-12-18)

### 🚀 Features

- Add babelLoader to customize babel loader options ([#16](https://github.com/ntucker/anansi/issues/16)) ([38667a4](https://github.com/ntucker/anansi/commit/38667a4d14638f8b8928863191c198c9516c8845))
- Add babelRoot to webpack config generator ([#15](https://github.com/ntucker/anansi/issues/15)) ([f5d95d6](https://github.com/ntucker/anansi/commit/f5d95d6fb6d0be2d29e1249f804e8158a0b8d5d3))

### 🐛 Bug Fix

- Fix webpack's babel loader ([854c4be](https://github.com/ntucker/anansi/commit/854c4befc5146d44e95dc57d305a38910b2fb8e0))
- Storybook with webpack - don't use react-refresh with it ([#17](https://github.com/ntucker/anansi/issues/17)) ([70a4b1f](https://github.com/ntucker/anansi/commit/70a4b1f7180e1a22fa323338504ae5a7cdab338d))

### [0.18.1](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@0.18.0...@anansi/webpack-config@0.18.1) (2019-12-11)

### 🐛 Bug Fix

- Disable react-refresh in storybook context ([63b299e](https://github.com/ntucker/anansi/commit/63b299eb8c49173db08b3ef46fe34199888d647a))

### 📝 Documentation

- Link to monorepo directories in npm repo listing ([b7dc1d5](https://github.com/ntucker/anansi/commit/b7dc1d5b1a6f3b163c9d155e3847c8d079f6b4cf))

## [0.18.0](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@0.17.6...@anansi/webpack-config@0.18.0) (2019-12-09)

### 🚀 Features

- Eslint TypeScript support ([#14](https://github.com/ntucker/anansi/issues/14)) ([2679e26](https://github.com/ntucker/anansi/commit/2679e2683759b3200bb2985b947cf07208e49005))
- Use react fast-refresh instead of hot-reloader ([#13](https://github.com/ntucker/anansi/issues/13)) ([1ca29a4](https://github.com/ntucker/anansi/commit/1ca29a4d19746e5238771782192e24289abb59b8))

### [0.17.6](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@0.17.5...@anansi/webpack-config@0.17.6) (2019-12-01)

### 💅 Enhancement

- Change default production htmlOptions to have empty title ([#11](https://github.com/ntucker/anansi/issues/11)) ([36ac2e6](https://github.com/ntucker/anansi/commit/36ac2e6a14e9ed49f43d43e8242817245d435fe9))

### [0.17.5](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@0.17.4...@anansi/webpack-config@0.17.5) (2019-11-19)

### 💅 Enhancement

- ENV configurable publicPath ([#9](https://github.com/ntucker/anansi/issues/9)) ([c5b6aa2](https://github.com/ntucker/anansi/commit/c5b6aa27f3a31e2c23e39301823a3e84bdcb21e7))
- Error on htmlOptions set to 'undefined' ([#8](https://github.com/ntucker/anansi/issues/8)) ([76b44da](https://github.com/ntucker/anansi/commit/76b44dafd0ae581dcac5653e890913c22e2d9058))

### 📦 Package

- svgo patch, react-docgen-typescript-loader minor ([#10](https://github.com/ntucker/anansi/issues/10)) ([d59dc85](https://github.com/ntucker/anansi/commit/d59dc858188d08643bcd1f083f8928969e5dc404))

## <small>0.17.4 (2019-11-13)</small>

- internal: Configure changelog tags ([6d752d0](https://github.com/ntucker/anansi/commit/6d752d0))

## [0.17.1](https://github.com/ntucker/anansi/compare/@anansi/webpack-config@0.17.0...@anansi/webpack-config@0.17.1) (2019-11-10)

**Note:** Version bump only for package @anansi/webpack-config
