# Change Log

## 2.0.8

### Patch Changes

- [#3277](https://github.com/ntucker/anansi/pull/3277) [`906fa59`](https://github.com/ntucker/anansi/commit/906fa5968ba6ed60c2be10cc94d1fed89f7079b1) Thanks [@renovate](https://github.com/apps/renovate)! - Update `@babel/eslint-parser` to ^8.1.8
  Update `@typescript-eslint/parser` to ^8.76.0
  Update `prettier` to ^3.10.3
  Update `typescript-eslint` to ^8.76.0

## 2.0.7

### Patch Changes

- [#3263](https://github.com/ntucker/anansi/pull/3263) [`3aaaf19`](https://github.com/ntucker/anansi/commit/3aaaf190ae52fc01e8af7f0c367c01d32d6cc804) Thanks [@renovate](https://github.com/apps/renovate)! - Update `@babel/eslint-parser` to ^8.1.7
  Update `@typescript-eslint/parser` to ^8.75.0
  Update `eslint-config-prettier` to ^10.2.0
  Update `typescript-eslint` to ^8.75.0

## 2.0.6

### Patch Changes

- [#3259](https://github.com/ntucker/anansi/pull/3259) [`df1fe97`](https://github.com/ntucker/anansi/commit/df1fe97a08afc1f2f9435d7b258902b415266a45) Thanks [@renovate](https://github.com/apps/renovate)! - Update `@typescript-eslint/parser` to ^8.74.0
  Update `typescript-eslint` to ^8.74.0

## 2.0.5

### Patch Changes

- [#3251](https://github.com/ntucker/anansi/pull/3251) [`5fc6c33`](https://github.com/ntucker/anansi/commit/5fc6c33f83e855f3e98ff15086ab2b965239bdb4) Thanks [@renovate](https://github.com/apps/renovate)! - Update `@babel/eslint-parser` to ^8.1.2
  Update `@typescript-eslint/parser` to ^8.73.0
  Update `prettier` to ^3.10.1
  Update `typescript-eslint` to ^8.73.0

## 2.0.4

### Patch Changes

- [#3242](https://github.com/ntucker/anansi/pull/3242) [`d5aef19`](https://github.com/ntucker/anansi/commit/d5aef19b7cd415760469bf26fcb9bc8a0702f40b) Thanks [@renovate](https://github.com/apps/renovate)! - Update `@types/node` to ^26.6.6
  Update `commander` to ^15.1.0
  Update `globals` to ^17.14.0
  Update `semver` to ^7.8.6

- [#3241](https://github.com/ntucker/anansi/pull/3241) [`0e3e142`](https://github.com/ntucker/anansi/commit/0e3e142c7f624718faed1c198a80c7cee0232d85) Thanks [@renovate](https://github.com/apps/renovate)! - Update `@babel/eslint-plugin` to ^8.1.0

## 2.0.3

### Patch Changes

- [#3235](https://github.com/ntucker/anansi/pull/3235) [`64cce14`](https://github.com/ntucker/anansi/commit/64cce14757dbfd2a089022669fe2d86ba57d6ab0) Thanks [@renovate](https://github.com/apps/renovate)! - Update `@typescript-eslint/parser` to ^8.72.1
  Update `typescript-eslint` to ^8.72.1

## 2.0.2

### Patch Changes

- [#3222](https://github.com/ntucker/anansi/pull/3222) [`7b125d7`](https://github.com/ntucker/anansi/commit/7b125d777c1511c42986f0acae2c98592754a996) Thanks [@renovate](https://github.com/apps/renovate)! - Update `@typescript-eslint/parser` to ^8.72.0
  Update `typescript-eslint` to ^8.72.0

## 2.0.1

### Patch Changes

- [#3202](https://github.com/ntucker/anansi/pull/3202) [`e5eebb2`](https://github.com/ntucker/anansi/commit/e5eebb215990c2445b91e6adcb3af60f07768aeb) - `import/order` keeps Yarn PnP packages in the external group. PnP resolves them under `.yarn` rather than `node_modules` ([#3198](https://github.com/ntucker/anansi/issues/3198)).

- [#3202](https://github.com/ntucker/anansi/pull/3202) [`e5eebb2`](https://github.com/ntucker/anansi/commit/e5eebb215990c2445b91e6adcb3af60f07768aeb) - Update `eslint-plugin-prettier` to ^5.5.7 ([#3194](https://github.com/ntucker/anansi/issues/3194)).

- [#3202](https://github.com/ntucker/anansi/pull/3202) [`e5eebb2`](https://github.com/ntucker/anansi/commit/e5eebb215990c2445b91e6adcb3af60f07768aeb) - Update `typescript-eslint` and `@typescript-eslint/parser` to ^8.71.2 ([#3191](https://github.com/ntucker/anansi/issues/3191)).

- [#3202](https://github.com/ntucker/anansi/pull/3202) [`e5eebb2`](https://github.com/ntucker/anansi/commit/e5eebb215990c2445b91e6adcb3af60f07768aeb) - Yarn PnP installs can load these presets. The ESLint plugin passes import resolvers by path, the Jest preset uses Jest's resolver and declares `core-js` and `jest-util`, and the webpack node target externalizes the package's own declared dependencies ([#3197](https://github.com/ntucker/anansi/issues/3197)).

## [2.0.0](https://github.com/ntucker/anansi/compare/%40anansi%2Feslint-plugin%401.0.74...%40anansi%2Feslint-plugin%402.0.0) (2026-10-13)

### ⚠ 💥 BREAKING CHANGES

- @anansi/eslint-plugin requires eslint ^10.0.0
- Requires babel 8

### 🚀 Features

- **cli:** add `anansi guide` to teach agents how to use anansi ([#3132](https://github.com/ntucker/anansi/issues/3132)) ([cfaeb16](https://github.com/ntucker/anansi/commit/cfaeb160ddc285bd8190db8a37373e65c2fa69c0)), references [#3133](https://github.com/ntucker/anansi/issues/3133)

### 💅 Enhancement

- Run tsc on TypeScript 7, keep the 6.0 API for tooling ([#3168](https://github.com/ntucker/anansi/issues/3168)) ([0ddd6e7](https://github.com/ntucker/anansi/commit/0ddd6e77a071803addb3fc4e0bb007729e649f70))

### 🐛 Bug Fix

- **eslint-plugin:** Stop apps nested under another Babel project from linting with its config ([#3142](https://github.com/ntucker/anansi/issues/3142)) ([565bb76](https://github.com/ntucker/anansi/commit/565bb76604972e0252b35c4f6e499d566832607f)), references [#3140](https://github.com/ntucker/anansi/issues/3140)
- Find the monorepo Babel config when eslint runs from a package directory ([#3140](https://github.com/ntucker/anansi/issues/3140)) ([cb241b4](https://github.com/ntucker/anansi/commit/cb241b40fb8438007f5ff19ea2cd7506dff74441))

### 📦 Package

- Update `@types/node` to v26 ([#3186](https://github.com/ntucker/anansi/issues/3186)) ([fcce541](https://github.com/ntucker/anansi/commit/fcce541585ccdd0eca385e9d4808342db721f9d9))
- Update all non-major dependencies ([#3152](https://github.com/ntucker/anansi/issues/3152)) ([8d1ab90](https://github.com/ntucker/anansi/commit/8d1ab906bbb7fa5095295dc03507fa8c28b51029))
- Update babel packages (major) ([#3084](https://github.com/ntucker/anansi/issues/3084)) ([2aa8a8f](https://github.com/ntucker/anansi/commit/2aa8a8f50dfcc071ac38d7ad5a1095056e4c5ecb))
- Update validation packages ([#3078](https://github.com/ntucker/anansi/issues/3078)) ([70a9b9b](https://github.com/ntucker/anansi/commit/70a9b9b6bbd7f846c8f2d4ef166dbbaeb225c04f))
- Update validation packages ([#3090](https://github.com/ntucker/anansi/issues/3090)) ([2260f50](https://github.com/ntucker/anansi/commit/2260f50acf72b85c659488228fe7e6d56978b12a))
- Upgrade ESLint to v10 ([#3184](https://github.com/ntucker/anansi/issues/3184)) ([f323d73](https://github.com/ntucker/anansi/commit/f323d73f5cf46ab65cffa219909fd3b264377fb0)), references [SourceCode#getTokenOrCommentBefore](https://github.com/SourceCode/issues/getTokenOrCommentBefore)

## [1.0.74](/github.com/ntucker/anansi/compare/@anansi/eslint-plugin@1.0.73...@anansi/eslint-plugin@1.0.74) (2026-06-21)

### 📦 Package

- Update all non-major dependencies ([#3077](/github.com/ntucker/anansi/issues/3077)) ([2022d8e](/github.com/ntucker/anansi/commit/2022d8eb66c9cd001ae34a0534cc7ddf7af2b071))
- Update validation packages ([#3068](/github.com/ntucker/anansi/issues/3068)) ([c63e0fc](/github.com/ntucker/anansi/commit/c63e0fc16568e7aa3b42b2f6d4b1b54a84d482cb))
- Update validation packages ([#3071](/github.com/ntucker/anansi/issues/3071)) ([c031380](/github.com/ntucker/anansi/commit/c031380ed41720594c8e320d917c97debbc86c9d))

## [1.0.73](/github.com/ntucker/anansi/compare/@anansi/eslint-plugin@1.0.72...@anansi/eslint-plugin@1.0.73) (2026-05-03)

### 📦 Package

- Update `typescript` to v6 ([#3010](/github.com/ntucker/anansi/issues/3010)) ([4658545](/github.com/ntucker/anansi/commit/465854593db82fbbccbbad8158e35dcd202bfc1b))
- Update all non-major dependencies ([#3041](/github.com/ntucker/anansi/issues/3041)) ([d6ad394](/github.com/ntucker/anansi/commit/d6ad3948fb9bcb56017202897a839ddd42486e8c))
- Update all non-major dependencies ([#3044](/github.com/ntucker/anansi/issues/3044)) ([6c91d50](/github.com/ntucker/anansi/commit/6c91d507d7403a33b3f3da3b22aefe41609752ff))
- Update validation packages ([#3040](/github.com/ntucker/anansi/issues/3040)) ([f38a983](/github.com/ntucker/anansi/commit/f38a983f7e2b2dc037e46174aecb80b010a9dfe3))
- Update validation packages ([#3045](/github.com/ntucker/anansi/issues/3045)) ([8ce8fba](/github.com/ntucker/anansi/commit/8ce8fbad8c2f2b90f25bf8595b50bc3ccbd814d1))

## [1.0.72](/github.com/ntucker/anansi/compare/@anansi/eslint-plugin@1.0.71...@anansi/eslint-plugin@1.0.72) (2026-04-10)

### 📦 Package

- Update `eslint-import-resolver-webpack` to ^0.13.11 ([#3024](/github.com/ntucker/anansi/issues/3024)) ([856c843](/github.com/ntucker/anansi/commit/856c843e71c793debb459c5087fe8a3c040b5f2b))
- Update validation packages ([#3009](/github.com/ntucker/anansi/issues/3009)) ([37a6fc0](/github.com/ntucker/anansi/commit/37a6fc03d050cf1ed678502fed05542e7219ef7a))
- Update validation packages ([#3022](/github.com/ntucker/anansi/issues/3022)) ([e6fafc2](/github.com/ntucker/anansi/commit/e6fafc24208e38f98216fcdba4ee039e1e7d21eb))
- Update validation packages ([#3030](/github.com/ntucker/anansi/issues/3030)) ([12fe380](/github.com/ntucker/anansi/commit/12fe380b253ba2bee15c9d7d4dd2b3ad3c151b5e))

## [1.0.71](/github.com/ntucker/anansi/compare/@anansi/eslint-plugin@1.0.70...@anansi/eslint-plugin@1.0.71) (2026-03-20)

### 📦 Package

- Update validation packages ([#3004](/github.com/ntucker/anansi/issues/3004)) ([2455555](/github.com/ntucker/anansi/commit/245555555dfad8bfa5db5f40bd8678a6dd0eaf79))

## [1.0.70](/github.com/ntucker/anansi/compare/@anansi/eslint-plugin@1.0.69...@anansi/eslint-plugin@1.0.70) (2026-03-11)

### 📦 Package

- Update validation packages ([#2990](/github.com/ntucker/anansi/issues/2990)) ([28c58db](/github.com/ntucker/anansi/commit/28c58db987bba60bdd0b23659c3636458bc1a091))
- Update validation packages ([#2998](/github.com/ntucker/anansi/issues/2998)) ([a5a2d34](/github.com/ntucker/anansi/commit/a5a2d3490826712dbc11d16d0028b6ed05708167))

## [1.0.69](/github.com/ntucker/anansi/compare/@anansi/eslint-plugin@1.0.68...@anansi/eslint-plugin@1.0.69) (2026-03-02)

### 📦 Package

- Update all non-major dependencies ([#2984](/github.com/ntucker/anansi/issues/2984)) ([04c3863](/github.com/ntucker/anansi/commit/04c38636e3fed438a2f68e871e14720b2d42696f))
- Update validation packages ([#2981](/github.com/ntucker/anansi/issues/2981)) ([bbcdfed](/github.com/ntucker/anansi/commit/bbcdfed14a5bac4e3848cc406afe95d646bd9892))

## [1.0.68](/github.com/ntucker/anansi/compare/@anansi/eslint-plugin@1.0.67...@anansi/eslint-plugin@1.0.68) (2026-02-13)

### 📦 Package

- Update all non-major dependencies ([#2959](/github.com/ntucker/anansi/issues/2959)) ([3c30092](/github.com/ntucker/anansi/commit/3c3009250189ee4f6ff6536fe388016b30076f3c))
- Update all non-major dependencies ([#2972](/github.com/ntucker/anansi/issues/2972)) ([e5d8b15](/github.com/ntucker/anansi/commit/e5d8b15ab5f4504487b59c3c87bd3302ae3c9869))
- Update validation packages ([#2971](/github.com/ntucker/anansi/issues/2971)) ([b08193f](/github.com/ntucker/anansi/commit/b08193ff5e4213a8593928366264379a352ecbac))
- Update validation packages to ^8.54.0 ([#2958](/github.com/ntucker/anansi/issues/2958)) ([184b5f3](/github.com/ntucker/anansi/commit/184b5f3f70e3121de04c850029f6b4548b552aa2))

## [1.0.67](/github.com/ntucker/anansi/compare/@anansi/eslint-plugin@1.0.66...@anansi/eslint-plugin@1.0.67) (2026-01-23)

### 📦 Package

- Update `globals` to v17 ([#2955](/github.com/ntucker/anansi/issues/2955)) ([61eb283](/github.com/ntucker/anansi/commit/61eb283312490a6ae59a0045f09e97dabe18e819))
- Update validation packages ([#2948](/github.com/ntucker/anansi/issues/2948)) ([2cb3fc1](/github.com/ntucker/anansi/commit/2cb3fc150b5a432f66e45c0cfd8986851bf87fde))

## [1.0.66](/github.com/ntucker/anansi/compare/@anansi/eslint-plugin@1.0.65...@anansi/eslint-plugin@1.0.66) (2026-01-17)

### 📦 Package

- Update validation packages ([#2937](/github.com/ntucker/anansi/issues/2937)) ([35baa65](/github.com/ntucker/anansi/commit/35baa65513142fcb298d11544e0c333ede7a296a))

## [1.0.65](/github.com/ntucker/anansi/compare/@anansi/eslint-plugin@1.0.64...@anansi/eslint-plugin@1.0.65) (2026-01-13)

### 📦 Package

- Update validation packages ([#2935](/github.com/ntucker/anansi/issues/2935)) ([c01ec72](/github.com/ntucker/anansi/commit/c01ec724d7c27e5726e95b2c21c6ec229a4ddcb3))

## [1.0.64](/github.com/ntucker/anansi/compare/@anansi/eslint-plugin@1.0.63...@anansi/eslint-plugin@1.0.64) (2026-01-10)

### 📦 Package

- Update validation packages to ^8.52.0 ([#2929](/github.com/ntucker/anansi/issues/2929)) ([f766606](/github.com/ntucker/anansi/commit/f766606f3e357eabde45fb123fb211f184e27562))

## [1.0.63](/github.com/ntucker/anansi/compare/@anansi/eslint-plugin@1.0.62...@anansi/eslint-plugin@1.0.63) (2025-12-31)

### 📦 Package

- Update validation packages ([#2921](/github.com/ntucker/anansi/issues/2921)) ([56307b9](/github.com/ntucker/anansi/commit/56307b92422aa97d01861d76520ca1d6a2ab9cad))

## [1.0.62](/github.com/ntucker/anansi/compare/@anansi/eslint-plugin@1.0.61...@anansi/eslint-plugin@1.0.62) (2025-12-21)

### 📦 Package

- Update validation packages ([#2911](/github.com/ntucker/anansi/issues/2911)) ([d949b71](/github.com/ntucker/anansi/commit/d949b71bfa51fd046d09b5684ec6bf179baf28d2))

## [1.0.61](/github.com/ntucker/anansi/compare/@anansi/eslint-plugin@1.0.60...@anansi/eslint-plugin@1.0.61) (2025-12-13)

### 📦 Package

- Update validation packages ([#2909](/github.com/ntucker/anansi/issues/2909)) ([97bcc21](/github.com/ntucker/anansi/commit/97bcc217a1d4296669139b7d257b661185e4a092))

## [1.0.60](/github.com/ntucker/anansi/compare/@anansi/eslint-plugin@1.0.59...@anansi/eslint-plugin@1.0.60) (2025-12-12)

### 📦 Package

- Update validation packages ([#2900](/github.com/ntucker/anansi/issues/2900)) ([e5f9fdc](/github.com/ntucker/anansi/commit/e5f9fdcd04ba6378a22f17c8b007bb7c5eea8c6b))

## [1.0.59](/github.com/ntucker/anansi/compare/@anansi/eslint-plugin@1.0.58...@anansi/eslint-plugin@1.0.59) (2025-12-03)

### 📦 Package

- Update validation packages ([#2892](/github.com/ntucker/anansi/issues/2892)) ([00755de](/github.com/ntucker/anansi/commit/00755ded1b85599a230a43b3af03e8427c1afd68))

## [1.0.58](/github.com/ntucker/anansi/compare/@anansi/eslint-plugin@1.0.57...@anansi/eslint-plugin@1.0.58) (2025-11-29)

### 📦 Package

- Update validation packages ([#2884](/github.com/ntucker/anansi/issues/2884)) ([aa67942](/github.com/ntucker/anansi/commit/aa6794216a798016ad725412b7f82906886ac4c3))

## [1.0.57](/github.com/ntucker/anansi/compare/@anansi/eslint-plugin@1.0.56...@anansi/eslint-plugin@1.0.57) (2025-11-20)

### 📦 Package

- Update validation packages ([#2873](/github.com/ntucker/anansi/issues/2873)) ([ff63ca7](/github.com/ntucker/anansi/commit/ff63ca7081afe306f9023e169f4c4602ee148523))

## [1.0.56](/github.com/ntucker/anansi/compare/@anansi/eslint-plugin@1.0.55...@anansi/eslint-plugin@1.0.56) (2025-11-15)

### 📦 Package

- Update validation packages ([#2865](/github.com/ntucker/anansi/issues/2865)) ([9d7e9a5](/github.com/ntucker/anansi/commit/9d7e9a5a3f580667b254a220c627f49236491a51))

## [1.0.55](/github.com/ntucker/anansi/compare/@anansi/eslint-plugin@1.0.54...@anansi/eslint-plugin@1.0.55) (2025-11-09)

### 📦 Package

- Update all non-major dependencies ([#2858](/github.com/ntucker/anansi/issues/2858)) ([ea62701](/github.com/ntucker/anansi/commit/ea6270186daa1634ef55e2cbd158879bcfc6bbdd))
- Update validation packages ([#2855](/github.com/ntucker/anansi/issues/2855)) ([bcfce34](/github.com/ntucker/anansi/commit/bcfce3433fa717342f40c50de987b3a678a91fb9))

## [1.0.54](/github.com/ntucker/anansi/compare/@anansi/eslint-plugin@1.0.53...@anansi/eslint-plugin@1.0.54) (2025-10-28)

### 📦 Package

- Update `@babel/eslint-parser` to ^7.28.5 ([#2848](/github.com/ntucker/anansi/issues/2848)) ([02d1c41](/github.com/ntucker/anansi/commit/02d1c41f80752438ae4f74e9eada9d896f709b06))

## [1.0.53](/github.com/ntucker/anansi/compare/@anansi/eslint-plugin@1.0.52...@anansi/eslint-plugin@1.0.53) (2025-10-23)

### 📦 Package

- Update validation packages ([#2845](/github.com/ntucker/anansi/issues/2845)) ([550d168](/github.com/ntucker/anansi/commit/550d16854bfe622e93e9d079fc07a0f60b395755))

## [1.0.52](/github.com/ntucker/anansi/compare/@anansi/eslint-plugin@1.0.51...@anansi/eslint-plugin@1.0.52) (2025-10-14)

### 📦 Package

- Update all non-major dependencies ([#2844](/github.com/ntucker/anansi/issues/2844)) ([389f248](/github.com/ntucker/anansi/commit/389f24899771ecd1b486c2fb8fc6452fe7e50777))
- Update validation packages ([#2841](/github.com/ntucker/anansi/issues/2841)) ([994064a](/github.com/ntucker/anansi/commit/994064a201ca7f37e13d702b017808f7a7777721))

## [1.0.51](/github.com/ntucker/anansi/compare/@anansi/eslint-plugin@1.0.50...@anansi/eslint-plugin@1.0.51) (2025-10-02)

### 📦 Package

- Update all non-major dependencies ([#2838](/github.com/ntucker/anansi/issues/2838)) ([152611b](/github.com/ntucker/anansi/commit/152611bf67f9a22ae8e3370a3cfd105d56c6d4dd))
- Update validation packages ([#2835](/github.com/ntucker/anansi/issues/2835)) ([a35067c](/github.com/ntucker/anansi/commit/a35067c7a865de8d3521fe5592fa8ebf8a80a5a5))
- Update validation packages to ^8.45.0 ([#2839](/github.com/ntucker/anansi/issues/2839)) ([5581fff](/github.com/ntucker/anansi/commit/5581fff62e584d3644e2b7d20885aed4bfa5ab73))

## [1.0.50](/github.com/ntucker/anansi/compare/@anansi/eslint-plugin@1.0.49...@anansi/eslint-plugin@1.0.50) (2025-09-06)

### 📦 Package

- Update validation packages ([#2817](/github.com/ntucker/anansi/issues/2817)) ([bfe6486](/github.com/ntucker/anansi/commit/bfe6486823c924f0cd5564ec860576309ba7c31d))
- Update validation packages ([#2827](/github.com/ntucker/anansi/issues/2827)) ([cf9351f](/github.com/ntucker/anansi/commit/cf9351f3082ef7d75a4c2c0102cbff403cc0e823))
- Update validation packages to ^8.41.0 ([#2822](/github.com/ntucker/anansi/issues/2822)) ([a756c02](/github.com/ntucker/anansi/commit/a756c0237d77c4f054c1fa649ab8e4f28678518f))
- Update validation packages to ^8.42.0 ([#2825](/github.com/ntucker/anansi/issues/2825)) ([f378fec](/github.com/ntucker/anansi/commit/f378fec83b939d57c45f42aa32526469424575ad))

## [1.0.49](/github.com/ntucker/anansi/compare/@anansi/eslint-plugin@1.0.48...@anansi/eslint-plugin@1.0.49) (2025-08-09)

### 📦 Package

- Update validation packages ([#2808](/github.com/ntucker/anansi/issues/2808)) ([ea1f61c](/github.com/ntucker/anansi/commit/ea1f61cdb8975bb7daea1af1ebca068e8ea5f192))

## [1.0.48](/github.com/ntucker/anansi/compare/@anansi/eslint-plugin@1.0.47...@anansi/eslint-plugin@1.0.48) (2025-07-29)

### 📦 Package

- Update validation packages to ^9.32.0 ([#2800](/github.com/ntucker/anansi/issues/2800)) ([bd7e92d](/github.com/ntucker/anansi/commit/bd7e92d6bd5d69bcb707319d1c4ae3a06c980bd5))

## [1.0.47](/github.com/ntucker/anansi/compare/@anansi/eslint-plugin@1.0.46...@anansi/eslint-plugin@1.0.47) (2025-07-22)

### 📦 Package

- Update validation packages ([#2796](/github.com/ntucker/anansi/issues/2796)) ([4676954](/github.com/ntucker/anansi/commit/46769545d8cb32f73180f5523b26302d11e4b0a8))

## [1.0.46](/github.com/ntucker/anansi/compare/@anansi/eslint-plugin@1.0.45...@anansi/eslint-plugin@1.0.46) (2025-07-15)

### 📦 Package

- Update validation packages to ^8.37.0 ([#2793](/github.com/ntucker/anansi/issues/2793)) ([7451660](/github.com/ntucker/anansi/commit/7451660fe9cd7d4ddef0d45bbc4786c7a690e488))

## [1.0.45](/github.com/ntucker/anansi/compare/@anansi/eslint-plugin@1.0.44...@anansi/eslint-plugin@1.0.45) (2025-07-13)

### 📦 Package

- Update validation packages ([#2790](/github.com/ntucker/anansi/issues/2790)) ([918b100](/github.com/ntucker/anansi/commit/918b1002cb49d2e1325ccfc0e48c917de2556cb6))

## [1.0.44](/github.com/ntucker/anansi/compare/@anansi/eslint-plugin@1.0.43...@anansi/eslint-plugin@1.0.44) (2025-07-03)

### 📦 Package

- Update all non-major dependencies ([#2788](/github.com/ntucker/anansi/issues/2788)) ([e578cfa](/github.com/ntucker/anansi/commit/e578cfa074b34f2b0469d64b517b322e2cd4ba9c))
- Update validation packages ([#2786](/github.com/ntucker/anansi/issues/2786)) ([f4e3450](/github.com/ntucker/anansi/commit/f4e3450a6fa8b8b70b3bb086dcfe9e51c69448e7))

## [1.0.43](/github.com/ntucker/anansi/compare/@anansi/eslint-plugin@1.0.42...@anansi/eslint-plugin@1.0.43) (2025-06-26)

### 📦 Package

- Update `@types/node` to v24 ([#2773](/github.com/ntucker/anansi/issues/2773)) ([a3b5913](/github.com/ntucker/anansi/commit/a3b5913f9aca95f41fbe31e9b2cfb41e2f4244aa))
- Update validation packages ([#2768](/github.com/ntucker/anansi/issues/2768)) ([b798f14](/github.com/ntucker/anansi/commit/b798f1490cd13e89ca6dad5d339e529f34e9f273))
- Update validation packages ([#2776](/github.com/ntucker/anansi/issues/2776)) ([e1e7bc1](/github.com/ntucker/anansi/commit/e1e7bc1f5bcbf72c82430668635204527117e172))
- Update validation packages ([#2782](/github.com/ntucker/anansi/issues/2782)) ([e8d9a73](/github.com/ntucker/anansi/commit/e8d9a7305d17bf81955439b16cdb57fb7b29e9c2))
- Update validation packages to ^8.34.0 ([#2772](/github.com/ntucker/anansi/issues/2772)) ([b889faf](/github.com/ntucker/anansi/commit/b889faf484d7ed2830d8ada13f780e6251e4ee36))

## [1.0.42](/github.com/ntucker/anansi/compare/@anansi/eslint-plugin@1.0.41...@anansi/eslint-plugin@1.0.42) (2025-05-31)

### 📦 Package

- Update validation packages ([#2765](/github.com/ntucker/anansi/issues/2765)) ([ad95fff](/github.com/ntucker/anansi/commit/ad95fff56d0d729ce9823877abb2782e87a2bf93))

## [1.0.41](/github.com/ntucker/anansi/compare/@anansi/eslint-plugin@1.0.40...@anansi/eslint-plugin@1.0.41) (2025-05-27)

### 📦 Package

- Update all non-major dependencies ([#2757](/github.com/ntucker/anansi/issues/2757)) ([99f3dd9](/github.com/ntucker/anansi/commit/99f3dd9b39b87052e28fef5fb6f3f1be21368365))
- Update validation packages ([#2756](/github.com/ntucker/anansi/issues/2756)) ([e008bc9](/github.com/ntucker/anansi/commit/e008bc9e9b62b4a26ce8af245d319a2153f2a6bf))
- Update validation packages to ^8.33.0 ([#2762](/github.com/ntucker/anansi/issues/2762)) ([9edea38](/github.com/ntucker/anansi/commit/9edea38c05c29d563536680b7015434925a28723))

### [1.0.40](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@1.0.39...@anansi/eslint-plugin@1.0.40) (2025-05-14)

### 📦 Package

- Update all non-major dependencies ([#2745](https://github.com/ntucker/anansi/issues/2745)) ([f8d770c](https://github.com/ntucker/anansi/commit/f8d770c91bfdd16e4769b728bcea70c7a25165dc))
- Update validation packages ([#2747](https://github.com/ntucker/anansi/issues/2747)) ([db061de](https://github.com/ntucker/anansi/commit/db061dedd51066da8ce7562c9d2bafd11ee13cca))

### [1.0.39](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@1.0.38...@anansi/eslint-plugin@1.0.39) (2025-05-07)

### 📦 Package

- Update validation packages ([#2742](https://github.com/ntucker/anansi/issues/2742)) ([8290967](https://github.com/ntucker/anansi/commit/829096760e367b7a397cef1812c4f1efdd0ef8bf))

### [1.0.38](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@1.0.37...@anansi/eslint-plugin@1.0.38) (2025-05-01)

### 📦 Package

- Update babel packages ([#2737](https://github.com/ntucker/anansi/issues/2737)) ([fd44efc](https://github.com/ntucker/anansi/commit/fd44efc4665043b63448e7d7f61849c1448a9719))
- Update validation packages ([#2740](https://github.com/ntucker/anansi/issues/2740)) ([88afb41](https://github.com/ntucker/anansi/commit/88afb41b1609dc293c53bab84342695a0865f669))

### [1.0.37](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@1.0.36...@anansi/eslint-plugin@1.0.37) (2025-04-23)

### 📦 Package

- Update validation packages ([#2728](https://github.com/ntucker/anansi/issues/2728)) ([b689857](https://github.com/ntucker/anansi/commit/b689857eddfc374941877b7fb8b937fb5594767c))
- Update validation packages ([#2732](https://github.com/ntucker/anansi/issues/2732)) ([276ed9b](https://github.com/ntucker/anansi/commit/276ed9ba19ba5aa029735ad9fa9b83f3f7cda4ba))

### [1.0.36](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@1.0.35...@anansi/eslint-plugin@1.0.36) (2025-04-05)

### 📦 Package

- Update validation packages ([#2721](https://github.com/ntucker/anansi/issues/2721)) ([7282b45](https://github.com/ntucker/anansi/commit/7282b452be90533b1e0e51ee8475987729fa6769))
- Update validation packages ([#2723](https://github.com/ntucker/anansi/issues/2723)) ([a0a42f6](https://github.com/ntucker/anansi/commit/a0a42f689040a7801487eb02c25552bcd59d6e0a))

### [1.0.35](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@1.0.34...@anansi/eslint-plugin@1.0.35) (2025-03-29)

### 📦 Package

- Update `eslint-import-resolver-typescript` to ^4.2.7 ([#2718](https://github.com/ntucker/anansi/issues/2718)) ([875ba22](https://github.com/ntucker/anansi/commit/875ba22b68c7d983056a97353e0e838fc6403e8d))
- Update babel packages to v7.27.0 ([#2711](https://github.com/ntucker/anansi/issues/2711)) ([17d900f](https://github.com/ntucker/anansi/commit/17d900fe0c815aed8af5b52c7e858089be341c77))
- Update validation packages ([#2712](https://github.com/ntucker/anansi/issues/2712)) ([270bdcb](https://github.com/ntucker/anansi/commit/270bdcb19c9ea535defac0209532dfc34464c43f))

### [1.0.34](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@1.0.33...@anansi/eslint-plugin@1.0.34) (2025-03-24)

### 📦 Package

- Update `eslint-import-resolver-typescript` to ^4.1.1 ([#2700](https://github.com/ntucker/anansi/issues/2700)) ([d500c64](https://github.com/ntucker/anansi/commit/d500c641f265ee7e9ab374f87e5ce224a33b4f83))
- Update `eslint-plugin-prettier` to ^5.2.4 ([#2708](https://github.com/ntucker/anansi/issues/2708)) ([74a129e](https://github.com/ntucker/anansi/commit/74a129e09d947944b18e331d162e6b13c7e56f83))
- Update validation packages ([#2703](https://github.com/ntucker/anansi/issues/2703)) ([31d2ba6](https://github.com/ntucker/anansi/commit/31d2ba6e285f7f9b45ab715f614773530dba8e70))

### [1.0.33](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@1.0.32...@anansi/eslint-plugin@1.0.33) (2025-03-17)

### 📦 Package

- Update `eslint-import-resolver-typescript` to ^3.9.1 ([#2696](https://github.com/ntucker/anansi/issues/2696)) ([20ebd86](https://github.com/ntucker/anansi/commit/20ebd86e68873906bea3423828ead59b7ba883e2))
- Update `eslint-import-resolver-typescript` to v4 ([#2698](https://github.com/ntucker/anansi/issues/2698)) ([f896edb](https://github.com/ntucker/anansi/commit/f896edbb522deaff5fcaba037f7b158704dc07cf))

### [1.0.32](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@1.0.31...@anansi/eslint-plugin@1.0.32) (2025-03-12)

### 📦 Package

- Update `@babel/eslint-parser` to ^7.26.10 ([#2689](https://github.com/ntucker/anansi/issues/2689)) ([a3400fc](https://github.com/ntucker/anansi/commit/a3400fc5b39195d6c253b39a3f94a1edf179bddd))
- Update `eslint-import-resolver-typescript` to ^3.8.5 ([#2692](https://github.com/ntucker/anansi/issues/2692)) ([d0e7790](https://github.com/ntucker/anansi/commit/d0e7790222f1452bae8d1865c0702c73eaeed9e1))
- Update `globals` to v16 ([#2693](https://github.com/ntucker/anansi/issues/2693)) ([e4432df](https://github.com/ntucker/anansi/commit/e4432dfd269836a0d4953b993d655416c97f841e))
- Update babel packages ([#2688](https://github.com/ntucker/anansi/issues/2688)) ([5e57d54](https://github.com/ntucker/anansi/commit/5e57d5411de4def9276f6c3ea08acc9ace9b0c12))
- Update validation packages ([#2686](https://github.com/ntucker/anansi/issues/2686)) ([1987301](https://github.com/ntucker/anansi/commit/1987301692ceda97657918c01ebb6ebaddafafdd))

### [1.0.31](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@1.0.30...@anansi/eslint-plugin@1.0.31) (2025-03-05)

### 📦 Package

- Update validation packages ([#2681](https://github.com/ntucker/anansi/issues/2681)) ([78a232b](https://github.com/ntucker/anansi/commit/78a232b9d25a0f673c3fe6262321641bb87e382f))

### [1.0.30](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@1.0.29...@anansi/eslint-plugin@1.0.30) (2025-02-26)

### 📦 Package

- Update `eslint-config-prettier` to ^10.0.2 ([#2671](https://github.com/ntucker/anansi/issues/2671)) ([5c0c436](https://github.com/ntucker/anansi/commit/5c0c43674255f26b123a48ba3c71f80229192e2b))

### [1.0.29](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@1.0.28...@anansi/eslint-plugin@1.0.29) (2025-02-25)

### 📦 Package

- Update validation packages to ^8.25.0 ([#2669](https://github.com/ntucker/anansi/issues/2669)) ([e47f76f](https://github.com/ntucker/anansi/commit/e47f76f89c65cdbe4595352ff0acbe717c6cf9ca))

### [1.0.28](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@1.0.27...@anansi/eslint-plugin@1.0.28) (2025-02-23)

### 📦 Package

- Update validation packages ([#2664](https://github.com/ntucker/anansi/issues/2664)) ([6979591](https://github.com/ntucker/anansi/commit/6979591976bcfd258e65c1750ccd7c312b3745b2))

### [1.0.27](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@1.0.26...@anansi/eslint-plugin@1.0.27) (2025-02-18)

### 📦 Package

- Update validation packages ([#2663](https://github.com/ntucker/anansi/issues/2663)) ([6a9c89f](https://github.com/ntucker/anansi/commit/6a9c89ffd5797e8794b361fcab9a6eb8ed0d6ad9))

### [1.0.26](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@1.0.25...@anansi/eslint-plugin@1.0.26) (2025-02-14)

### 📦 Package

- Update all non-major dependencies ([#2655](https://github.com/ntucker/anansi/issues/2655)) ([4820b7a](https://github.com/ntucker/anansi/commit/4820b7a595db412985c390120064800e894c97ca))
- Update validation packages ([#2654](https://github.com/ntucker/anansi/issues/2654)) ([a8d9c74](https://github.com/ntucker/anansi/commit/a8d9c7469ca2f164ff8470443b6a0446dca7b326))
- Update validation packages ([#2658](https://github.com/ntucker/anansi/issues/2658)) ([87d2775](https://github.com/ntucker/anansi/commit/87d27756bc4f02a309b6734f3ca8d3efd6234890))

### [1.0.25](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@1.0.24...@anansi/eslint-plugin@1.0.25) (2025-02-09)

### 📦 Package

- Update all non-major dependencies ([#2644](https://github.com/ntucker/anansi/issues/2644)) ([ccf8dce](https://github.com/ntucker/anansi/commit/ccf8dce61cdac452a4b2124dabd95577a1bdab14))
- Update all non-major dependencies ([#2650](https://github.com/ntucker/anansi/issues/2650)) ([ccda187](https://github.com/ntucker/anansi/commit/ccda187cc731e718450e70b999e344c50d2a4696))
- Update validation packages ([#2648](https://github.com/ntucker/anansi/issues/2648)) ([29f5968](https://github.com/ntucker/anansi/commit/29f5968e2b2b4ae81a9dae62157415c22f559829))
- Update validation packages to ^8.23.0 ([#2646](https://github.com/ntucker/anansi/issues/2646)) ([98ba389](https://github.com/ntucker/anansi/commit/98ba389b9735dad2ccab17f75d06668e99c0872f))

### [1.0.24](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@1.0.23...@anansi/eslint-plugin@1.0.24) (2025-01-25)

### 📦 Package

- Update `eslint-config-prettier` to v10 ([#2627](https://github.com/ntucker/anansi/issues/2627)) ([29b8f45](https://github.com/ntucker/anansi/commit/29b8f45ebe3c885652c3c5a64e93cc9dcba75cff))
- Update `eslint-plugin-prettier` to ^5.2.2 ([#2634](https://github.com/ntucker/anansi/issues/2634)) ([2166caa](https://github.com/ntucker/anansi/commit/2166caa8aa7220deb99c4df8b7041f09cd51b48c))
- Update `eslint-plugin-react` to ^7.37.4 ([#2626](https://github.com/ntucker/anansi/issues/2626)) ([a6cb3eb](https://github.com/ntucker/anansi/commit/a6cb3ebc46a3249b4e206cc699d5818aec4dd9fb))
- Update validation packages ([#2621](https://github.com/ntucker/anansi/issues/2621)) ([57846b9](https://github.com/ntucker/anansi/commit/57846b96cbc00d81cda3401e1d99a64ce44c6575))
- Update validation packages ([#2639](https://github.com/ntucker/anansi/issues/2639)) ([a613e28](https://github.com/ntucker/anansi/commit/a613e28ed46a03762d71e4f4907e0a77dcbd2ffb))
- Update validation packages to ^8.20.0 ([#2628](https://github.com/ntucker/anansi/issues/2628)) ([fa48445](https://github.com/ntucker/anansi/commit/fa48445464685ef2d48612318f2d313ad57e7d2b))

### [1.0.23](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@1.0.22...@anansi/eslint-plugin@1.0.23) (2024-12-25)

### 🐛 Bug Fix

- PnP compat by adding explicit package ([0abd614](https://github.com/ntucker/anansi/commit/0abd61438ff0ec7c68e7db5beef95b7eb649a4d2))

### 📦 Package

- Update validation packages ([#2615](https://github.com/ntucker/anansi/issues/2615)) ([52bcddb](https://github.com/ntucker/anansi/commit/52bcddbf5a02b5095dad201959441a1a2df1cf66))

### [1.0.22](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@1.0.21...@anansi/eslint-plugin@1.0.22) (2024-12-20)

### 📦 Package

- Update all non-major dependencies ([#2614](https://github.com/ntucker/anansi/issues/2614)) ([22fe059](https://github.com/ntucker/anansi/commit/22fe059354dd141827cee6d28c82b576daa79681))

### [1.0.21](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@1.0.20...@anansi/eslint-plugin@1.0.21) (2024-12-17)

### 📦 Package

- Update validation packages ([#2611](https://github.com/ntucker/anansi/issues/2611)) ([fd03dfc](https://github.com/ntucker/anansi/commit/fd03dfce23b77fc93f44c95589e54bc918d2c928))

### [1.0.20](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@1.0.19...@anansi/eslint-plugin@1.0.20) (2024-12-12)

### 📦 Package

- Update validation packages ([#2605](https://github.com/ntucker/anansi/issues/2605)) ([11b582b](https://github.com/ntucker/anansi/commit/11b582b815f9035dd868c066768e881bdb421fbe))

### [1.0.19](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@1.0.18...@anansi/eslint-plugin@1.0.19) (2024-12-06)

### 📦 Package

- Update all non-major dependencies ([#2602](https://github.com/ntucker/anansi/issues/2602)) ([b3e4d4a](https://github.com/ntucker/anansi/commit/b3e4d4afd7c1ed2cfca787dafe3f59686ebde30d))
- Update validation packages ([#2596](https://github.com/ntucker/anansi/issues/2596)) ([ce0e13c](https://github.com/ntucker/anansi/commit/ce0e13c5d6dd2c95eed69450b348caeaae9130dc))

### [1.0.18](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@1.0.17...@anansi/eslint-plugin@1.0.18) (2024-11-30)

### 📦 Package

- Update validation packages ([#2590](https://github.com/ntucker/anansi/issues/2590)) ([791909e](https://github.com/ntucker/anansi/commit/791909e075e564a47a1ee9def958ae5344774bb9))
- Update validation packages to ^9.16.0 ([#2591](https://github.com/ntucker/anansi/issues/2591)) ([fc49e38](https://github.com/ntucker/anansi/commit/fc49e38561110a72fc2b4ca24a601ff603252184))

### [1.0.17](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@1.0.16...@anansi/eslint-plugin@1.0.17) (2024-11-24)

### 📦 Package

- Update validation packages ([#2572](https://github.com/ntucker/anansi/issues/2572)) ([4657270](https://github.com/ntucker/anansi/commit/4657270196eb4589fecc2294ec442c1520536393))
- Update validation packages ([#2579](https://github.com/ntucker/anansi/issues/2579)) ([af74e7e](https://github.com/ntucker/anansi/commit/af74e7eae84247d64bbbf7a1742265b3f51a047d))

### [1.0.16](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@1.0.15...@anansi/eslint-plugin@1.0.16) (2024-11-09)

### 📦 Package

- Update all non-major dependencies ([#2573](https://github.com/ntucker/anansi/issues/2573)) ([38c2abe](https://github.com/ntucker/anansi/commit/38c2abeb84e1d411dc3f15586d52873914957587))

### [1.0.15](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@1.0.14...@anansi/eslint-plugin@1.0.15) (2024-10-26)

### 📦 Package

- Update validation packages ([#2566](https://github.com/ntucker/anansi/issues/2566)) ([aafda04](https://github.com/ntucker/anansi/commit/aafda04af290f071c9ec890af0fd686635c5703b))

### [1.0.14](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@1.0.13...@anansi/eslint-plugin@1.0.14) (2024-10-22)

### 📦 Package

- Update `@babel/eslint-parser` to ^7.25.9 ([#2563](https://github.com/ntucker/anansi/issues/2563)) ([46ea897](https://github.com/ntucker/anansi/commit/46ea897d5f0b656c27525a01cb19d26f993ace10))
- Update babel packages to v7.25.9 ([#2561](https://github.com/ntucker/anansi/issues/2561)) ([147231a](https://github.com/ntucker/anansi/commit/147231a28dac15b30c86b92039d883cd189f60f3))
- Update validation packages ([#2559](https://github.com/ntucker/anansi/issues/2559)) ([4002d35](https://github.com/ntucker/anansi/commit/4002d35c9f7943d04c005e217b7a861b19d5bf33))

### [1.0.13](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@1.0.12...@anansi/eslint-plugin@1.0.13) (2024-10-18)

### 📦 Package

- Update `typescript-eslint` to ^8.10.0 ([#2555](https://github.com/ntucker/anansi/issues/2555)) ([a129a74](https://github.com/ntucker/anansi/commit/a129a74588348d90bfc5ccaa7544fc7ff785543c))

### [1.0.12](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@1.0.11...@anansi/eslint-plugin@1.0.12) (2024-10-11)

### 📦 Package

- Update eslint-plugin-react-hooks to 5 final ([24e3cd8](https://github.com/ntucker/anansi/commit/24e3cd8632a7e3e9f2fb28ec545860e9cd110091))

### [1.0.11](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@1.0.10...@anansi/eslint-plugin@1.0.11) (2024-10-11)

### 📦 Package

- Update `@babel/eslint-parser` to ^7.25.8 ([#2549](https://github.com/ntucker/anansi/issues/2549)) ([ac7cd0b](https://github.com/ntucker/anansi/commit/ac7cd0b1d7610d358c77d948be0b16b4c65af23e))

### [1.0.10](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@1.0.9...@anansi/eslint-plugin@1.0.10) (2024-10-09)

### 📦 Package

- Update all non-major dependencies ([#2543](https://github.com/ntucker/anansi/issues/2543)) ([e745ee0](https://github.com/ntucker/anansi/commit/e745ee09af907637b25e8c8cadeac76e7e140ee8))
- Update validation packages ([#2544](https://github.com/ntucker/anansi/issues/2544)) ([9a81e7c](https://github.com/ntucker/anansi/commit/9a81e7c85a6fd2984d25c208e071cbfc7cb4c857))

### [1.0.9](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@1.0.8...@anansi/eslint-plugin@1.0.9) (2024-10-02)

### 📦 Package

- Update all non-major dependencies ([#2541](https://github.com/ntucker/anansi/issues/2541)) ([fd4ed7d](https://github.com/ntucker/anansi/commit/fd4ed7d85af128a64d94bd03d01566e70cfd1328))
- Update babel packages to v7.25.7 ([#2539](https://github.com/ntucker/anansi/issues/2539)) ([5e92e2d](https://github.com/ntucker/anansi/commit/5e92e2d607171eadf763d188c374354907da9c0c))
- Update validation packages ([#2540](https://github.com/ntucker/anansi/issues/2540)) ([7a457ed](https://github.com/ntucker/anansi/commit/7a457eda2c9a205c6f11d279876bb0ba5e77f01f))

### [1.0.8](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@1.0.7...@anansi/eslint-plugin@1.0.8) (2024-09-29)

### 📦 Package

- Update `eslint-plugin-react` to ^7.37.0 ([#2536](https://github.com/ntucker/anansi/issues/2536)) ([d459a1c](https://github.com/ntucker/anansi/commit/d459a1c162397a49c1bb1e5cc0f8032c528842ae))

### [1.0.7](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@1.0.6...@anansi/eslint-plugin@1.0.7) (2024-09-25)

### 📦 Package

- Update validation packages ([#2529](https://github.com/ntucker/anansi/issues/2529)) ([8e6675e](https://github.com/ntucker/anansi/commit/8e6675ed881c76d5ae474f60733fc8041c9c5638))

### [1.0.6](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@1.0.5...@anansi/eslint-plugin@1.0.6) (2024-09-13)

### 📦 Package

- Update validation packages ([#2521](https://github.com/ntucker/anansi/issues/2521)) ([01ffc46](https://github.com/ntucker/anansi/commit/01ffc46bd846962bb4830fee68beede56463d9d4))

### [1.0.5](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@1.0.4...@anansi/eslint-plugin@1.0.5) (2024-09-08)

### 🐛 Bug Fix

- Matching test files for jest globals ([e41a978](https://github.com/ntucker/anansi/commit/e41a9786a2f36dd1b0486053022ca9ad5a65c2d3))

### [1.0.4](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@1.0.3...@anansi/eslint-plugin@1.0.4) (2024-09-08)

### 🐛 Bug Fix

- Only match js files ([ab9867e](https://github.com/ntucker/anansi/commit/ab9867e2972b13b275803ef05cfe1364eba8d5d8))

### [1.0.3](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@1.0.2...@anansi/eslint-plugin@1.0.3) (2024-09-08)

### 💅 Enhancement

- Enable react-hooks linter rules using rc ([689af7f](https://github.com/ntucker/anansi/commit/689af7f5404fb391191cf1119b4692ab5f52a5f8))

### 🐛 Bug Fix

- Allow ts non-null type {} ([4b22d62](https://github.com/ntucker/anansi/commit/4b22d620675b645ca0a0812191127f3ff2cc8e59))

### 📦 Package

- Update validation packages to ^9.10.0 ([#2511](https://github.com/ntucker/anansi/issues/2511)) ([6637c25](https://github.com/ntucker/anansi/commit/6637c255d469309bd5d4d9c73ee96378a92149d3))

### [1.0.2](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@1.0.1...@anansi/eslint-plugin@1.0.2) (2024-09-06)

### 🐛 Bug Fix

- Disable react-hooks plugin til its compatible ([714fdcd](https://github.com/ntucker/anansi/commit/714fdcd2e2ab460b6610e5e02591065f770100d5))

### [1.0.1](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@1.0.0...@anansi/eslint-plugin@1.0.1) (2024-09-06)

### 💅 Enhancement

- Group @/ prefix imports with other internals ([c54d646](https://github.com/ntucker/anansi/commit/c54d64611e64959494251439c6a12dffe4b0ad01))

### 🐛 Bug Fix

- Add missing file to npm pkg ([513884f](https://github.com/ntucker/anansi/commit/513884f4da18f42695c139254c1e433750f84a41))

## [1.0.0](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.18.0...@anansi/eslint-plugin@1.0.0) (2024-09-06)

**Note:** Version bump only for package @anansi/eslint-plugin

## [0.18.0](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.17.16...@anansi/eslint-plugin@0.18.0) (2024-09-06)

### ⚠ 💥 BREAKING CHANGES

- Requires eslint 9

### 🚀 Features

- Eslint 9 and flat configs ([15cf25e](https://github.com/ntucker/anansi/commit/15cf25e92f68bd7ddab5f389c161e554f2b06ead))

### 📦 Package

- Update `eslint` to v9 ([d12b168](https://github.com/ntucker/anansi/commit/d12b1686f9a6026f0c67f86622e3dc652155549e))
- Update validation packages ([#2504](https://github.com/ntucker/anansi/issues/2504)) ([9c0f3ba](https://github.com/ntucker/anansi/commit/9c0f3baa0cba9536ba230c6ccae5b55f51151ac5))
- Update validation packages ([#2510](https://github.com/ntucker/anansi/issues/2510)) ([d933513](https://github.com/ntucker/anansi/commit/d9335131359324baad9fe294b12ab6ccfb4b295c))

### [0.17.16](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.17.15...@anansi/eslint-plugin@0.17.16) (2024-08-24)

### 🐛 Bug Fix

- Compatibility across typescript-eslint 7 and 8 ([6123197](https://github.com/ntucker/anansi/commit/61231979a144dc465589a1da9f04b588d1e471c8))

### 📦 Package

- Update validation packages to v8.2.0 ([#2489](https://github.com/ntucker/anansi/issues/2489)) ([ec49f12](https://github.com/ntucker/anansi/commit/ec49f12f24c8ccfdfb6e8e5a16405d981b349f4f))

### [0.17.15](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.17.14...@anansi/eslint-plugin@0.17.15) (2024-08-05)

### 📦 Package

- Update linting packages ([#2478](https://github.com/ntucker/anansi/issues/2478)) ([856c077](https://github.com/ntucker/anansi/commit/856c077457efb04cf50ef60b6cd96b76fbadff12))
- Update typescript-eslint monorepo to v8 (major) ([#2487](https://github.com/ntucker/anansi/issues/2487)) ([3cdc6bc](https://github.com/ntucker/anansi/commit/3cdc6bcb70f92e41e40f5f0fda4493ea07e3b81e))

### [0.17.14](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.17.13...@anansi/eslint-plugin@0.17.14) (2024-07-28)

### 📦 Package

- Update `@babel/eslint-parser` to ^7.25.0 ([#2470](https://github.com/ntucker/anansi/issues/2470)) ([5b6498b](https://github.com/ntucker/anansi/commit/5b6498beb0c41188ed7f9f872bd1af576501e893))
- Update `@types/node` to v22 ([#2476](https://github.com/ntucker/anansi/issues/2476)) ([a52bfad](https://github.com/ntucker/anansi/commit/a52bfad6714d94e3b4ef327ac072fbcb386ee63a))
- Update linting packages ([#2465](https://github.com/ntucker/anansi/issues/2465)) ([30dec14](https://github.com/ntucker/anansi/commit/30dec147c1f52d5b85cebeb3832d0581dbe4a95f))
- Update linting packages to v7.16.1 ([#2461](https://github.com/ntucker/anansi/issues/2461)) ([7e8c6bd](https://github.com/ntucker/anansi/commit/7e8c6bd92ff8cfe553dd1e39e34867353a9d0255))

### [0.17.13](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.17.12...@anansi/eslint-plugin@0.17.13) (2024-07-13)

### 📦 Package

- Update linting packages ([#2454](https://github.com/ntucker/anansi/issues/2454)) ([963748d](https://github.com/ntucker/anansi/commit/963748d07a37e265f16a8f0fca841a6cbbfc12bd))

### [0.17.12](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.17.11...@anansi/eslint-plugin@0.17.12) (2024-06-18)

### 📦 Package

- Update linting packages to v7.13.1 ([#2446](https://github.com/ntucker/anansi/issues/2446)) ([dc5e672](https://github.com/ntucker/anansi/commit/dc5e6721f82899c09eb86cd69bafad3b2cfe8eef))

### [0.17.11](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.17.10...@anansi/eslint-plugin@0.17.11) (2024-06-11)

### 📦 Package

- Update linting packages ([#2431](https://github.com/ntucker/anansi/issues/2431)) ([6acfaf9](https://github.com/ntucker/anansi/commit/6acfaf9d65c026c5332d2e68d0c54a4bb276b491))

### [0.17.10](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.17.9...@anansi/eslint-plugin@0.17.10) (2024-05-25)

### 📦 Package

- Update linting packages ([#2421](https://github.com/ntucker/anansi/issues/2421)) ([614c24a](https://github.com/ntucker/anansi/commit/614c24a35813a70ec106aa057ceb4c06bcf6f025))

### [0.17.9](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.17.8...@anansi/eslint-plugin@0.17.9) (2024-04-30)

### 📦 Package

- Update linting packages ([#2401](https://github.com/ntucker/anansi/issues/2401)) ([84d75c9](https://github.com/ntucker/anansi/commit/84d75c91a09dff6c222b54f57959067cb730a4bd))

### [0.17.8](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.17.7...@anansi/eslint-plugin@0.17.8) (2024-04-26)

### 📦 Package

- Update linting packages ([#2389](https://github.com/ntucker/anansi/issues/2389)) ([72b7795](https://github.com/ntucker/anansi/commit/72b77957b05caa385b77f34e4bad86b1c33a63b5))

### [0.17.7](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.17.6...@anansi/eslint-plugin@0.17.7) (2024-04-20)

### 📦 Package

- Update linting packages ([#2385](https://github.com/ntucker/anansi/issues/2385)) ([77a656e](https://github.com/ntucker/anansi/commit/77a656eeb911689a221c1ea9052ed251c6b57d1c))

### [0.17.6](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.17.5...@anansi/eslint-plugin@0.17.6) (2024-04-08)

### 📦 Package

- Update linting packages ([#2372](https://github.com/ntucker/anansi/issues/2372)) ([c6ef4c4](https://github.com/ntucker/anansi/commit/c6ef4c4bbc6c0cbcf9a5c990e15484a6eea14a69))

### [0.17.5](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.17.4...@anansi/eslint-plugin@0.17.5) (2024-03-30)

### 📦 Package

- Update linting packages to v7.4.0 ([#2360](https://github.com/ntucker/anansi/issues/2360)) ([127a02c](https://github.com/ntucker/anansi/commit/127a02cf6144a5e75ec403eb6c77d9af511a8922))

### [0.17.4](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.17.3...@anansi/eslint-plugin@0.17.4) (2024-03-20)

### 📦 Package

- Update linting packages ([#2353](https://github.com/ntucker/anansi/issues/2353)) ([0bd0715](https://github.com/ntucker/anansi/commit/0bd0715501319c521d040faa841a2115772ac97d))

### [0.17.3](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.17.2...@anansi/eslint-plugin@0.17.3) (2024-03-13)

### 📦 Package

- Update linting packages to v7.2.0 ([#2344](https://github.com/ntucker/anansi/issues/2344)) ([5fb2a51](https://github.com/ntucker/anansi/commit/5fb2a51daa4ac8bc296637f6c4e04e352751698c))

### [0.17.2](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.17.1...@anansi/eslint-plugin@0.17.2) (2024-03-08)

### 📦 Package

- Update linting packages ([#2340](https://github.com/ntucker/anansi/issues/2340)) ([badae54](https://github.com/ntucker/anansi/commit/badae5446e2c73de12ff392c925cf107b177a8d9))

### [0.17.1](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.17.0...@anansi/eslint-plugin@0.17.1) (2024-02-29)

### 📦 Package

- Update linting packages ([#2331](https://github.com/ntucker/anansi/issues/2331)) ([36785bf](https://github.com/ntucker/anansi/commit/36785bf74fced9bc803af7cdc4fea6f2a58d82c2))

## [0.17.0](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.16.48...@anansi/eslint-plugin@0.17.0) (2024-02-13)

### ⚠ 💥 BREAKING CHANGES

- Drop support for old typescript/eslint-plugin,
  typescript 3, webpack 3
- Require Node 16 and eslint 8.56

### 💅 Enhancement

- Require Node 16 and eslint 8.56 ([b72b1ea](https://github.com/ntucker/anansi/commit/b72b1ea670bdfac2d33d215ec95cec9a67c4b979))

### 📦 Package

- Update linting packages to v7 ([41cc3e2](https://github.com/ntucker/anansi/commit/41cc3e2a20fccadf4996eacafe1d5f7d27e3bc0d))

### enahnce

- Drop support for old package versions ([2eabfaa](https://github.com/ntucker/anansi/commit/2eabfaa2dfc1ff97e3d4d01b4c8eb808b2e2b0e7))

### [0.16.48](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.16.47...@anansi/eslint-plugin@0.16.48) (2024-02-08)

### 📦 Package

- Update linting packages to v6.21.0 ([#2319](https://github.com/ntucker/anansi/issues/2319)) ([8479417](https://github.com/ntucker/anansi/commit/84794176acd86d8a0954f0c1a32c718c72a76132))

### [0.16.47](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.16.46...@anansi/eslint-plugin@0.16.47) (2024-02-04)

### 📦 Package

- Update `@babel/eslint-parser` to ^7.23.10 ([#2310](https://github.com/ntucker/anansi/issues/2310)) ([ac9f825](https://github.com/ntucker/anansi/commit/ac9f82555f4ebcd5c6d2abb7da0d30325782ee0b))

### [0.16.46](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.16.45...@anansi/eslint-plugin@0.16.46) (2024-01-31)

### 📦 Package

- Update linting packages to v6.20.0 ([#2308](https://github.com/ntucker/anansi/issues/2308)) ([678926c](https://github.com/ntucker/anansi/commit/678926c939f4fd4791197daa2f2e6d147a93e5aa))

### [0.16.45](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.16.44...@anansi/eslint-plugin@0.16.45) (2024-01-26)

### 📦 Package

- Update babel packages ([#2298](https://github.com/ntucker/anansi/issues/2298)) ([2dd88be](https://github.com/ntucker/anansi/commit/2dd88bec95c8e6661684c01beac24fefa76b3cc7))
- Update linting packages to v6.19.1 ([#2302](https://github.com/ntucker/anansi/issues/2302)) ([d71fd25](https://github.com/ntucker/anansi/commit/d71fd25f7062896551961735e9fcc4d161c31d7e))

### [0.16.44](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.16.43...@anansi/eslint-plugin@0.16.44) (2024-01-17)

### 📦 Package

- Update linting packages ([#2281](https://github.com/ntucker/anansi/issues/2281)) ([9bce27b](https://github.com/ntucker/anansi/commit/9bce27b957a93ced86d567d7759ebe77195fba9a))

### [0.16.43](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.16.42...@anansi/eslint-plugin@0.16.43) (2024-01-12)

### 📦 Package

- Update linting packages ([#2275](https://github.com/ntucker/anansi/issues/2275)) ([2229504](https://github.com/ntucker/anansi/commit/22295041c02b7eda234c2b790112704715248b59))

### [0.16.42](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.16.41...@anansi/eslint-plugin@0.16.42) (2023-12-30)

### 📦 Package

- Update linting packages ([#2268](https://github.com/ntucker/anansi/issues/2268)) ([720c2f5](https://github.com/ntucker/anansi/commit/720c2f5510d6642c5e61122cab0c8807d1f1e1fe))

### [0.16.41](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.16.40...@anansi/eslint-plugin@0.16.41) (2023-12-21)

### 📦 Package

- Update linting packages ([#2265](https://github.com/ntucker/anansi/issues/2265)) ([a8dbf4d](https://github.com/ntucker/anansi/commit/a8dbf4da1294b415ad8fcc8b3b71b698fadbfa48))

### [0.16.40](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.16.39...@anansi/eslint-plugin@0.16.40) (2023-12-12)

### 📦 Package

- Update linting packages ([#2259](https://github.com/ntucker/anansi/issues/2259)) ([1e98154](https://github.com/ntucker/anansi/commit/1e9815430f41c729890ffb32ca5879cc7294c462))

### [0.16.39](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.16.38...@anansi/eslint-plugin@0.16.39) (2023-12-04)

### 📦 Package

- Update linting packages ([#2248](https://github.com/ntucker/anansi/issues/2248)) ([9038bcf](https://github.com/ntucker/anansi/commit/9038bcf433ad0f4e2ad6a9b81ddb1ed3d1d78a2a))

### [0.16.38](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.16.37...@anansi/eslint-plugin@0.16.38) (2023-11-30)

### 📦 Package

- Update linting packages ([#2244](https://github.com/ntucker/anansi/issues/2244)) ([b29b893](https://github.com/ntucker/anansi/commit/b29b893d59f5a9a0a414669553bf689a3cf44587))

### [0.16.37](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.16.36...@anansi/eslint-plugin@0.16.37) (2023-11-18)

### 📦 Package

- Update linting packages ([#2228](https://github.com/ntucker/anansi/issues/2228)) ([4782f92](https://github.com/ntucker/anansi/commit/4782f92a579ca1254ae7a0c422e3578790e5e415))

### [0.16.36](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.16.35...@anansi/eslint-plugin@0.16.36) (2023-11-10)

### 📦 Package

- Update babel packages ([#2221](https://github.com/ntucker/anansi/issues/2221)) ([f67fc63](https://github.com/ntucker/anansi/commit/f67fc6369e902478aecbdb854b767f8d855d22ee))
- Update linting packages ([#2223](https://github.com/ntucker/anansi/issues/2223)) ([3ce1b3e](https://github.com/ntucker/anansi/commit/3ce1b3ec33a431ba67ba82f0a24bf39974c8435b))

### [0.16.35](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.16.34...@anansi/eslint-plugin@0.16.35) (2023-10-28)

### 📦 Package

- Update linting packages ([#2210](https://github.com/ntucker/anansi/issues/2210)) ([afa94f7](https://github.com/ntucker/anansi/commit/afa94f781136300fefd3d56b7974c9474fb7d839))

### [0.16.34](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.16.33...@anansi/eslint-plugin@0.16.34) (2023-10-15)

### 📦 Package

- Update linting packages ([#2197](https://github.com/ntucker/anansi/issues/2197)) ([1555721](https://github.com/ntucker/anansi/commit/15557218a7f2dfc7551b61c8dae8b76a5fb64e35))

### [0.16.33](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.16.32...@anansi/eslint-plugin@0.16.33) (2023-10-08)

### 📦 Package

- Update linting packages ([#2194](https://github.com/ntucker/anansi/issues/2194)) ([014389f](https://github.com/ntucker/anansi/commit/014389ff453cd8ef6444994de84338bc66d2f19b))

### [0.16.32](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.16.31...@anansi/eslint-plugin@0.16.32) (2023-09-23)

### 📦 Package

- Update linting packages ([#2178](https://github.com/ntucker/anansi/issues/2178)) ([ea57667](https://github.com/ntucker/anansi/commit/ea576672598a459b985452112f20920cbf1d2f95))

### [0.16.31](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.16.30...@anansi/eslint-plugin@0.16.31) (2023-09-15)

### 📦 Package

- Update linting packages ([#2167](https://github.com/ntucker/anansi/issues/2167)) ([98587ed](https://github.com/ntucker/anansi/commit/98587ed796740f1bc0fb84f878ddaadde0136959))

### [0.16.30](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.16.29...@anansi/eslint-plugin@0.16.30) (2023-09-05)

### 📦 Package

- Update linting packages to v6.6.0 ([#2159](https://github.com/ntucker/anansi/issues/2159)) ([3b61783](https://github.com/ntucker/anansi/commit/3b61783a285b02de2b0212baf087ecb1da2a3f82))

### [0.16.29](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.16.28...@anansi/eslint-plugin@0.16.29) (2023-09-04)

### 📦 Package

- Update babel packages to v7.22.15 ([#2155](https://github.com/ntucker/anansi/issues/2155)) ([afa9fb8](https://github.com/ntucker/anansi/commit/afa9fb8e060deca216f830cf55222285507c3212))

### [0.16.28](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.16.27...@anansi/eslint-plugin@0.16.28) (2023-08-30)

### 📦 Package

- Update linting packages ([#2150](https://github.com/ntucker/anansi/issues/2150)) ([c6c508d](https://github.com/ntucker/anansi/commit/c6c508d883eea7ffdd760bff90021a873810227c))

### [0.16.27](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.16.26...@anansi/eslint-plugin@0.16.27) (2023-08-27)

### 📦 Package

- Update babel packages ([#2142](https://github.com/ntucker/anansi/issues/2142)) ([df547a0](https://github.com/ntucker/anansi/commit/df547a046e0ebbca4e93e796d30ba2a669f1d657))
- Update linting packages ([#2128](https://github.com/ntucker/anansi/issues/2128)) ([b2106c7](https://github.com/ntucker/anansi/commit/b2106c73c503671f87b1fbda74d5a811277dbd51))
- Update linting packages ([#2138](https://github.com/ntucker/anansi/issues/2138)) ([182dcb5](https://github.com/ntucker/anansi/commit/182dcb54756497ac18c07fddf88a4bb2ebdba20b))
- Update linting packages ([#2144](https://github.com/ntucker/anansi/issues/2144)) ([ad24eaf](https://github.com/ntucker/anansi/commit/ad24eaff525d7dc66074c7539be64c50dd633b95))

### [0.16.26](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.16.25...@anansi/eslint-plugin@0.16.26) (2023-08-09)

### 📦 Package

- Update `eslint-config-prettier` to v9 ([#2118](https://github.com/ntucker/anansi/issues/2118)) ([bfd5538](https://github.com/ntucker/anansi/commit/bfd553854c57cb9dddc765ab604b54aecdca12ff))
- Update babel packages ([#2115](https://github.com/ntucker/anansi/issues/2115)) ([6070a83](https://github.com/ntucker/anansi/commit/6070a83916e91bb7449d26c2bbfa79536089d5bb))
- Update linting packages ([#2111](https://github.com/ntucker/anansi/issues/2111)) ([453de68](https://github.com/ntucker/anansi/commit/453de6881e53afb7f9656f8c9bc72c4f5dda4ed4))
- Update linting packages ([#2113](https://github.com/ntucker/anansi/issues/2113)) ([29c0a37](https://github.com/ntucker/anansi/commit/29c0a378ec636a71b725fce9cacb519a86e9cf8c))
- Update linting packages ([#2117](https://github.com/ntucker/anansi/issues/2117)) ([96e29ae](https://github.com/ntucker/anansi/commit/96e29ae47ab3943664900cc64f40c1c4496c33af))

### [0.16.25](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.16.24...@anansi/eslint-plugin@0.16.25) (2023-07-29)

### 📦 Package

- Update `eslint-config-prettier` to ^8.9.0 ([#2103](https://github.com/ntucker/anansi/issues/2103)) ([4f590d5](https://github.com/ntucker/anansi/commit/4f590d503c2d9c42f44e595944579529ef33591f))

### [0.16.24](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.16.23...@anansi/eslint-plugin@0.16.24) (2023-07-26)

### 📦 Package

- Update linting packages ([#2100](https://github.com/ntucker/anansi/issues/2100)) ([df1bf5a](https://github.com/ntucker/anansi/commit/df1bf5aad54d12e045b4b8075185f406d52cfd00))

### [0.16.23](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.16.22...@anansi/eslint-plugin@0.16.23) (2023-07-23)

### 📦 Package

- Update linting packages ([#2096](https://github.com/ntucker/anansi/issues/2096)) ([fc32031](https://github.com/ntucker/anansi/commit/fc3203185b1c5924d81502ea9b6ea9a951fc6305))

### [0.16.22](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.16.21...@anansi/eslint-plugin@0.16.22) (2023-07-14)

### 📦 Package

- Update babel packages to v7.22.9 ([#2089](https://github.com/ntucker/anansi/issues/2089)) ([5871101](https://github.com/ntucker/anansi/commit/5871101b30445e71657ddc201c72bd76388fad15))

### [0.16.21](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.16.20...@anansi/eslint-plugin@0.16.21) (2023-07-11)

### 📦 Package

- Update linting packages to v6 ([#2074](https://github.com/ntucker/anansi/issues/2074)) ([d9a88cb](https://github.com/ntucker/anansi/commit/d9a88cb82b6df4f051e46408e78cf293b98b2c90))
- Update prettier (major) ([#2085](https://github.com/ntucker/anansi/issues/2085)) ([cb88722](https://github.com/ntucker/anansi/commit/cb887226e2084d045010db441c980a09eecd4bad))

### [0.16.20](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.16.19...@anansi/eslint-plugin@0.16.20) (2023-07-06)

### 📦 Package

- Update babel packages ([#2081](https://github.com/ntucker/anansi/issues/2081)) ([f279266](https://github.com/ntucker/anansi/commit/f279266dfcb73ceaafb63c7978f794d3a16be41c))
- Update linting packages ([#2071](https://github.com/ntucker/anansi/issues/2071)) ([f62f2ec](https://github.com/ntucker/anansi/commit/f62f2ecb64598acd9989364d38b4c81f1766d137))

### [0.16.19](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.16.18...@anansi/eslint-plugin@0.16.19) (2023-07-04)

### 📦 Package

- Update babel packages to v7.22.6 ([#2067](https://github.com/ntucker/anansi/issues/2067)) ([82ff1fe](https://github.com/ntucker/anansi/commit/82ff1fe6611a4ca6833c84c536d787fe950be7ac))

### [0.16.18](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.16.17...@anansi/eslint-plugin@0.16.18) (2023-06-29)

### 📦 Package

- Update linting packages to v5.60.1 ([#2062](https://github.com/ntucker/anansi/issues/2062)) ([b77c2cb](https://github.com/ntucker/anansi/commit/b77c2cb05c98eccb14cf0bd330ffb0af47013e45))

### [0.16.17](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.16.16...@anansi/eslint-plugin@0.16.17) (2023-06-18)

### 📦 Package

- Update linting packages ([#2052](https://github.com/ntucker/anansi/issues/2052)) ([598d81e](https://github.com/ntucker/anansi/commit/598d81ea0c64bf04f03dba67503b5fbc20a8ce58))

### [0.16.16](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.16.15...@anansi/eslint-plugin@0.16.16) (2023-06-11)

### 📦 Package

- Update babel packages to v7.22.5 ([#2043](https://github.com/ntucker/anansi/issues/2043)) ([add85b0](https://github.com/ntucker/anansi/commit/add85b042cdc036c6ec83efbc0e0d2c82134bb4d))

### [0.16.15](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.16.14...@anansi/eslint-plugin@0.16.15) (2023-06-08)

### 📦 Package

- Update linting packages ([#2038](https://github.com/ntucker/anansi/issues/2038)) ([55d2495](https://github.com/ntucker/anansi/commit/55d2495d2c605b9213a7ba6dbeea2693a1f20d44))

### [0.16.14](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.16.13...@anansi/eslint-plugin@0.16.14) (2023-06-01)

### 📦 Package

- Update linting packages to v5.59.8 ([#2033](https://github.com/ntucker/anansi/issues/2033)) ([98aed9a](https://github.com/ntucker/anansi/commit/98aed9a48d789f96e5296c09fd037fd4b711cc9f))

### [0.16.13](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.16.12...@anansi/eslint-plugin@0.16.13) (2023-05-24)

### 📦 Package

- Update linting packages ([#2019](https://github.com/ntucker/anansi/issues/2019)) ([d352923](https://github.com/ntucker/anansi/commit/d352923f5b198f2c7e5c4485e7522665b12c41b7))

### [0.16.12](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.16.11...@anansi/eslint-plugin@0.16.12) (2023-05-17)

### 📦 Package

- Update linting packages to v5.59.6 ([#2012](https://github.com/ntucker/anansi/issues/2012)) ([d92945d](https://github.com/ntucker/anansi/commit/d92945d8c6b9dbe8c8b2f59f2ae64245ec5c3dd4))

### [0.16.11](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.16.10...@anansi/eslint-plugin@0.16.11) (2023-05-09)

### 📦 Package

- Update linting packages to v5.59.5 ([#2003](https://github.com/ntucker/anansi/issues/2003)) ([e69aebf](https://github.com/ntucker/anansi/commit/e69aebfd9db81d244bd17fd961025d71eeacea64))

### [0.16.10](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.16.9...@anansi/eslint-plugin@0.16.10) (2023-05-07)

### 📦 Package

- Update `@types/node` to v20 ([#1994](https://github.com/ntucker/anansi/issues/1994)) ([379a614](https://github.com/ntucker/anansi/commit/379a61487a585c9618c80a6d436e581931040c7f))
- Update babel packages to v7.21.8 ([#1988](https://github.com/ntucker/anansi/issues/1988)) ([aeb0099](https://github.com/ntucker/anansi/commit/aeb00991d7cc772a7e8f22316b715d22a0a6a98b))
- Update linting packages ([#1997](https://github.com/ntucker/anansi/issues/1997)) ([1d7ba48](https://github.com/ntucker/anansi/commit/1d7ba4854fd7160c91662fdee495ddb84f9483fd))

### [0.16.9](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.16.8...@anansi/eslint-plugin@0.16.9) (2023-04-25)

### 📦 Package

- Update linting packages to v5.59.1 ([#1980](https://github.com/ntucker/anansi/issues/1980)) ([383e369](https://github.com/ntucker/anansi/commit/383e369f849d6d061e75c5b8460c166ad2ac8489))

### [0.16.8](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.16.7...@anansi/eslint-plugin@0.16.8) (2023-04-19)

### 📦 Package

- Update linting packages to v5.59.0 ([#1968](https://github.com/ntucker/anansi/issues/1968)) ([7c62e53](https://github.com/ntucker/anansi/commit/7c62e5386c6f79f0b917ab16b619eeb3406c59c1))

### [0.16.7](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.16.6...@anansi/eslint-plugin@0.16.7) (2023-04-11)

### 📦 Package

- Update linting packages ([#1956](https://github.com/ntucker/anansi/issues/1956)) ([ec05286](https://github.com/ntucker/anansi/commit/ec05286582ff0f77d1a2f443b9c62389fbac8c18))

### [0.16.6](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.16.5...@anansi/eslint-plugin@0.16.6) (2023-04-05)

### 📦 Package

- Update `eslint-import-resolver-typescript` to ^3.5.5 ([#1946](https://github.com/ntucker/anansi/issues/1946)) ([8c4d928](https://github.com/ntucker/anansi/commit/8c4d9285531809ca24e77361eb1407bd21487d28))
- Update linting packages to v5.57.1 ([#1939](https://github.com/ntucker/anansi/issues/1939)) ([ffc63a6](https://github.com/ntucker/anansi/commit/ffc63a64e03ef532ed6460ff4953785a3ced0330))

### [0.16.5](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.16.4...@anansi/eslint-plugin@0.16.5) (2023-03-31)

### 📦 Package

- Update linting packages ([#1929](https://github.com/ntucker/anansi/issues/1929)) ([016d477](https://github.com/ntucker/anansi/commit/016d477b761c7746e3ff6b9dd9b0f1054368b09d))
- Update linting packages to v5.57.0 ([#1925](https://github.com/ntucker/anansi/issues/1925)) ([edd9649](https://github.com/ntucker/anansi/commit/edd9649b8ba150d0939fb8ac554d6e0f1b615f2b))

### [0.16.4](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.16.3...@anansi/eslint-plugin@0.16.4) (2023-03-26)

### 📦 Package

- Add missing packages ([c8b0596](https://github.com/ntucker/anansi/commit/c8b0596fcdeb1cd4a48100c2baf052b5ffb27e22))
- Add missing packages ([aee7ef8](https://github.com/ntucker/anansi/commit/aee7ef83a19e352ff7ee03cd89914810ebf1ed6f))

### [0.16.3](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.16.2...@anansi/eslint-plugin@0.16.3) (2023-03-21)

### 📦 Package

- Update linting packages ([#1905](https://github.com/ntucker/anansi/issues/1905)) ([99f1a20](https://github.com/ntucker/anansi/commit/99f1a20878b805c56f6145705f52073e618ef734))

### [0.16.2](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.16.1...@anansi/eslint-plugin@0.16.2) (2023-03-15)

### 📦 Package

- Update babel packages ([#1879](https://github.com/ntucker/anansi/issues/1879)) ([6edf54a](https://github.com/ntucker/anansi/commit/6edf54a08da22a5b092e162b2d5c6a057f7153b8))
- Update linting packages ([#1884](https://github.com/ntucker/anansi/issues/1884)) ([4539f49](https://github.com/ntucker/anansi/commit/4539f49ded637ac9b0b9bbbe65d361e5584dbf82))

### [0.16.1](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.16.0...@anansi/eslint-plugin@0.16.1) (2023-03-09)

### 📦 Package

- Update linting packages ([#1869](https://github.com/ntucker/anansi/issues/1869)) ([61cbeb8](https://github.com/ntucker/anansi/commit/61cbeb8033be18eb04e194126f4f9942fd0eef3b))

## [0.16.0](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.15.4...@anansi/eslint-plugin@0.16.0) (2023-02-28)

### 🚀 Features

- Support TypeScript 5.0 ([0aab1f9](https://github.com/ntucker/anansi/commit/0aab1f9bc0d4af803217184f65f8f7642c4acd4c))

### [0.15.4](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.15.3...@anansi/eslint-plugin@0.15.4) (2023-02-26)

### 📦 Package

- Update linting packages ([#1855](https://github.com/ntucker/anansi/issues/1855)) ([b045465](https://github.com/ntucker/anansi/commit/b045465b7ab8427a4d65ff728420e37d34682d50))

### [0.15.3](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.15.2...@anansi/eslint-plugin@0.15.3) (2023-02-14)

### 💅 Enhancement

- Allow unused '_' variable to help destructuring ([5471dd5](https://github.com/ntucker/anansi/commit/5471dd56f37f48484cc5bf838277e0ba6563e7b6))

### [0.15.2](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.15.1...@anansi/eslint-plugin@0.15.2) (2023-02-09)

### 📦 Package

- Update linting packages ([#1843](https://github.com/ntucker/anansi/issues/1843)) ([8b16650](https://github.com/ntucker/anansi/commit/8b1665004bb902c1021587597785edd5861e987b))

### [0.15.1](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.15.0...@anansi/eslint-plugin@0.15.1) (2023-01-29)

### 📦 Package

- Update `@babel/eslint-parser` to ^7.19.1 ([#1836](https://github.com/ntucker/anansi/issues/1836)) ([7d2dae5](https://github.com/ntucker/anansi/commit/7d2dae57ca1aaf32eead93571fc0ff8698a0f169))
- Update linting packages ([#1834](https://github.com/ntucker/anansi/issues/1834)) ([02e974e](https://github.com/ntucker/anansi/commit/02e974e1105a43a4e88fcf725eb57ccabdacaf31))

## [0.15.0](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.14.4...@anansi/eslint-plugin@0.15.0) (2022-11-10)

### ⚠ 💥 BREAKING CHANGES

- imports are sorted

### 🚀 Features

- Sort imports (after grouping) ([4eda1a9](https://github.com/ntucker/anansi/commit/4eda1a9d140513a3b08b438be0e80984ad9a0fca))

### [0.14.4](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.14.3...@anansi/eslint-plugin@0.14.4) (2022-11-07)

### 💅 Enhancement

- Do not ban {} type ([5b669e1](https://github.com/ntucker/anansi/commit/5b669e18d5b7ba95b7c34b6269217c91a48eba62))

### [0.14.3](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.14.2...@anansi/eslint-plugin@0.14.3) (2022-10-10)

### 💅 Enhancement

- Support mjs ([0aae8b4](https://github.com/ntucker/anansi/commit/0aae8b463152702d9bde712dea78dedc209efa41))

### [0.14.2](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.14.1...@anansi/eslint-plugin@0.14.2) (2022-07-23)

### 🐛 Bug Fix

- @typescript-eslint/eslint-plugin must be peerDep ([b7bb1e9](https://github.com/ntucker/anansi/commit/b7bb1e9f29f501a591513f293cbf4a73057024c7))

### [0.14.1](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.14.0...@anansi/eslint-plugin@0.14.1) (2022-07-19)

### 💅 Enhancement

- Better typescript support for import rules ([3f8aa6b](https://github.com/ntucker/anansi/commit/3f8aa6b05237f05b71c8cee987f7aecab78f7540))

## [0.14.0](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.13.0...@anansi/eslint-plugin@0.14.0) (2022-06-29)

### ⚠ 💥 BREAKING CHANGES

- eslint-import-resolver-typescript major

Co-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>

### 📦 Package

- Update `eslint-import-resolver-typescript` to v3 ([#1564](https://github.com/ntucker/anansi/issues/1564)) ([5401aef](https://github.com/ntucker/anansi/commit/5401aefea92b2c59c472677d9046d6370b5afb16))

## [0.13.0](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.12.10...@anansi/eslint-plugin@0.13.0) (2022-05-18)

### 🚀 Features

- Support TypeScript 4.7 file extensions ([5fb9037](https://github.com/ntucker/anansi/commit/5fb90375884327cf1e88d320323cd0d7f014b54a))

### [0.12.10](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.12.9...@anansi/eslint-plugin@0.12.10) (2022-04-16)

### 💅 Enhancement

- Allow unused ...rest siblings ([da7aa85](https://github.com/ntucker/anansi/commit/da7aa85643be89872ed650837e593c4be3eb3155))

### [0.12.9](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.12.8...@anansi/eslint-plugin@0.12.9) (2022-02-16)

### 🐛 Bug Fix

- Provide transitive dep for @babel/eslint-parser ([ed231b7](https://github.com/ntucker/anansi/commit/ed231b7fe40dfff0e67c5bb8a86f6216e37e635e))

### 📦 Package

- Update `eslint` to v8 ([#1413](https://github.com/ntucker/anansi/issues/1413)) ([59f4ec4](https://github.com/ntucker/anansi/commit/59f4ec4d729ff35a72656fef7524e2cbe6536eb9))

### [0.12.8](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.12.7...@anansi/eslint-plugin@0.12.8) (2022-02-09)

### 📦 Package

- bump @typescript-eslint/eslint-plugin from 5.10.2 to 5.11.0 ([#1381](https://github.com/ntucker/anansi/issues/1381)) ([b4e825e](https://github.com/ntucker/anansi/commit/b4e825e366e6068aa22547860dde8eb49ca44616))
- bump @typescript-eslint/parser from 5.10.2 to 5.11.0 ([#1375](https://github.com/ntucker/anansi/issues/1375)) ([4734b58](https://github.com/ntucker/anansi/commit/4734b58b57fa2cd9eaa08749118552658b2bdf2b))

### [0.12.7](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.12.6...@anansi/eslint-plugin@0.12.7) (2022-02-03)

### 📦 Package

- Babel 7.17.0 ([1c35d00](https://github.com/ntucker/anansi/commit/1c35d00070c23facbdbbc90ced0e54beb694b3e6))

### [0.12.6](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.12.5...@anansi/eslint-plugin@0.12.6) (2022-02-02)

### 📦 Package

- bump @typescript-eslint/eslint-plugin from 5.10.1 to 5.10.2 ([#1342](https://github.com/ntucker/anansi/issues/1342)) ([81b946f](https://github.com/ntucker/anansi/commit/81b946f975ec086e802f44701e4be9bde2d1c037))
- bump @typescript-eslint/parser from 5.10.1 to 5.10.2 ([#1339](https://github.com/ntucker/anansi/issues/1339)) ([3648f29](https://github.com/ntucker/anansi/commit/3648f29ec17db711bf44f30261d3b82df637c0bc))

### [0.12.5](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.12.4...@anansi/eslint-plugin@0.12.5) (2022-01-28)

### 📦 Package

- bump @typescript-eslint/eslint-plugin from 5.10.0 to 5.10.1 ([#1316](https://github.com/ntucker/anansi/issues/1316)) ([47a4a38](https://github.com/ntucker/anansi/commit/47a4a385e64bcc4fca14e5a654ed0fcbfd2f497f))
- bump @typescript-eslint/parser from 5.10.0 to 5.10.1 ([#1317](https://github.com/ntucker/anansi/issues/1317)) ([c5070a5](https://github.com/ntucker/anansi/commit/c5070a5b598ab0e692cd13a8a9d32220e527d5aa))

### [0.12.4](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.12.3...@anansi/eslint-plugin@0.12.4) (2022-01-21)

### 📦 Package

- bump @typescript-eslint/eslint-plugin from 5.9.1 to 5.10.0 ([#1295](https://github.com/ntucker/anansi/issues/1295)) ([c3ff6c7](https://github.com/ntucker/anansi/commit/c3ff6c7a55e9b7ce26f7bce3dd1e1a7db791d3d2))
- bump @typescript-eslint/parser from 5.9.1 to 5.10.0 ([#1278](https://github.com/ntucker/anansi/issues/1278)) ([e31f912](https://github.com/ntucker/anansi/commit/e31f912e052a7003d42c07976abc8405d319016f))

### [0.12.3](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.12.2...@anansi/eslint-plugin@0.12.3) (2022-01-12)

### 📦 Package

- bump @typescript-eslint/eslint-plugin from 5.9.0 to 5.9.1 ([#1252](https://github.com/ntucker/anansi/issues/1252)) ([b202f1d](https://github.com/ntucker/anansi/commit/b202f1da808da4563a89f59078c528dd77d7403f))
- bump @typescript-eslint/parser from 5.9.0 to 5.9.1 ([#1264](https://github.com/ntucker/anansi/issues/1264)) ([2cc4c6f](https://github.com/ntucker/anansi/commit/2cc4c6f55fe71102726cf20f90d50f502a289ec8))

### [0.12.2](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.12.1...@anansi/eslint-plugin@0.12.2) (2022-01-06)

### 📦 Package

- bump @typescript-eslint/eslint-plugin from 5.7.0 to 5.8.0 ([#1163](https://github.com/ntucker/anansi/issues/1163)) ([7a5fcf9](https://github.com/ntucker/anansi/commit/7a5fcf9e224c7d852c376d2e0f8880d233873fe1))
- bump @typescript-eslint/eslint-plugin from 5.8.0 to 5.8.1 ([#1198](https://github.com/ntucker/anansi/issues/1198)) ([976c3fe](https://github.com/ntucker/anansi/commit/976c3fed69170bdcb73cda973e9d6b28915c5810))
- bump @typescript-eslint/eslint-plugin from 5.8.1 to 5.9.0 ([#1227](https://github.com/ntucker/anansi/issues/1227)) ([718abef](https://github.com/ntucker/anansi/commit/718abef1162938ff10f39ad7faf01b2f9fe84aed))
- bump @typescript-eslint/parser from 5.7.0 to 5.8.0 ([#1173](https://github.com/ntucker/anansi/issues/1173)) ([3831431](https://github.com/ntucker/anansi/commit/3831431e301dffc2760f5776e3e1426f8db07b0e))
- bump @typescript-eslint/parser from 5.8.0 to 5.8.1 ([#1203](https://github.com/ntucker/anansi/issues/1203)) ([e84cbec](https://github.com/ntucker/anansi/commit/e84cbec5b5334fe5317e14b4108d6819c34d5e50))
- bump @typescript-eslint/parser from 5.8.1 to 5.9.0 ([#1233](https://github.com/ntucker/anansi/issues/1233)) ([64776ea](https://github.com/ntucker/anansi/commit/64776ea9c53f6d4cea07154e5ec8b86b177d25cc))

### [0.12.1](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.12.0...@anansi/eslint-plugin@0.12.1) (2021-12-19)

### 📦 Package

- typescript-eslint ([762ce23](https://github.com/ntucker/anansi/commit/762ce2338c3a68229cb7b4434e523d9bc4b0da60))

## [0.12.0](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.11.28...@anansi/eslint-plugin@0.12.0) (2021-11-21)

### ⚠ 💥 BREAKING CHANGES

- https://github.com/typescript-eslint/typescript-eslint/releases/tag/v5.0.0

### 📦 Package

- @typescript-eslint/eslint-plugin, @typescript-eslint/parser major ([#1115](https://github.com/ntucker/anansi/issues/1115)) ([220456b](https://github.com/ntucker/anansi/commit/220456b9c1d826612fcf2b52ee3a451801825cc5))
- bump @babel/eslint-parser from 7.15.8 to 7.16.0 ([#1053](https://github.com/ntucker/anansi/issues/1053)) ([a831b3d](https://github.com/ntucker/anansi/commit/a831b3d4783d3b7b13a28c393d1253cffe95c6dd))
- bump @babel/eslint-parser from 7.16.0 to 7.16.3 ([#1080](https://github.com/ntucker/anansi/issues/1080)) ([2cd260b](https://github.com/ntucker/anansi/commit/2cd260b773f14dee1ec3ffea6691fe0c5a256bbf))
- bump eslint-import-resolver-webpack from 0.13.1 to 0.13.2 ([#1015](https://github.com/ntucker/anansi/issues/1015)) ([c81ff63](https://github.com/ntucker/anansi/commit/c81ff63cb38e5d3a6a12d9f04cc3665f20ef6432))
- bump eslint-plugin-jsx-a11y from 6.4.1 to 6.5.1 ([#1087](https://github.com/ntucker/anansi/issues/1087)) ([3dce792](https://github.com/ntucker/anansi/commit/3dce7923b4d948c200192413797ca64da000a3c5))

### [0.11.28](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.11.27...@anansi/eslint-plugin@0.11.28) (2021-10-14)

### 📦 Package

- bump @babel/eslint-parser from 7.15.4 to 7.15.7 ([#881](https://github.com/ntucker/anansi/issues/881)) ([6673018](https://github.com/ntucker/anansi/commit/6673018d11f7888fb0272ccc2b9216c166f7d42b))
- bump @babel/eslint-parser from 7.15.7 to 7.15.8 ([#954](https://github.com/ntucker/anansi/issues/954)) ([99f2658](https://github.com/ntucker/anansi/commit/99f26588743ee104fede58237b07ed390074dc72))
- bump @typescript-eslint/eslint-plugin from 4.31.1 to 4.31.2 ([#890](https://github.com/ntucker/anansi/issues/890)) ([89ad474](https://github.com/ntucker/anansi/commit/89ad474745ca386ecef7ddb22e5be445538b15ff))
- bump @typescript-eslint/eslint-plugin from 4.31.2 to 4.32.0 ([#904](https://github.com/ntucker/anansi/issues/904)) ([8b445dd](https://github.com/ntucker/anansi/commit/8b445dda43e272874fa3cc157eaa96f78a9524c6))
- bump @typescript-eslint/eslint-plugin from 4.32.0 to 4.33.0 ([#936](https://github.com/ntucker/anansi/issues/936)) ([435dc08](https://github.com/ntucker/anansi/commit/435dc087e30c2749550d34da60f46a6e7fee0ddc))
- bump @typescript-eslint/parser from 4.31.1 to 4.31.2 ([#893](https://github.com/ntucker/anansi/issues/893)) ([d4ee536](https://github.com/ntucker/anansi/commit/d4ee536462584192980b323c7bec323bd4b578d9))
- bump @typescript-eslint/parser from 4.31.2 to 4.32.0 ([#905](https://github.com/ntucker/anansi/issues/905)) ([7e371a1](https://github.com/ntucker/anansi/commit/7e371a15614224bf4ad16517fdfaa1bf305bba10))
- bump @typescript-eslint/parser from 4.32.0 to 4.33.0 ([#937](https://github.com/ntucker/anansi/issues/937)) ([29cc652](https://github.com/ntucker/anansi/commit/29cc652b2271392daf0bb6e0209ab19be3301759))

### [0.11.27](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.11.26...@anansi/eslint-plugin@0.11.27) (2021-09-15)

### 📦 Package

- bump @typescript-eslint/eslint-plugin from 4.31.0 to 4.31.1 ([#868](https://github.com/ntucker/anansi/issues/868)) ([9f54440](https://github.com/ntucker/anansi/commit/9f54440b483336edf5eb29b8cb359cea0f44aba1))
- bump @typescript-eslint/parser from 4.31.0 to 4.31.1 ([#861](https://github.com/ntucker/anansi/issues/861)) ([f84ca7e](https://github.com/ntucker/anansi/commit/f84ca7e9058ff71991ba7c074b78c35a5fcbb033))
- bump eslint-import-resolver-typescript from 2.4.0 to 2.5.0 ([#858](https://github.com/ntucker/anansi/issues/858)) ([cbf1044](https://github.com/ntucker/anansi/commit/cbf10449928b557afabbf9a5f7ea28dbb4c3c18f))

### [0.11.26](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.11.25...@anansi/eslint-plugin@0.11.26) (2021-09-11)

### 📦 Package

- bump @babel/eslint-parser from 7.15.0 to 7.15.4 ([#829](https://github.com/ntucker/anansi/issues/829)) ([1bed791](https://github.com/ntucker/anansi/commit/1bed791ffcb2236dcf77fa86b3787514fb146a08))
- bump @typescript-eslint/eslint-plugin from 4.30.0 to 4.31.0 ([#835](https://github.com/ntucker/anansi/issues/835)) ([0c5b135](https://github.com/ntucker/anansi/commit/0c5b1355153d724bcbf138ffaf990050ba5c20a5))
- bump @typescript-eslint/parser from 4.30.0 to 4.31.0 ([#831](https://github.com/ntucker/anansi/issues/831)) ([f628ba4](https://github.com/ntucker/anansi/commit/f628ba43e3b7bcb0a23b0be432b19342fc3b821f))

### [0.11.25](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.11.24...@anansi/eslint-plugin@0.11.25) (2021-08-31)

### 📦 Package

- [@typescript-eslint](https://github.com/typescript-eslint) - support class static blocks ([d410902](https://github.com/ntucker/anansi/commit/d410902dae10943180a08a4115e32dc6ee8768d0))
- eslint-plugin-prettier, eslint-plugin-react ([04d073a](https://github.com/ntucker/anansi/commit/04d073a07a169c31f06176e88ba0ff24b33d336f))

### [0.11.24](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.11.23...@anansi/eslint-plugin@0.11.24) (2021-08-24)

### 📦 Package

- bump @typescript-eslint/eslint-plugin from 4.29.2 to 4.29.3 ([#762](https://github.com/ntucker/anansi/issues/762)) ([36213b6](https://github.com/ntucker/anansi/commit/36213b60327bfbb93f48fe0032544144babe7ae5))
- bump @typescript-eslint/parser from 4.29.2 to 4.29.3 ([#766](https://github.com/ntucker/anansi/issues/766)) ([ced5c33](https://github.com/ntucker/anansi/commit/ced5c33665c281084e78d0408d79757d126f62db))

### [0.11.23](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.11.22...@anansi/eslint-plugin@0.11.23) (2021-08-21)

### 📦 Package

- bump @typescript-eslint/eslint-plugin from 4.29.1 to 4.29.2 ([#743](https://github.com/ntucker/anansi/issues/743)) ([aed8861](https://github.com/ntucker/anansi/commit/aed8861f71d71f0a1a572179ca67a984317b44eb))
- bump @typescript-eslint/parser from 4.29.1 to 4.29.2 ([#745](https://github.com/ntucker/anansi/issues/745)) ([0fadb9f](https://github.com/ntucker/anansi/commit/0fadb9fee8148bd4c27156ec8aec4d70a57aa48a))

### [0.11.22](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.11.21...@anansi/eslint-plugin@0.11.22) (2021-08-16)

### 📦 Package

- bump @typescript-eslint/eslint-plugin from 4.29.0 to 4.29.1 ([#717](https://github.com/ntucker/anansi/issues/717)) ([e322642](https://github.com/ntucker/anansi/commit/e322642da197a3269c8dae2cb6a10ebf1ff9a5d4))
- bump @typescript-eslint/parser from 4.29.0 to 4.29.1 ([#733](https://github.com/ntucker/anansi/issues/733)) ([89f31fa](https://github.com/ntucker/anansi/commit/89f31fae80a0c6f7055cac806120b6951a82a785))

### [0.11.21](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.11.20...@anansi/eslint-plugin@0.11.21) (2021-08-05)

### 📦 Package

- bump @babel/eslint-parser from 7.14.7 to 7.14.9 ([#693](https://github.com/ntucker/anansi/issues/693)) ([91bd6e7](https://github.com/ntucker/anansi/commit/91bd6e74a6a1f17df2ccf12aedd917744c397622))
- bump @babel/eslint-parser from 7.14.9 to 7.15.0 ([#707](https://github.com/ntucker/anansi/issues/707)) ([403654a](https://github.com/ntucker/anansi/commit/403654a79f8240a90c11f86a9ecd576fddfa809c))
- bump @typescript-eslint/eslint-plugin from 4.28.5 to 4.29.0 ([#697](https://github.com/ntucker/anansi/issues/697)) ([0ede9e1](https://github.com/ntucker/anansi/commit/0ede9e1bcaabd2ae2415856e08ad86a6e6352881))
- bump @typescript-eslint/parser from 4.28.5 to 4.29.0 ([#691](https://github.com/ntucker/anansi/issues/691)) ([04419b9](https://github.com/ntucker/anansi/commit/04419b97e2edbf0e2d49545845e16d60c8f079e4))

### [0.11.20](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.11.19...@anansi/eslint-plugin@0.11.20) (2021-07-28)

### 📦 Package

- bump @typescript-eslint/eslint-plugin from 4.28.4 to 4.28.5 ([#658](https://github.com/ntucker/anansi/issues/658)) ([be8e919](https://github.com/ntucker/anansi/commit/be8e91921e3b94bb343e75c84f40a733d6cb9310))
- bump @typescript-eslint/parser from 4.28.4 to 4.28.5 ([#657](https://github.com/ntucker/anansi/issues/657)) ([1959b13](https://github.com/ntucker/anansi/commit/1959b13f6ddae8ec98bdbbb6cbad9b4ec1ed1f4b))

### [0.11.19](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.11.18...@anansi/eslint-plugin@0.11.19) (2021-07-20)

### 📦 Package

- bump @typescript-eslint/eslint-plugin from 4.28.3 to 4.28.4 ([#634](https://github.com/ntucker/anansi/issues/634)) ([62f800a](https://github.com/ntucker/anansi/commit/62f800ac8978d4a711bb3c5602772070dee754ed))
- bump @typescript-eslint/parser from 4.28.3 to 4.28.4 ([#635](https://github.com/ntucker/anansi/issues/635)) ([703e74c](https://github.com/ntucker/anansi/commit/703e74caf5e4a657ac204cc47f236cb2bf56bf57))

### [0.11.18](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.11.17...@anansi/eslint-plugin@0.11.18) (2021-07-14)

### 📦 Package

- bump @typescript-eslint/eslint-plugin from 4.28.2 to 4.28.3 ([#609](https://github.com/ntucker/anansi/issues/609)) ([720369a](https://github.com/ntucker/anansi/commit/720369a45534adde235715b24046513adcf7118f))
- bump @typescript-eslint/parser from 4.28.2 to 4.28.3 ([#608](https://github.com/ntucker/anansi/issues/608)) ([2d36218](https://github.com/ntucker/anansi/commit/2d36218f31b839790a7cbc3ea1c6370aecf70bc1))

### [0.11.17](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.11.16...@anansi/eslint-plugin@0.11.17) (2021-07-11)

### 📦 Package

- bump @typescript-eslint/eslint-plugin from 4.28.1 to 4.28.2 ([#570](https://github.com/ntucker/anansi/issues/570)) ([d58ea4b](https://github.com/ntucker/anansi/commit/d58ea4bd4a563fdfece59a6635a1ba0be4c562e5))
- bump @typescript-eslint/parser from 4.28.1 to 4.28.2 ([#571](https://github.com/ntucker/anansi/issues/571)) ([2cc3a2a](https://github.com/ntucker/anansi/commit/2cc3a2a02627c38a78da5dc73638eb93e06c3745))

### [0.11.16](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.11.15...@anansi/eslint-plugin@0.11.16) (2021-06-29)

### 📦 Package

- bump @typescript-eslint/eslint-plugin from 4.28.0 to 4.28.1 ([#528](https://github.com/ntucker/anansi/issues/528)) ([c7733a3](https://github.com/ntucker/anansi/commit/c7733a3f8885f1a0c43e8327c54e587fc82a3c7c))
- bump @typescript-eslint/parser from 4.28.0 to 4.28.1 ([#529](https://github.com/ntucker/anansi/issues/529)) ([9f0df24](https://github.com/ntucker/anansi/commit/9f0df24ba32513e47d61d57505fbb2115eac36a5))

### [0.11.15](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.11.14...@anansi/eslint-plugin@0.11.15) (2021-06-23)

### 📦 Package

- bump @babel/eslint-parser from 7.14.5 to 7.14.7 ([#495](https://github.com/ntucker/anansi/issues/495)) ([5679b17](https://github.com/ntucker/anansi/commit/5679b17e1a917f1daf90dae492a86114862bcd43))
- bump @typescript-eslint/eslint-plugin from 4.27.0 to 4.28.0 ([#497](https://github.com/ntucker/anansi/issues/497)) ([d57606d](https://github.com/ntucker/anansi/commit/d57606dfdb3aaee20fbdb656c1beaec5f4b92df9))
- bump @typescript-eslint/parser from 4.27.0 to 4.28.0 ([#501](https://github.com/ntucker/anansi/issues/501)) ([447a0f0](https://github.com/ntucker/anansi/commit/447a0f05718d6342d071fad99553cd6e71044721))

### [0.11.14](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.11.13...@anansi/eslint-plugin@0.11.14) (2021-06-19)

### 📦 Package

- bump @typescript-eslint/eslint-plugin from 4.26.1 to 4.27.0 ([#473](https://github.com/ntucker/anansi/issues/473)) ([26e7f4f](https://github.com/ntucker/anansi/commit/26e7f4f1f6c82f586ba2b43b0f8119d4adc5121b))
- bump @typescript-eslint/parser from 4.26.1 to 4.27.0 ([#477](https://github.com/ntucker/anansi/issues/477)) ([4adafbf](https://github.com/ntucker/anansi/commit/4adafbf89cbdcf2e704bc2242574c7b9701d6099))

### [0.11.13](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.11.12...@anansi/eslint-plugin@0.11.13) (2021-06-11)

### 📦 Package

- postcss, postcss-loader, @babel/eslint-parser ([925bff7](https://github.com/ntucker/anansi/commit/925bff78022744a0d9e01bff6dbafc286d8afb2a))

### [0.11.12](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.11.11...@anansi/eslint-plugin@0.11.12) (2021-06-09)

### 📦 Package

- bump @typescript-eslint/eslint-plugin from 4.26.0 to 4.26.1 ([#433](https://github.com/ntucker/anansi/issues/433)) ([bfbb8b9](https://github.com/ntucker/anansi/commit/bfbb8b94a8fab309699159e5c87df1e186452017))
- bump @typescript-eslint/parser from 4.26.0 to 4.26.1 ([#440](https://github.com/ntucker/anansi/issues/440)) ([8e3492d](https://github.com/ntucker/anansi/commit/8e3492dee37ef7750609e7379e88e88158fa3521))

### [0.11.11](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.11.10...@anansi/eslint-plugin@0.11.11) (2021-06-02)

### 📦 Package

- bump @typescript-eslint/eslint-plugin from 4.25.0 to 4.26.0 ([#407](https://github.com/ntucker/anansi/issues/407)) ([8798012](https://github.com/ntucker/anansi/commit/8798012498c36b6590d11133f8d5c2abd5854320))
- bump @typescript-eslint/parser from 4.25.0 to 4.26.0 ([#404](https://github.com/ntucker/anansi/issues/404)) ([a9a1637](https://github.com/ntucker/anansi/commit/a9a1637b81564b72f201c969def5f64705dfb71a))

### [0.11.10](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.11.9...@anansi/eslint-plugin@0.11.10) (2021-05-29)

### 📦 Package

- bump @babel/eslint-parser from 7.14.3 to 7.14.4 ([#396](https://github.com/ntucker/anansi/issues/396)) ([5361e05](https://github.com/ntucker/anansi/commit/5361e0506dabaa947623237a3d2e73a36906134a))

### [0.11.9](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.11.8...@anansi/eslint-plugin@0.11.9) (2021-05-25)

### 📦 Package

- @typescript-eslint/eslint-plugin ([634c5d4](https://github.com/ntucker/anansi/commit/634c5d4427635bf0adc2c2d84a30dccc3fedda06))
- bump @typescript-eslint/parser from 4.24.0 to 4.25.0 ([#374](https://github.com/ntucker/anansi/issues/374)) ([1ab16c9](https://github.com/ntucker/anansi/commit/1ab16c9574fa50f723169cbe4aced075dbaf9eb7))

### [0.11.8](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.11.7...@anansi/eslint-plugin@0.11.8) (2021-05-22)

### 💅 Enhancement

- Promise is defined ([0a3eb54](https://github.com/ntucker/anansi/commit/0a3eb54f9cfdebed71863f8d30e4bb44b2991e45))

### [0.11.7](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.11.6...@anansi/eslint-plugin@0.11.7) (2021-05-18)

### 📦 Package

- bump @babel/eslint-parser from 7.14.2 to 7.14.3 ([#348](https://github.com/ntucker/anansi/issues/348)) ([48e7356](https://github.com/ntucker/anansi/commit/48e7356886c331ba3c43e3029876f44da174bf55))
- bump @typescript-eslint/eslint-plugin from 4.23.0 to 4.24.0 ([#354](https://github.com/ntucker/anansi/issues/354)) ([1649dd1](https://github.com/ntucker/anansi/commit/1649dd1ddec69c38dc54174660c212f8e38643ec))
- bump @typescript-eslint/parser from 4.23.0 to 4.24.0 ([#353](https://github.com/ntucker/anansi/issues/353)) ([bef1a13](https://github.com/ntucker/anansi/commit/bef1a133ca7556442e6d6af99dd698afaf8cec63))

### [0.11.6](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.11.5...@anansi/eslint-plugin@0.11.6) (2021-05-15)

### 📦 Package

- bump eslint-import-resolver-webpack from 0.13.0 to 0.13.1 ([#338](https://github.com/ntucker/anansi/issues/338)) ([18dce8d](https://github.com/ntucker/anansi/commit/18dce8d77874376c33f64df4ccbd2925b822ec59))

### [0.11.5](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.11.4...@anansi/eslint-plugin@0.11.5) (2021-05-14)

### 📦 Package

- bump @babel/eslint-parser from 7.13.14 to 7.14.2 ([#334](https://github.com/ntucker/anansi/issues/334)) ([fda8ac7](https://github.com/ntucker/anansi/commit/fda8ac73c33a7c946b04670e47681433512de086))

### [0.11.4](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.11.3...@anansi/eslint-plugin@0.11.4) (2021-05-12)

### 📦 Package

- bump @typescript-eslint/eslint-plugin from 4.22.1 to 4.23.0 ([#321](https://github.com/ntucker/anansi/issues/321)) ([c66071b](https://github.com/ntucker/anansi/commit/c66071be4bc8532bf57abc510575a6c530b7f1d6))
- bump @typescript-eslint/parser from 4.22.1 to 4.23.0 ([#317](https://github.com/ntucker/anansi/issues/317)) ([027dfbc](https://github.com/ntucker/anansi/commit/027dfbcbb4da8e5921940c8977b077073dea1538))

### [0.11.3](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.11.2...@anansi/eslint-plugin@0.11.3) (2021-05-11)

### 📦 Package

- bump prettier from 2.2.1 to 2.3.0 ([#314](https://github.com/ntucker/anansi/issues/314)) ([431d113](https://github.com/ntucker/anansi/commit/431d113fca3318b21970447819ccb0bb1cc61121))

### [0.11.2](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.11.1...@anansi/eslint-plugin@0.11.2) (2021-05-05)

### 📦 Package

- bump @typescript-eslint/eslint-plugin from 4.22.0 to 4.22.1 ([#294](https://github.com/ntucker/anansi/issues/294)) ([3f2d34a](https://github.com/ntucker/anansi/commit/3f2d34a4882f1eaeaca8995eda916d2023e80608))
- bump @typescript-eslint/parser from 4.22.0 to 4.22.1 ([#296](https://github.com/ntucker/anansi/issues/296)) ([c6be7f1](https://github.com/ntucker/anansi/commit/c6be7f181de37475fc076d3d8ec21fa19f8c55b3))

### [0.11.1](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.11.0...@anansi/eslint-plugin@0.11.1) (2021-04-27)

### 📦 Package

- bump eslint-config-prettier from 8.2.0 to 8.3.0 ([#259](https://github.com/ntucker/anansi/issues/259)) ([ea936fc](https://github.com/ntucker/anansi/commit/ea936fc10ffc208fe2457854d6e8b94c5e6cc6e8))

## [0.11.0](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.10.7...@anansi/eslint-plugin@0.11.0) (2021-04-15)

### ⚠ 💥 BREAKING CHANGES

- plugin:@anansi/flow -> plugin:@anansi/javascript

### 💅 Enhancement

- Don't require babel config resolution for linting ([952faf9](https://github.com/ntucker/anansi/commit/952faf9433268f8cbf8f467d3391867e019694c6))
- Remove flowtype support ([a91a4d2](https://github.com/ntucker/anansi/commit/a91a4d24de8eb6955fe5d5e8a0fb00c0dce1226e))

### [0.10.7](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.10.6...@anansi/eslint-plugin@0.10.7) (2021-04-14)

### 📦 Package

- typescript-eslint, eslint-config-prettier, eslint-plugin-flowtype ([1284188](https://github.com/ntucker/anansi/commit/1284188dd8a8e4663c3c4c6d009a70dc2998539c))

### [0.10.6](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.10.5...@anansi/eslint-plugin@0.10.6) (2021-04-12)

### 💅 Enhancement

- Use typescript import resolver for typescript ([de0d627](https://github.com/ntucker/anansi/commit/de0d62765ee31a959bed6c88a717c39b31124487))

### [0.10.5](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.10.4...@anansi/eslint-plugin@0.10.5) (2021-04-11)

### 📦 Package

- typescript-eslint, eslint-plugin-flowtype ([94bb3d0](https://github.com/ntucker/anansi/commit/94bb3d0c001c91303fd1ced38b015376f717d485))

### [0.10.4](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.10.3...@anansi/eslint-plugin@0.10.4) (2021-03-30)

### 📦 Package

- typescript-eslint ([b318e77](https://github.com/ntucker/anansi/commit/b318e77fe358a2a7b4f7766b8df8f957d32bac5c))

### [0.10.3](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.10.2...@anansi/eslint-plugin@0.10.3) (2021-03-29)

### 🐛 Bug Fix

- Refer to correct parser ([9096515](https://github.com/ntucker/anansi/commit/9096515b7c008e7c03be7fddc7c69460eabb4eb4))

### [0.10.2](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.10.1...@anansi/eslint-plugin@0.10.2) (2021-03-29)

### 📦 Package

- dead babel-eslint -> @babel/eslint-parser ([6a6a86b](https://github.com/ntucker/anansi/commit/6a6a86b49515e0d810c71f15c51154754bcf482b))

### [0.10.1](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.10.0...@anansi/eslint-plugin@0.10.1) (2021-03-28)

### 📝 Documentation

- Update project titles ([9e248a4](https://github.com/ntucker/anansi/commit/9e248a4c697f567cd1a92688878c0965f9c95f7c))

## [0.10.0](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.9.25...@anansi/eslint-plugin@0.10.0) (2021-03-28)

### ⚠ 💥 BREAKING CHANGES

- No longer supporting babel-plugin-root-import for
  eslint import rules

### 💅 Enhancement

- Drop usage of babel-plugin-root-import ([4b036c5](https://github.com/ntucker/anansi/commit/4b036c5d051cfe4b6da5b3a9b01c6014e945b582))

### [0.9.25](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.9.24...@anansi/eslint-plugin@0.9.25) (2021-03-25)

### 📦 Package

- typescript-eslint ([d594645](https://github.com/ntucker/anansi/commit/d5946450f4c335b9b7fcc8190a2554ef71963e54))

### [0.9.24](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.9.23...@anansi/eslint-plugin@0.9.24) (2021-03-08)

**Note:** Version bump only for package @anansi/eslint-plugin

### [0.9.23](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.9.22...@anansi/eslint-plugin@0.9.23) (2021-03-04)

### 📦 Package

- typescript-eslint, config-prettier jsx-a11y minor ([bc32a33](https://github.com/ntucker/anansi/commit/bc32a33b68a56503ed786ec38befcec46ecbfa4b))

### [0.9.22](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.9.21...@anansi/eslint-plugin@0.9.22) (2021-02-24)

### 📦 Package

- prettier-config major ([ad925bd](https://github.com/ntucker/anansi/commit/ad925bd6b7af776a7037455f051071297199a72f))
- typescript-eslint patch ([a72455e](https://github.com/ntucker/anansi/commit/a72455e7b95bdfbce7e4ce452417ca70827409d4))

### [0.9.21](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.9.20...@anansi/eslint-plugin@0.9.21) (2021-02-20)

**Note:** Version bump only for package @anansi/eslint-plugin

### [0.9.20](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.9.19...@anansi/eslint-plugin@0.9.20) (2021-02-13)

### 📦 Package

- typescript-eslint minor ([b3d7e7e](https://github.com/ntucker/anansi/commit/b3d7e7e95e7fc8d7872fbb7f94d9c41c93805ec5))

### [0.9.19](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.9.18...@anansi/eslint-plugin@0.9.19) (2021-02-10)

### 📦 Package

- eslint-config-prettier major, typescript-eslint patch ([b7965b9](https://github.com/ntucker/anansi/commit/b7965b9291dbee617a1ce5e6dc18a5b617d0ee04))
- Prettier is peerDep now ([44fda8c](https://github.com/ntucker/anansi/commit/44fda8c3b922375f0b55cc1f0889287de9c26f2d))

### [0.9.18](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.9.17...@anansi/eslint-plugin@0.9.18) (2021-02-05)

### 🐛 Bug Fix

- Eslint plugins must be peerDeps ([fecfe93](https://github.com/ntucker/anansi/commit/fecfe9333bc34d8f37136ea9bf9857bcb2246696))

### [0.9.17](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.9.16...@anansi/eslint-plugin@0.9.17) (2021-01-23)

### 📦 Package

- eslint- typescript, react, react-hooks, resolver, root-import ([e613365](https://github.com/ntucker/anansi/commit/e6133656c911515e6397122b912e0561665aa7a5))

### [0.9.16](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.9.15...@anansi/eslint-plugin@0.9.16) (2021-01-20)

### 💅 Enhancement

- Update codgen with latest Rest Hooks 5 practices ([#64](https://github.com/ntucker/anansi/issues/64)) ([5fc840f](https://github.com/ntucker/anansi/commit/5fc840f471479176d4b24a56ec09be9e32506fed))

### [0.9.15](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.9.14...@anansi/eslint-plugin@0.9.15) (2020-10-24)

### 💅 Enhancement

- Do not require importing React - use >16.14 ([3d457bf](https://github.com/ntucker/anansi/commit/3d457bfabfd7d67e6b3da36bbd0649997ae4bc06))

### [0.9.14](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.9.13...@anansi/eslint-plugin@0.9.14) (2020-09-01)

### 📦 Package

- Major typescript-eslitn ([ee698dc](https://github.com/ntucker/anansi/commit/ee698dce64759925fb6485f19f37c66e27988d42))

### [0.9.13](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.9.12...@anansi/eslint-plugin@0.9.13) (2020-08-30)

### 💅 Enhancement

- Increase compatability with webpack 5 ([644a5d2](https://github.com/ntucker/anansi/commit/644a5d2f27eae9947507daffcaacbc7ed7fd771d))

### [0.9.12](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.9.11...@anansi/eslint-plugin@0.9.12) (2020-08-26)

### 📝 Documentation

- Add badges to readmes ([e377889](https://github.com/ntucker/anansi/commit/e3778896d0e3f24a7ba4f35592b1de2e51273c85))

### [0.9.11](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.9.10...@anansi/eslint-plugin@0.9.11) (2020-08-25)

### 📦 Package

- TypeScript 4 support ([c5515ed](https://github.com/ntucker/anansi/commit/c5515ed20c4d661feb2b94d44d88c433997448a9))

### [0.9.10](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.9.9...@anansi/eslint-plugin@0.9.10) (2020-07-31)

### 🏠 Internal

- Bump internal packages ([f87eb44](https://github.com/ntucker/anansi/commit/f87eb44e59e1481ab8dd16c84d501b922071a919))

### [0.9.9](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.9.8...@anansi/eslint-plugin@0.9.9) (2020-07-04)

### 📦 Package

- Minor bumps ([3589eee](https://github.com/ntucker/anansi/commit/3589eeee79e39722269893bf9a27c31a5c4edff8))

### [0.9.8](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.9.7...@anansi/eslint-plugin@0.9.8) (2020-07-03)

### 💅 Enhancement

- Disable explicit-module-boundary-types ([edce446](https://github.com/ntucker/anansi/commit/edce44662ca99953286b78b15730af7a72c94647))

### [0.9.7](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.9.6...@anansi/eslint-plugin@0.9.7) (2020-06-28)

### 🏠 Internal

- Bump dev packages ([76c3fa3](https://github.com/ntucker/anansi/commit/76c3fa39d152fc79baa84f8a4293058768c6de5f))

### [0.9.6](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.9.5...@anansi/eslint-plugin@0.9.6) (2020-05-25)

### 🐛 Bug Fix

- Make Function replacement a statement ([01576c5](https://github.com/ntucker/anansi/commit/01576c53589485bd6a06916306bea329bb4efc35))

### [0.9.5](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.9.4...@anansi/eslint-plugin@0.9.5) (2020-05-25)

### 💅 Enhancement

- Allow ts-expect-error and object ([3dce23c](https://github.com/ntucker/anansi/commit/3dce23ced8a1fe613f3cb2e384eeb470d694aa81))

### [0.9.4](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.9.3...@anansi/eslint-plugin@0.9.4) (2020-05-25)

### 💅 Enhancement

- Make TypeScript an optional peerDependency ([a52b8d1](https://github.com/ntucker/anansi/commit/a52b8d11d9b1e9d337db5de7087641d3ece6f156))

### 📦 Package

- react minor, react-hooks patch, prettier patch, typescript major ([9aa0459](https://github.com/ntucker/anansi/commit/9aa04594d5538af9ead551105aab32cd9124c992))

### [0.9.3](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.9.2...@anansi/eslint-plugin@0.9.3) (2020-05-13)

### 📦 Package

- Major bump of react-hooks lint ([2152e9e](https://github.com/ntucker/anansi/commit/2152e9ef2c0f8d788859dc70af0710330e26d903))
- Upgrade typescript plugins ([a801627](https://github.com/ntucker/anansi/commit/a8016273eb40402c450516b3d292408b932f94ed))

### [0.9.2](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.9.1...@anansi/eslint-plugin@0.9.2) (2020-04-19)

### 📦 Package

- Bump a bunch of lint pieces ([11fa76f](https://github.com/ntucker/anansi/commit/11fa76f4f2bf74758128925efab106d1575cfae6))

### [0.9.1](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.9.0...@anansi/eslint-plugin@0.9.1) (2020-04-09)

### 📦 Package

- Bump plugin-transform-typescript, preset-react ([6ae906c](https://github.com/ntucker/anansi/commit/6ae906c747e0f011ea776f1699e61c4c6e907c44))

## [0.9.0](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.8.6...@anansi/eslint-plugin@0.9.0) (2020-03-22)

### 🚀 Features

- Support 'export * as ns'; prettier 2 with other ts3.8 ([0e10e29](https://github.com/ntucker/anansi/commit/0e10e297d19b9546b4ebfff28b7c2a4eceed6d2c))

### [0.8.6](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.8.5...@anansi/eslint-plugin@0.8.6) (2020-03-14)

### 📦 Package

- react, typescript linters. Includes type exports support ([b85f9e3](https://github.com/ntucker/anansi/commit/b85f9e357aeccfd4b26abed5919d50b608affa9a))

### [0.8.5](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.8.4...@anansi/eslint-plugin@0.8.5) (2020-03-08)

### 📝 Documentation

- Add more keywords ([2a080e5](https://github.com/ntucker/anansi/commit/2a080e5ff3b2498297afd2603a51a8700a2e8100))

### [0.8.4](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.8.3...@anansi/eslint-plugin@0.8.4) (2020-02-16)

### 💅 Enhancement

- Drop type-aware rules for performance reasons ([#24](https://github.com/ntucker/anansi/issues/24)) ([db1ed8d](https://github.com/ntucker/anansi/commit/db1ed8dd09d399846a2b2a29bc17f4967f768887))
- Remove rule overrides that were in type-aware preset ([4f99e5a](https://github.com/ntucker/anansi/commit/4f99e5a116c17a704d2ce2fbc6f5fbeb9f3d4ad1))

### 📦 Package

- Bump lint plugins ([37e8953](https://github.com/ntucker/anansi/commit/37e8953dc17abbf64716da9972891240c21b96d4))

### [0.8.3](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.8.2...@anansi/eslint-plugin@0.8.3) (2020-01-29)

### 📦 Package

- Bump configs ([27ab2a8](https://github.com/ntucker/anansi/commit/27ab2a8aa03fbcc6347f05c7bcb2d59359334b13))

### [0.8.2](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.8.1...@anansi/eslint-plugin@0.8.2) (2020-01-27)

### 💅 Enhancement

- Make babel-plugin-root-import support optional ([7ec8cad](https://github.com/ntucker/anansi/commit/7ec8cada3c91635ec66f0b29c6f79d152be81b1f))
- Use overrides to keep both js and ts linters ([47fc02b](https://github.com/ntucker/anansi/commit/47fc02bd92677325cb1c247e6bd1fdc7d8eac108))

### 📦 Package

- Upgrade plugins ([eb0115c](https://github.com/ntucker/anansi/commit/eb0115cf4ed9ee7940940dbe15e1607184f3ca2d))

### [0.8.1](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.8.0...@anansi/eslint-plugin@0.8.1) (2020-01-07)

### 📦 Package

- lerna, eslint ([ce1eaa3](https://github.com/ntucker/anansi/commit/ce1eaa37a02914ddb6ca83a28dfef1f0ec9e5a38))

## [0.8.0](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.7.1...@anansi/eslint-plugin@0.8.0) (2019-12-18)

### 🚀 Features

- Add lines-between-class-members ([444118f](https://github.com/ntucker/anansi/commit/444118fcb16f03f35b919383ec2fa0a80783d288))

### 📦 Package

- Upgrade typescript-eslint and eslint-prettier ([bf2bb1a](https://github.com/ntucker/anansi/commit/bf2bb1ac5939978873ead6eb6d29b1dab675f477))

### [0.7.1](https://github.com/ntucker/anansi/compare/@anansi/eslint-plugin@0.7.0...@anansi/eslint-plugin@0.7.1) (2019-12-11)

### 📝 Documentation

- Link to monorepo directories in npm repo listing ([b7dc1d5](https://github.com/ntucker/anansi/commit/b7dc1d5b1a6f3b163c9d155e3847c8d079f6b4cf))

## [0.7.0] (2019-12-09)

### 🚀 Features

- Eslint TypeScript support ([#14](https://github.com/ntucker/anansi/issues/14)) ([2679e26](https://github.com/ntucker/anansi/commit/2679e2683759b3200bb2985b947cf07208e49005))

## [0.6.7](https://github.com/ntucker/anansi/compare/@anansi/eslint-config@0.6.6...@anansi/eslint-config@0.6.7) (2019-11-10)

**Note:** Version bump only for package @anansi/eslint-config
