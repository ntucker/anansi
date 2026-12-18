# Change Log

## 13.0.6

### Patch Changes

- [#3277](https://github.com/ntucker/anansi/pull/3277) [`906fa59`](https://github.com/ntucker/anansi/commit/906fa5968ba6ed60c2be10cc94d1fed89f7079b1) Thanks [@renovate](https://github.com/apps/renovate)! - Update `@babel/eslint-parser` to ^8.1.8
  Update `@typescript-eslint/parser` to ^8.76.0
  Update `prettier` to ^3.10.3
  Update `typescript-eslint` to ^8.76.0

## 13.0.5

### Patch Changes

- [#3260](https://github.com/ntucker/anansi/pull/3260) [`cdc2e71`](https://github.com/ntucker/anansi/commit/cdc2e717a1a38041f5a7b4637ecdd8a666f81d73) Thanks [@renovate](https://github.com/apps/renovate)! - Update `@types/node` to ^26.6.12
  Update `@yeoman/types` to ^1.15.0

- [#3268](https://github.com/ntucker/anansi/pull/3268) [`4b7b879`](https://github.com/ntucker/anansi/commit/4b7b87998ed7159cbb53f9cc2a8254c72b973719) Thanks [@renovate](https://github.com/apps/renovate)! - Update `mem-fs` to ^6.1.1
  Update `yeoman-generator` to ^10.6.0

## 13.0.4

### Patch Changes

- [#3251](https://github.com/ntucker/anansi/pull/3251) [`5fc6c33`](https://github.com/ntucker/anansi/commit/5fc6c33f83e855f3e98ff15086ab2b965239bdb4) Thanks [@renovate](https://github.com/apps/renovate)! - Update `@babel/eslint-parser` to ^8.1.2
  Update `@typescript-eslint/parser` to ^8.73.0
  Update `prettier` to ^3.10.1
  Update `typescript-eslint` to ^8.73.0

- [#3249](https://github.com/ntucker/anansi/pull/3249) [`5875643`](https://github.com/ntucker/anansi/commit/5875643ee31da5a4be3bd2068e1e5d7987610a5a) Thanks [@renovate](https://github.com/apps/renovate)! - Update `yeoman-generator` to ^10.3.1

## 13.0.3

### Patch Changes

- [#3231](https://github.com/ntucker/anansi/pull/3231) [`cbe8a62`](https://github.com/ntucker/anansi/commit/cbe8a62784d00c5a73c320c141c19d07f3374223) Thanks [@renovate](https://github.com/apps/renovate)! - Update `yeoman-generator` to ^10.3.0

## 13.0.2

### Patch Changes

- [#3223](https://github.com/ntucker/anansi/pull/3223) [`d645c27`](https://github.com/ntucker/anansi/commit/d645c27a641ec817c2561eb4507c685bd4723264) Thanks [@renovate](https://github.com/apps/renovate)! - Update `ejs` to ^7.0.2
  Update `execa` to ^10.2.1
  Update `http-proxy-middleware` to ^4.2.1
  Update `pacote` to ^22.0.1

- [#3224](https://github.com/ntucker/anansi/pull/3224) [`c956c0f`](https://github.com/ntucker/anansi/commit/c956c0fd44513fb2770cea18b95e77c3da7e7134) Thanks [@renovate](https://github.com/apps/renovate)! - Update `yeoman-generator` to ^10.2.1

## 13.0.1

### Patch Changes

- [#3202](https://github.com/ntucker/anansi/pull/3202) [`e5eebb2`](https://github.com/ntucker/anansi/commit/e5eebb215990c2445b91e6adcb3af60f07768aeb) - Update `execa` to ^10.1.1 ([#3195](https://github.com/ntucker/anansi/issues/3195)).

## [13.0.0](https://github.com/ntucker/anansi/compare/%40anansi%2Fgenerator-js%4012.6.38...%40anansi%2Fgenerator-js%4013.0.0) (2026-10-13)

### ⚠ 💥 BREAKING CHANGES

- @anansi/generator-js and @anansi/cli now require Node ^22.22.2 || ^24.15.0 || >=26.0.0, matching pacote 22.
- Bump dependencies flagged by yarn npm audit ([#3131](https://github.com/ntucker/anansi/issues/3131))
- Requires babel 8

### 🚀 Features

- **cli:** add `anansi guide` to teach agents how to use anansi ([#3132](https://github.com/ntucker/anansi/issues/3132)) ([cfaeb16](https://github.com/ntucker/anansi/commit/cfaeb160ddc285bd8190db8a37373e65c2fa69c0)), references [#3133](https://github.com/ntucker/anansi/issues/3133)

### 💅 Enhancement

- Run tsc on TypeScript 7, keep the 6.0 API for tooling ([#3168](https://github.com/ntucker/anansi/issues/3168)) ([0ddd6e7](https://github.com/ntucker/anansi/commit/0ddd6e77a071803addb3fc4e0bb007729e649f70))

### 🐛 Bug Fix

- Format every generated file Prettier supports ([#3162](https://github.com/ntucker/anansi/issues/3162)) ([c068736](https://github.com/ntucker/anansi/commit/c0687366e45b590048383438d4ebc6f6053cc0f7))
- Format generated projects with Prettier again ([#3160](https://github.com/ntucker/anansi/issues/3160)) ([4f12011](https://github.com/ntucker/anansi/commit/4f12011a353dd66a12b3d193c1716fd63c8e9bda))

### 📦 Package

- Bump dependencies flagged by yarn npm audit ([#3131](https://github.com/ntucker/anansi/issues/3131)) ([2cd238f](https://github.com/ntucker/anansi/commit/2cd238f83f88cbbc198967f42adbbe9bae220e49))
- Replace chalk with node:util styleText ([#3183](https://github.com/ntucker/anansi/issues/3183)) ([6a71fba](https://github.com/ntucker/anansi/commit/6a71fbaa7f5cf70b994b165129489c27fa91fdfb))
- Update `@types/node` to v26 ([#3186](https://github.com/ntucker/anansi/issues/3186)) ([fcce541](https://github.com/ntucker/anansi/commit/fcce541585ccdd0eca385e9d4808342db721f9d9))
- Update `@yeoman/transform` to ^2.1.2 ([#3163](https://github.com/ntucker/anansi/issues/3163)) ([bfaf186](https://github.com/ntucker/anansi/commit/bfaf186c25359ee493c25e700759ac5cb7c0ab40))
- Update `ejs` to v7 ([#3179](https://github.com/ntucker/anansi/issues/3179)) ([975bb64](https://github.com/ntucker/anansi/commit/975bb648edc928b18f91b8aa3536e9b8c1c11ebc))
- Update `execa` to v10 ([#3175](https://github.com/ntucker/anansi/issues/3175)) ([28ffe07](https://github.com/ntucker/anansi/commit/28ffe0792769858187ade9983dd9a218775c288f))
- Update `pacote` to v22 ([#3176](https://github.com/ntucker/anansi/issues/3176)) ([4681b3a](https://github.com/ntucker/anansi/commit/4681b3ae4d52a06f9c64b58893096a365030e3da))
- Update `sass-loader` to v17 ([#3086](https://github.com/ntucker/anansi/issues/3086)) ([ef585c6](https://github.com/ntucker/anansi/commit/ef585c68194e2e6f63c9d30f42936748934fb780))
- Update all non-major dependencies ([#3152](https://github.com/ntucker/anansi/issues/3152)) ([8d1ab90](https://github.com/ntucker/anansi/commit/8d1ab906bbb7fa5095295dc03507fa8c28b51029))
- Update babel packages (major) ([#3084](https://github.com/ntucker/anansi/issues/3084)) ([2aa8a8f](https://github.com/ntucker/anansi/commit/2aa8a8f50dfcc071ac38d7ad5a1095056e4c5ecb))
- Update linaria packages (major) ([#3169](https://github.com/ntucker/anansi/issues/3169)) ([e57d0b2](https://github.com/ntucker/anansi/commit/e57d0b2cdcfd9fef1e0af73031747a623d7c42eb))
- Update yeoman ([#3158](https://github.com/ntucker/anansi/issues/3158)) ([af1ddc2](https://github.com/ntucker/anansi/commit/af1ddc25accff5933e0101aa2c5ff6ce71407d2a))
- Update yeoman ([#3171](https://github.com/ntucker/anansi/issues/3171)) ([7e82ca4](https://github.com/ntucker/anansi/commit/7e82ca49d555e8562ac9666e5b13539e9f5cd489))

## [12.6.38](/github.com/ntucker/anansi/compare/@anansi/generator-js@12.6.37...@anansi/generator-js@12.6.38) (2026-06-21)

### 📦 Package

- Update `yeoman-test` to v11.5.2 ([#3056](/github.com/ntucker/anansi/issues/3056)) ([82bfdae](/github.com/ntucker/anansi/commit/82bfdae42c6754adaf8c858202367b8045fdac7d))
- Update all non-major dependencies ([#3077](/github.com/ntucker/anansi/issues/3077)) ([2022d8e](/github.com/ntucker/anansi/commit/2022d8eb66c9cd001ae34a0534cc7ddf7af2b071))
- Update yeoman to v11.6.0 ([#3082](/github.com/ntucker/anansi/issues/3082)) ([b904f6c](/github.com/ntucker/anansi/commit/b904f6cd1a414411d8b3514394675c1d3e11193d))

## [12.6.37](/github.com/ntucker/anansi/compare/@anansi/generator-js@12.6.36...@anansi/generator-js@12.6.37) (2026-05-03)

### 📦 Package

- Update `mem-fs-editor` to ^12.0.4 ([#3043](/github.com/ntucker/anansi/issues/3043)) ([181a0f2](/github.com/ntucker/anansi/commit/181a0f272668dd31da06ee4ab83cd53b6f954043))
- Update `typescript` to v6 ([#3010](/github.com/ntucker/anansi/issues/3010)) ([4658545](/github.com/ntucker/anansi/commit/465854593db82fbbccbbad8158e35dcd202bfc1b))
- Update all non-major dependencies ([#3044](/github.com/ntucker/anansi/issues/3044)) ([6c91d50](/github.com/ntucker/anansi/commit/6c91d507d7403a33b3f3da3b22aefe41609752ff))
- Update yeoman ([#3046](/github.com/ntucker/anansi/issues/3046)) ([1045958](/github.com/ntucker/anansi/commit/1045958f3769961ca5ffbea32b84d341e28a6451))

## [12.6.36](/github.com/ntucker/anansi/compare/@anansi/generator-js@12.6.35...@anansi/generator-js@12.6.36) (2026-04-10)

### 📦 Package

- Update `yeoman-environment` to v6.0.1 ([#3029](/github.com/ntucker/anansi/issues/3029)) ([46496f4](/github.com/ntucker/anansi/commit/46496f4450d17d9f121f83cce77350111d4ecf46))
- Update yeoman (major) ([#3007](/github.com/ntucker/anansi/issues/3007)) ([d7df300](/github.com/ntucker/anansi/commit/d7df300d5da097e17154745ebe240d4fb455d741))

## [12.6.35](/github.com/ntucker/anansi/compare/@anansi/generator-js@12.6.34...@anansi/generator-js@12.6.35) (2026-03-20)

### 📦 Package

- Update all non-major dependencies ([#2999](/github.com/ntucker/anansi/issues/2999)) ([35bed6e](/github.com/ntucker/anansi/commit/35bed6ebc3783edd32db12ae90009eba98f705a4))

## [12.6.34](/github.com/ntucker/anansi/compare/@anansi/generator-js@12.6.33...@anansi/generator-js@12.6.34) (2026-03-02)

### 📦 Package

- Update all non-major dependencies ([#2984](/github.com/ntucker/anansi/issues/2984)) ([04c3863](/github.com/ntucker/anansi/commit/04c38636e3fed438a2f68e871e14720b2d42696f))
- Update yeoman ([#2982](/github.com/ntucker/anansi/issues/2982)) ([c0fce5f](/github.com/ntucker/anansi/commit/c0fce5f7135fe891246dea05950256d00a8e06dc))

## [12.6.33](/github.com/ntucker/anansi/compare/@anansi/generator-js@12.6.32...@anansi/generator-js@12.6.33) (2026-02-13)

### 📦 Package

- Update `yeoman-environment` to v5.1.3 ([#2973](/github.com/ntucker/anansi/issues/2973)) ([955ff47](/github.com/ntucker/anansi/commit/955ff47bec8e315c80048106f6662aedda2f74b5))
- Update all non-major dependencies ([#2959](/github.com/ntucker/anansi/issues/2959)) ([3c30092](/github.com/ntucker/anansi/commit/3c3009250189ee4f6ff6536fe388016b30076f3c))
- Update all non-major dependencies ([#2972](/github.com/ntucker/anansi/issues/2972)) ([e5d8b15](/github.com/ntucker/anansi/commit/e5d8b15ab5f4504487b59c3c87bd3302ae3c9869))

## [12.6.32](/github.com/ntucker/anansi/compare/@anansi/generator-js@12.6.31...@anansi/generator-js@12.6.32) (2026-01-13)

### 📦 Package

- Update `mem-fs` to ^4.1.3 ([#2936](/github.com/ntucker/anansi/issues/2936)) ([b2fd3e6](/github.com/ntucker/anansi/commit/b2fd3e6a7e241eb8c3903899537a6e837d58eca1))

## [12.6.31](/github.com/ntucker/anansi/compare/@anansi/generator-js@12.6.30...@anansi/generator-js@12.6.31) (2025-12-31)

### 📦 Package

- Update `yeoman-environment` to v5.1.2 ([#2923](/github.com/ntucker/anansi/issues/2923)) ([e35bd96](/github.com/ntucker/anansi/commit/e35bd962afb0ac42666fd7f903acbebca4c877ea))

## [12.6.30](/github.com/ntucker/anansi/compare/@anansi/generator-js@12.6.29...@anansi/generator-js@12.6.30) (2025-12-03)

### 📦 Package

- Update all non-major dependencies ([#2889](/github.com/ntucker/anansi/issues/2889)) ([9251533](/github.com/ntucker/anansi/commit/9251533500612c62e99a8b012399ff0dd55c9ca3))

## [12.6.29](/github.com/ntucker/anansi/compare/@anansi/generator-js@12.6.28...@anansi/generator-js@12.6.29) (2025-11-20)

### 📦 Package

- Update `yeoman-environment` to v5.1.0 ([#2869](/github.com/ntucker/anansi/issues/2869)) ([bab94e1](/github.com/ntucker/anansi/commit/bab94e1390c161a03e4f2ee3a97bb9ab087de890))
- Update all non-major dependencies ([#2876](/github.com/ntucker/anansi/issues/2876)) ([f672bf6](/github.com/ntucker/anansi/commit/f672bf6ba18561b98d5d34d40aa2cee218c28efc))
- Update yeoman ([#2877](/github.com/ntucker/anansi/issues/2877)) ([fb7dc9e](/github.com/ntucker/anansi/commit/fb7dc9e0205ef7eb8cc3769bca8ce8e1a0b05787))

## [12.6.28](/github.com/ntucker/anansi/compare/@anansi/generator-js@12.6.27...@anansi/generator-js@12.6.28) (2025-11-15)

### 🐛 Bug Fix

- Fix default babel config syntax ([e98ce28](/github.com/ntucker/anansi/commit/e98ce28e7d8d0f8802d7769b1211c42ced616677))

### 📦 Package

- Update `yeoman-test` to v11.1.0 ([#2861](/github.com/ntucker/anansi/issues/2861)) ([a7f15df](/github.com/ntucker/anansi/commit/a7f15df732d3fb4b80ab01f2fc3e4a103f7b41fd))
- Update `yeoman-test` to v11.1.1 ([#2867](/github.com/ntucker/anansi/issues/2867)) ([0f5ea38](/github.com/ntucker/anansi/commit/0f5ea387c00edf62fde29c9e92b0db4099c5bf05))
- Update all non-major dependencies ([#2866](/github.com/ntucker/anansi/issues/2866)) ([930d19a](/github.com/ntucker/anansi/commit/930d19aa7ff8768fb2ba9f220543374435c25fbf))

## [12.6.27](/github.com/ntucker/anansi/compare/@anansi/generator-js@12.6.26...@anansi/generator-js@12.6.27) (2025-11-09)

### 📦 Package

- Update all non-major dependencies ([#2858](/github.com/ntucker/anansi/issues/2858)) ([ea62701](/github.com/ntucker/anansi/commit/ea6270186daa1634ef55e2cbd158879bcfc6bbdd))
- Update yeoman ([#2833](/github.com/ntucker/anansi/issues/2833)) ([02e97dc](/github.com/ntucker/anansi/commit/02e97dc6589b006e8aba4dfcf3378a53dc731f5a))

## [12.6.26](/github.com/ntucker/anansi/compare/@anansi/generator-js@12.6.25...@anansi/generator-js@12.6.26) (2025-10-28)

### 💅 Enhancement

- Enable react compiler for new projects ([bfac692](/github.com/ntucker/anansi/commit/bfac6921226b3edcc1a2f7b742f92310fd323dd2))

## [12.6.25](/github.com/ntucker/anansi/compare/@anansi/generator-js@12.6.24...@anansi/generator-js@12.6.25) (2025-10-02)

### 📦 Package

- Update all non-major dependencies ([#2838](/github.com/ntucker/anansi/issues/2838)) ([152611b](/github.com/ntucker/anansi/commit/152611bf67f9a22ae8e3370a3cfd105d56c6d4dd))

## [12.6.24](/github.com/ntucker/anansi/compare/@anansi/generator-js@12.6.23...@anansi/generator-js@12.6.24) (2025-09-06)

### 📦 Package

- Update all non-major dependencies ([#2818](/github.com/ntucker/anansi/issues/2818)) ([87a61ad](/github.com/ntucker/anansi/commit/87a61ad457c044a3a4c9b10a3cd123f8bab891ef))
- Update all non-major dependencies ([#2823](/github.com/ntucker/anansi/issues/2823)) ([d6c0da5](/github.com/ntucker/anansi/commit/d6c0da5558e123c34bdd51b54521d67951f19593))
- Update all non-major dependencies ([#2832](/github.com/ntucker/anansi/issues/2832)) ([3f908e9](/github.com/ntucker/anansi/commit/3f908e9dd526cf501762b2a751e9a7ef66b02fb9))

## [12.6.23](/github.com/ntucker/anansi/compare/@anansi/generator-js@12.6.22...@anansi/generator-js@12.6.23) (2025-08-09)

### 📦 Package

- Update all non-major dependencies ([#2807](/github.com/ntucker/anansi/issues/2807)) ([efa4f86](/github.com/ntucker/anansi/commit/efa4f86a4dd52ba1c8445a39ed7c4ef46d03fdb0))

## [12.6.22](/github.com/ntucker/anansi/compare/@anansi/generator-js@12.6.21...@anansi/generator-js@12.6.22) (2025-07-03)

### 📦 Package

- Update all non-major dependencies ([#2788](/github.com/ntucker/anansi/issues/2788)) ([e578cfa](/github.com/ntucker/anansi/commit/e578cfa074b34f2b0469d64b517b322e2cd4ba9c))

## [12.6.21](/github.com/ntucker/anansi/compare/@anansi/generator-js@12.6.20...@anansi/generator-js@12.6.21) (2025-06-26)

### 📦 Package

- Update `@types/node` to v24 ([#2773](/github.com/ntucker/anansi/issues/2773)) ([a3b5913](/github.com/ntucker/anansi/commit/a3b5913f9aca95f41fbe31e9b2cfb41e2f4244aa))

## [12.6.20](/github.com/ntucker/anansi/compare/@anansi/generator-js@12.6.19...@anansi/generator-js@12.6.20) (2025-05-27)

### 📦 Package

- Update all non-major dependencies ([#2757](/github.com/ntucker/anansi/issues/2757)) ([99f3dd9](/github.com/ntucker/anansi/commit/99f3dd9b39b87052e28fef5fb6f3f1be21368365))

### [12.6.19](https://github.com/ntucker/anansi/compare/@anansi/generator-js@12.6.18...@anansi/generator-js@12.6.19) (2025-05-14)

### 📦 Package

- Update all non-major dependencies ([#2745](https://github.com/ntucker/anansi/issues/2745)) ([f8d770c](https://github.com/ntucker/anansi/commit/f8d770c91bfdd16e4769b728bcea70c7a25165dc))

### [12.6.18](https://github.com/ntucker/anansi/compare/@anansi/generator-js@12.6.17...@anansi/generator-js@12.6.18) (2025-05-07)

### 📦 Package

- Update all non-major dependencies ([#2744](https://github.com/ntucker/anansi/issues/2744)) ([ef0e8ad](https://github.com/ntucker/anansi/commit/ef0e8ad2280ab6bad23efeef74c9f2c6e3496ec4))

### [12.6.17](https://github.com/ntucker/anansi/compare/@anansi/generator-js@12.6.16...@anansi/generator-js@12.6.17) (2025-04-23)

### 📦 Package

- Update all non-major dependencies ([#2734](https://github.com/ntucker/anansi/issues/2734)) ([fd18f03](https://github.com/ntucker/anansi/commit/fd18f03e117c5611743729adf0276a8d21d20eb8))

### [12.6.16](https://github.com/ntucker/anansi/compare/@anansi/generator-js@12.6.15...@anansi/generator-js@12.6.16) (2025-03-24)

### 📦 Package

- Update `yeoman-generator` to ^7.5.1 ([#2704](https://github.com/ntucker/anansi/issues/2704)) ([c8e6dd4](https://github.com/ntucker/anansi/commit/c8e6dd488a75c86bd9bf02545e3d78445176486b))

### [12.6.15](https://github.com/ntucker/anansi/compare/@anansi/generator-js@12.6.14...@anansi/generator-js@12.6.15) (2025-03-12)

### 📦 Package

- Update `yeoman-generator` to ^7.5.0 ([#2683](https://github.com/ntucker/anansi/issues/2683)) ([dd74df2](https://github.com/ntucker/anansi/commit/dd74df28582f3b5dc187ed7f033881feaa37b628))

### [12.6.14](https://github.com/ntucker/anansi/compare/@anansi/generator-js@12.6.13...@anansi/generator-js@12.6.14) (2025-02-16)

### 💅 Enhancement

- Update build with core-js-pure ([ad8d283](https://github.com/ntucker/anansi/commit/ad8d283bd4f64bac59f0b6595ac2a1d4d34ef256))

### [12.6.13](https://github.com/ntucker/anansi/compare/@anansi/generator-js@12.6.12...@anansi/generator-js@12.6.13) (2025-02-09)

**Note:** Version bump only for package @anansi/generator-js

### [12.6.12](https://github.com/ntucker/anansi/compare/@anansi/generator-js@12.6.11...@anansi/generator-js@12.6.12) (2025-01-25)

### 💅 Enhancement

- Update polyfill packages used ([5c40fd0](https://github.com/ntucker/anansi/commit/5c40fd079a6547944827de80f215cc3effb9a3fa))

### [12.6.11](https://github.com/ntucker/anansi/compare/@anansi/generator-js@12.6.10...@anansi/generator-js@12.6.11) (2025-01-25)

### 💅 Enhancement

- Do not pollute with polyfills ([22c9bf8](https://github.com/ntucker/anansi/commit/22c9bf83d4058db360a21c2c7156903efe762788))

### [12.6.10](https://github.com/ntucker/anansi/compare/@anansi/generator-js@12.6.9...@anansi/generator-js@12.6.10) (2024-12-17)

### 📦 Package

- Update yeoman ([#2609](https://github.com/ntucker/anansi/issues/2609)) ([af6bafd](https://github.com/ntucker/anansi/commit/af6bafda0c9a6d875349991b4b81de5f90738211))

### [12.6.9](https://github.com/ntucker/anansi/compare/@anansi/generator-js@12.6.8...@anansi/generator-js@12.6.9) (2024-12-08)

### 📦 Package

- Update `execa` to ^9.5.2 ([#2604](https://github.com/ntucker/anansi/issues/2604)) ([e26a505](https://github.com/ntucker/anansi/commit/e26a50598f881eeee6dd55d7a9107a34abe9fa1e))

### [12.6.8](https://github.com/ntucker/anansi/compare/@anansi/generator-js@12.6.7...@anansi/generator-js@12.6.8) (2024-11-30)

### 📦 Package

- Switch to React 19 rc1 ([#2584](https://github.com/ntucker/anansi/issues/2584)) ([5644b35](https://github.com/ntucker/anansi/commit/5644b35a36c13097ca13d7ac9897e6810e87c84a))
- Update `pacote` to v21 ([#2589](https://github.com/ntucker/anansi/issues/2589)) ([9fb2f66](https://github.com/ntucker/anansi/commit/9fb2f6698d13bb8f9b6bf7c9e08fa8e7532d1cc3))
- Update validation packages ([#2590](https://github.com/ntucker/anansi/issues/2590)) ([791909e](https://github.com/ntucker/anansi/commit/791909e075e564a47a1ee9def958ae5344774bb9))

### [12.6.7](https://github.com/ntucker/anansi/compare/@anansi/generator-js@12.6.6...@anansi/generator-js@12.6.7) (2024-11-09)

### 📦 Package

- Update all non-major dependencies ([#2573](https://github.com/ntucker/anansi/issues/2573)) ([38c2abe](https://github.com/ntucker/anansi/commit/38c2abeb84e1d411dc3f15586d52873914957587))

### [12.6.6](https://github.com/ntucker/anansi/compare/@anansi/generator-js@12.6.5...@anansi/generator-js@12.6.6) (2024-10-18)

### 💅 Enhancement

- Require node 18.18 ([50838fa](https://github.com/ntucker/anansi/commit/50838fad2646d20232c6c3c4e2a7a23af2ddbd2f))

### 📦 Package

- Update `pacote` to v20 ([#2556](https://github.com/ntucker/anansi/issues/2556)) ([5cd8278](https://github.com/ntucker/anansi/commit/5cd827812e23fd0e80bdeeff70c94ffbe720ec83))
- Update all non-major dependencies ([#2551](https://github.com/ntucker/anansi/issues/2551)) ([b85e34c](https://github.com/ntucker/anansi/commit/b85e34cb2750e44a7a95a4665e7a66f643a18b1e))
- Update yeoman ([#2552](https://github.com/ntucker/anansi/issues/2552)) ([4c197e3](https://github.com/ntucker/anansi/commit/4c197e371450afe6727e680a85e11b505b5b202c))

### [12.6.5](https://github.com/ntucker/anansi/compare/@anansi/generator-js@12.6.4...@anansi/generator-js@12.6.5) (2024-10-11)

### 📦 Package

- Update `yeoman-environment` to v4.4.2 ([#2550](https://github.com/ntucker/anansi/issues/2550)) ([7ea2f48](https://github.com/ntucker/anansi/commit/7ea2f4875cd4f0370bdb7bdd44682546f7455d65))

### [12.6.4](https://github.com/ntucker/anansi/compare/@anansi/generator-js@12.6.3...@anansi/generator-js@12.6.4) (2024-10-02)

### 📦 Package

- Update all non-major dependencies ([#2541](https://github.com/ntucker/anansi/issues/2541)) ([fd4ed7d](https://github.com/ntucker/anansi/commit/fd4ed7d85af128a64d94bd03d01566e70cfd1328))

### [12.6.3](https://github.com/ntucker/anansi/compare/@anansi/generator-js@12.6.2...@anansi/generator-js@12.6.3) (2024-09-25)

### 📦 Package

- Update all non-major dependencies ([#2524](https://github.com/ntucker/anansi/issues/2524)) ([d2d2ce9](https://github.com/ntucker/anansi/commit/d2d2ce9d92d97c9cd41465051d6fbb59824f436d))

### [12.6.2](https://github.com/ntucker/anansi/compare/@anansi/generator-js@12.6.1...@anansi/generator-js@12.6.2) (2024-09-06)

### 💅 Enhancement

- Use more linaria in splash init ([b101af0](https://github.com/ntucker/anansi/commit/b101af08f22308dd62610513229158b961ad3009))

### 🐛 Bug Fix

- Home test for splash ([603806e](https://github.com/ntucker/anansi/commit/603806ed0beef4804807746a453d1f85988beee1))

### [12.6.1](https://github.com/ntucker/anansi/compare/@anansi/generator-js@12.6.0...@anansi/generator-js@12.6.1) (2024-09-06)

### 🐛 Bug Fix

- Generated eslint config uses globals ([9aac011](https://github.com/ntucker/anansi/commit/9aac0113f54c795a49ec6e938e69f88869e8e52c))
- Tests still work in SSR packages ([e69e29e](https://github.com/ntucker/anansi/commit/e69e29ec24b55041a3c99c2b9f00623b286dec3d))

## [12.6.0](https://github.com/ntucker/anansi/compare/@anansi/generator-js@12.5.0...@anansi/generator-js@12.6.0) (2024-09-06)

### 🚀 Features

- Use @/ for project root imports ([7520abf](https://github.com/ntucker/anansi/commit/7520abfd6c8965358261217b0dbc04d674050b56))

### 🐛 Bug Fix

- Generation bugs ([9821874](https://github.com/ntucker/anansi/commit/9821874d651e4981c67c4c7fc53487569d7c1da4))

## [12.5.0](https://github.com/ntucker/anansi/compare/@anansi/generator-js@12.4.14...@anansi/generator-js@12.5.0) (2024-09-06)

### 🚀 Features

- Use eslint flat configs ([a591147](https://github.com/ntucker/anansi/commit/a59114793844e0f66d1cdde4828bd7e0a3239c78))

### 📦 Package

- Update all non-major dependencies ([#2503](https://github.com/ntucker/anansi/issues/2503)) ([ff5ee61](https://github.com/ntucker/anansi/commit/ff5ee61910630bbd56e5ff932364579cd9b40999))

### [12.4.14](https://github.com/ntucker/anansi/compare/@anansi/generator-js@12.4.13...@anansi/generator-js@12.4.14) (2024-08-24)

### 📦 Package

- Update `mem-fs-editor` to ^11.1.1 ([#2495](https://github.com/ntucker/anansi/issues/2495)) ([882dd20](https://github.com/ntucker/anansi/commit/882dd2056edc4c0da6ae841e956f17bacdde19e2))
- Update all non-major dependencies ([#2490](https://github.com/ntucker/anansi/issues/2490)) ([a000bb2](https://github.com/ntucker/anansi/commit/a000bb259bbba500194cdc2d9f1794f8c599d806))

### [12.4.13](https://github.com/ntucker/anansi/compare/@anansi/generator-js@12.4.12...@anansi/generator-js@12.4.13) (2024-07-28)

### 🐛 Bug Fix

- Import css-modules as named ([acb279c](https://github.com/ntucker/anansi/commit/acb279cd976f147e914044262416b263819f91f4))

### 📦 Package

- Update `@types/node` to v22 ([#2476](https://github.com/ntucker/anansi/issues/2476)) ([a52bfad](https://github.com/ntucker/anansi/commit/a52bfad6714d94e3b4ef327ac072fbcb386ee63a))

### [12.4.12](https://github.com/ntucker/anansi/compare/@anansi/generator-js@12.4.11...@anansi/generator-js@12.4.12) (2024-07-13)

### 📦 Package

- Update `yeoman-generator` to ^7.3.2 ([#2456](https://github.com/ntucker/anansi/issues/2456)) ([91ee561](https://github.com/ntucker/anansi/commit/91ee5611265708070a928e4e2ab8cee4cdec1ccb))
- Update all non-major dependencies ([#2451](https://github.com/ntucker/anansi/issues/2451)) ([ea19d93](https://github.com/ntucker/anansi/commit/ea19d93b5976c831b92f8589eec22977c51d135e))

### [12.4.11](https://github.com/ntucker/anansi/compare/@anansi/generator-js@12.4.10...@anansi/generator-js@12.4.11) (2024-06-18)

### 📦 Package

- Update `yeoman-generator` to ^7.3.1 ([#2444](https://github.com/ntucker/anansi/issues/2444)) ([f061e5b](https://github.com/ntucker/anansi/commit/f061e5b23e0ed4fac6c50b3ecf97aa4e8cfd3c68))

### [12.4.10](https://github.com/ntucker/anansi/compare/@anansi/generator-js@12.4.9...@anansi/generator-js@12.4.10) (2024-06-15)

**Note:** Version bump only for package @anansi/generator-js

### [12.4.9](https://github.com/ntucker/anansi/compare/@anansi/generator-js@12.4.8...@anansi/generator-js@12.4.9) (2024-06-14)

### 💅 Enhancement

- Use DataProvider ([bc3b933](https://github.com/ntucker/anansi/commit/bc3b9333259afe3c438457279dc8565b3134ea0c))

### 📦 Package

- Update all non-major dependencies ([#2438](https://github.com/ntucker/anansi/issues/2438)) ([9b047e3](https://github.com/ntucker/anansi/commit/9b047e35adbf203919de534140377c5f43460285))

### [12.4.8](https://github.com/ntucker/anansi/compare/@anansi/generator-js@12.4.7...@anansi/generator-js@12.4.8) (2024-06-11)

### 📦 Package

- Update `yeoman-environment` to v4.4.1 ([#2430](https://github.com/ntucker/anansi/issues/2430)) ([3bf9675](https://github.com/ntucker/anansi/commit/3bf9675a595f2c2d4e5d7265fa0a27024b213e28))
- Update all non-major dependencies ([#2426](https://github.com/ntucker/anansi/issues/2426)) ([a540582](https://github.com/ntucker/anansi/commit/a5405824875967108874280103a51d14722f5502))

### [12.4.7](https://github.com/ntucker/anansi/compare/@anansi/generator-js@12.4.6...@anansi/generator-js@12.4.7) (2024-05-25)

### 📦 Package

- Update `execa` to v9 ([#2410](https://github.com/ntucker/anansi/issues/2410)) ([64e2daa](https://github.com/ntucker/anansi/commit/64e2daa8a96cb0dc1c59f64bf1f32f785bc21e7e))
- Update all non-major dependencies ([#2406](https://github.com/ntucker/anansi/issues/2406)) ([c8ae650](https://github.com/ntucker/anansi/commit/c8ae650a7d32d5e91d10c7c75e5018de96e01a10))
- Update all non-major dependencies ([#2412](https://github.com/ntucker/anansi/issues/2412)) ([588575d](https://github.com/ntucker/anansi/commit/588575d46bff9413b3ffbf2fb9403d36dd2d1c99))
- Update all non-major dependencies ([#2413](https://github.com/ntucker/anansi/issues/2413)) ([082aad1](https://github.com/ntucker/anansi/commit/082aad19ae056ca30444a0f2e8501b656ac3c3ac))
- Update all non-major dependencies ([#2415](https://github.com/ntucker/anansi/issues/2415)) ([cd31e5a](https://github.com/ntucker/anansi/commit/cd31e5aab1364cd835d0f4f14a538fb0932a0b54))
- Update yeoman ([#2420](https://github.com/ntucker/anansi/issues/2420)) ([25caeab](https://github.com/ntucker/anansi/commit/25caeabb46d9c45d9864cd5fcd6d501130913023))

### [12.4.6](https://github.com/ntucker/anansi/compare/@anansi/generator-js@12.4.5...@anansi/generator-js@12.4.6) (2024-05-02)

### 📦 Package

- Update all non-major dependencies ([#2403](https://github.com/ntucker/anansi/issues/2403)) ([37aae7f](https://github.com/ntucker/anansi/commit/37aae7fd12d5c1b1aeecdfee39262656cb2dca43))

### [12.4.5](https://github.com/ntucker/anansi/compare/@anansi/generator-js@12.4.4...@anansi/generator-js@12.4.5) (2024-04-30)

### 📦 Package

- Update `import-meta-resolve` to ^4.1.0 ([#2402](https://github.com/ntucker/anansi/issues/2402)) ([a4fbdc8](https://github.com/ntucker/anansi/commit/a4fbdc82f4a15b18122c1e277576f74b0a24cdab))

### [12.4.4](https://github.com/ntucker/anansi/compare/@anansi/generator-js@12.4.3...@anansi/generator-js@12.4.4) (2024-04-26)

### 📦 Package

- Update all non-major dependencies ([#2390](https://github.com/ntucker/anansi/issues/2390)) ([0602b2e](https://github.com/ntucker/anansi/commit/0602b2e123e04e6af41124d784bc0fc695d75995))

### [12.4.3](https://github.com/ntucker/anansi/compare/@anansi/generator-js@12.4.2...@anansi/generator-js@12.4.3) (2024-04-17)

### 📦 Package

- Update `pacote` to v18 ([#2377](https://github.com/ntucker/anansi/issues/2377)) ([4e80f52](https://github.com/ntucker/anansi/commit/4e80f523fcf9f39b8578d48e6121d31477683c69))

### [12.4.2](https://github.com/ntucker/anansi/compare/@anansi/generator-js@12.4.1...@anansi/generator-js@12.4.2) (2024-04-16)

### 📦 Package

- Update all non-major dependencies ([#2375](https://github.com/ntucker/anansi/issues/2375)) ([eefd375](https://github.com/ntucker/anansi/commit/eefd375d3eef44829d04f478ea73c9acc7e1d963))

### [12.4.1](https://github.com/ntucker/anansi/compare/@anansi/generator-js@12.4.0...@anansi/generator-js@12.4.1) (2024-03-13)

### 🐛 Bug Fix

- Generated storybook config ([86164fe](https://github.com/ntucker/anansi/commit/86164fe25d41f2d203dab3346a4f6db092766b5e))

## [12.4.0](https://github.com/ntucker/anansi/compare/@anansi/generator-js@12.3.7...@anansi/generator-js@12.4.0) (2024-03-13)

### 🚀 Features

- Support storybook 8 ([abc091b](https://github.com/ntucker/anansi/commit/abc091b9806dfc07eb262a9ad3aa2095522b9a89))

### 📦 Package

- Update `yeoman-environment` to v4.4.0 ([#2347](https://github.com/ntucker/anansi/issues/2347)) ([08590fb](https://github.com/ntucker/anansi/commit/08590fb0a29c0a0143b15d518414a0b421000fcb))
- Update all non-major dependencies ([#2345](https://github.com/ntucker/anansi/issues/2345)) ([cf6d7a2](https://github.com/ntucker/anansi/commit/cf6d7a20a3e8bb72c359aeb8acf78f1924a70410))

### [12.3.7](https://github.com/ntucker/anansi/compare/@anansi/generator-js@12.3.6...@anansi/generator-js@12.3.7) (2024-02-29)

### 💅 Enhancement

- Inform about adding features after the fact ([e44ca98](https://github.com/ntucker/anansi/commit/e44ca98799524695af50ade056fe2ba89512c9ce))
- Remove extraneous RootProvider file when using SSR ([1aacf65](https://github.com/ntucker/anansi/commit/1aacf656373aa31a986115010eda59771788cdcb))

### 📦 Package

- Update `mem-fs` to ^4.1.0 ([#2330](https://github.com/ntucker/anansi/issues/2330)) ([298418f](https://github.com/ntucker/anansi/commit/298418f4f1f668455778cd6d28c541f7bbdb1eb8))

### [12.3.6](https://github.com/ntucker/anansi/compare/@anansi/generator-js@12.3.5...@anansi/generator-js@12.3.6) (2024-02-08)

### 📦 Package

- Get rid of unused yeoman-test which isn't updated ([8e004c3](https://github.com/ntucker/anansi/commit/8e004c39d242bd3a0b3cdd7b9e53db151a1aaabb))

### [12.3.5](https://github.com/ntucker/anansi/compare/@anansi/generator-js@12.3.4...@anansi/generator-js@12.3.5) (2024-01-31)

### 📦 Package

- Update `yeoman-environment` to v4.3.0 ([#2303](https://github.com/ntucker/anansi/issues/2303)) ([6a08fd0](https://github.com/ntucker/anansi/commit/6a08fd05e9277901b41504225b03b4ca07b25862))

### [12.3.4](https://github.com/ntucker/anansi/compare/@anansi/generator-js@12.3.3...@anansi/generator-js@12.3.4) (2024-01-19)

### 💅 Enhancement

- Update babel config for new babel version ([2f9d147](https://github.com/ntucker/anansi/commit/2f9d14798424f9504f0b3a0cc7b6b721aa5d07f7))

### [12.3.3](https://github.com/ntucker/anansi/compare/@anansi/generator-js@12.3.2...@anansi/generator-js@12.3.3) (2024-01-17)

### 📦 Package

- Update `yeoman-environment` to v4.2.1 ([#2282](https://github.com/ntucker/anansi/issues/2282)) ([a27be22](https://github.com/ntucker/anansi/commit/a27be22c0c2f82f729a467f46e8241293d4a82ef))
- Update all non-major dependencies ([#2284](https://github.com/ntucker/anansi/issues/2284)) ([6e04fe7](https://github.com/ntucker/anansi/commit/6e04fe7bb7d254f3526ad12bbde485784f0c0a3f))

### [12.3.2](https://github.com/ntucker/anansi/compare/@anansi/generator-js@12.3.1...@anansi/generator-js@12.3.2) (2023-12-13)

### 💅 Enhancement

- Webpack template should explicitly disable sass to silence warning ([3b3a70d](https://github.com/ntucker/anansi/commit/3b3a70d24cd0cdc71fb8f68402eb5ffd969588f1))

### 🐛 Bug Fix

- Story template for splash ([546fe08](https://github.com/ntucker/anansi/commit/546fe0872b0cf4e2404f484af7b27631b2e71b1a))

### [12.3.1](https://github.com/ntucker/anansi/compare/@anansi/generator-js@12.3.0...@anansi/generator-js@12.3.1) (2023-12-13)

### 🐛 Bug Fix

- Only use wyw-in-js babel when it's installed ([93df1c2](https://github.com/ntucker/anansi/commit/93df1c247ac879f6fc17e5981e13e11ee9275c59))

## [12.3.0](https://github.com/ntucker/anansi/compare/@anansi/generator-js@12.2.1...@anansi/generator-js@12.3.0) (2023-12-09)

### 🚀 Features

- Support linaria 6 ([aa81be9](https://github.com/ntucker/anansi/commit/aa81be9804f62a0636fd641e01e57427625bdb77))

### [12.2.1](https://github.com/ntucker/anansi/compare/@anansi/generator-js@12.2.0...@anansi/generator-js@12.2.1) (2023-12-04)

### 📦 Package

- Update all non-major dependencies ([#2250](https://github.com/ntucker/anansi/issues/2250)) ([a5b1a05](https://github.com/ntucker/anansi/commit/a5b1a0564f8ff7640a5fd34d04d6134557164838))

## [12.2.0](https://github.com/ntucker/anansi/compare/@anansi/generator-js@12.1.6...@anansi/generator-js@12.2.0) (2023-11-19)

### 🚀 Features

- Remove salus from circleci ([21f5e80](https://github.com/ntucker/anansi/commit/21f5e809084225a4dfeceeeae244d1b26c2e39ec))

### 💅 Enhancement

- Integrate stackblitz config to package.json ([4f8fd58](https://github.com/ntucker/anansi/commit/4f8fd58f4b0c6d9b82c28835c5ee7def4082e987))
- Move eslintignore into package.json ([b633854](https://github.com/ntucker/anansi/commit/b633854e1bb07929d1340f1bbaf0b4cab920641c))

### 🐛 Bug Fix

- Import path in test template ([9a3b581](https://github.com/ntucker/anansi/commit/9a3b5814e24bfb78e3cffcee673ee4625b7b74ee))
- License correctly infers name and email ([87fb70a](https://github.com/ntucker/anansi/commit/87fb70a44181c3753cfc3a6bde0cf03b08792607))
- RootProvider template ([79c695b](https://github.com/ntucker/anansi/commit/79c695b17917055d99216c8810e38dd972c2a052))
- Ts path for resources ([06c021d](https://github.com/ntucker/anansi/commit/06c021d7f3c48ca94844da2c767c53e8c6e3a4f6))

### [12.1.6](https://github.com/ntucker/anansi/compare/@anansi/generator-js@12.1.5...@anansi/generator-js@12.1.6) (2023-11-18)

### 🐛 Bug Fix

- Storybook resource imports ([4baba28](https://github.com/ntucker/anansi/commit/4baba28aca2f016af079b80f8a47fe169a248c4d))

### [12.1.5](https://github.com/ntucker/anansi/compare/@anansi/generator-js@12.1.4...@anansi/generator-js@12.1.5) (2023-11-18)

### 💅 Enhancement

- Move some configurations into package.json ([df314c9](https://github.com/ntucker/anansi/commit/df314c963f4880c1918f8a33d926efdd33e489f6))

### 🐛 Bug Fix

- Storybook template import ([f877bb9](https://github.com/ntucker/anansi/commit/f877bb97c923abfbbc2f7cd70e03b0af6bbfa12b))

### 📦 Package

- Update `yeoman-environment` to v4.1.2 ([#2233](https://github.com/ntucker/anansi/issues/2233)) ([2555ba2](https://github.com/ntucker/anansi/commit/2555ba2be6c2ad18853f5cd32da80a5d2787ff6d))
- Update `yeoman-environment` to v4.1.3 ([#2234](https://github.com/ntucker/anansi/issues/2234)) ([6411350](https://github.com/ntucker/anansi/commit/6411350a3564d705528767b67eae629227cca81d))
- Update all non-major dependencies ([#2235](https://github.com/ntucker/anansi/issues/2235)) ([be97ab1](https://github.com/ntucker/anansi/commit/be97ab1838ad7580b1e59032a88716c446016a50))
- Update all non-major dependencies ([#2237](https://github.com/ntucker/anansi/issues/2237)) ([6cc0a6c](https://github.com/ntucker/anansi/commit/6cc0a6c85b644aec6070ed2b3694b7a7dde506ce))
- Update linting packages ([#2228](https://github.com/ntucker/anansi/issues/2228)) ([4782f92](https://github.com/ntucker/anansi/commit/4782f92a579ca1254ae7a0c422e3578790e5e415))
- Update yeoman (major) ([#2212](https://github.com/ntucker/anansi/issues/2212)) ([9c768f7](https://github.com/ntucker/anansi/commit/9c768f784ffa7c40cb6c5d82f282a23dc0bb6d86))

### [12.1.4](https://github.com/ntucker/anansi/compare/@anansi/generator-js@12.1.3...@anansi/generator-js@12.1.4) (2023-11-10)

### 📦 Package

- Update `gulp-filter` to v9 ([#2219](https://github.com/ntucker/anansi/issues/2219)) ([926a1d3](https://github.com/ntucker/anansi/commit/926a1d3b8c00a0ee6fceb3fc6d3cefcf43d9404d))
- Update `gulp-prettier` to v6 ([#2220](https://github.com/ntucker/anansi/issues/2220)) ([df80275](https://github.com/ntucker/anansi/commit/df802754590931d49fb508f4b329d993800fe511))
- Update `import-meta-resolve` to v4 ([#2217](https://github.com/ntucker/anansi/issues/2217)) ([fdbf225](https://github.com/ntucker/anansi/commit/fdbf225853fe958eee20eb1d17a7965b81e9f089))
- Update all non-major dependencies ([#2216](https://github.com/ntucker/anansi/issues/2216)) ([b7d76ee](https://github.com/ntucker/anansi/commit/b7d76eecb88caea2096bacc5b6c9a51822e6cc9f))
- Update all non-major dependencies ([#2225](https://github.com/ntucker/anansi/issues/2225)) ([3b68fbb](https://github.com/ntucker/anansi/commit/3b68fbbdde94619b814f4f5931b5851931997882))

### [12.1.3](https://github.com/ntucker/anansi/compare/@anansi/generator-js@12.1.2...@anansi/generator-js@12.1.3) (2023-10-28)

### 💅 Enhancement

- Setup yarn using corepack ([4ea34ea](https://github.com/ntucker/anansi/commit/4ea34eaf5005b163b8181f9e9415d2a3981056c0))
- Support latest data-client schema ([16b1021](https://github.com/ntucker/anansi/commit/16b1021e9ea0c74fcf7e41a62bd75a2dc34fac54))

### 📦 Package

- Update `yeoman-environment` to v4 ([#2204](https://github.com/ntucker/anansi/issues/2204)) ([a462ee0](https://github.com/ntucker/anansi/commit/a462ee0c63eca8156ad61b0b9d6e86fa5618312f))
- Update `yeoman-test` to v8 ([#2208](https://github.com/ntucker/anansi/issues/2208)) ([afad96d](https://github.com/ntucker/anansi/commit/afad96d00c2d9d0c1863c990206e6c0d26f51625))
- Update all non-major dependencies ([#2200](https://github.com/ntucker/anansi/issues/2200)) ([ad0ca8d](https://github.com/ntucker/anansi/commit/ad0ca8d65b4e90fc08d4e897093c1d5395690b7f))
- Update all non-major dependencies ([#2203](https://github.com/ntucker/anansi/issues/2203)) ([04be8f5](https://github.com/ntucker/anansi/commit/04be8f582ff960c4b699ca3a3b673da1e33d048d))
- Update Yarn to v4 ([#2202](https://github.com/ntucker/anansi/issues/2202)) ([a42b946](https://github.com/ntucker/anansi/commit/a42b946cc80cc9f4e5b2555ef3dae84d2b24d35c))

### [12.1.2](https://github.com/ntucker/anansi/compare/@anansi/generator-js@12.1.1...@anansi/generator-js@12.1.2) (2023-09-28)

### 📦 Package

- Update all non-major dependencies ([#2188](https://github.com/ntucker/anansi/issues/2188)) ([1d94253](https://github.com/ntucker/anansi/commit/1d942534e36d878ca3c646e36534ff82049e1f1f))

### [12.1.1](https://github.com/ntucker/anansi/compare/@anansi/generator-js@12.1.0...@anansi/generator-js@12.1.1) (2023-09-26)

### 📦 Package

- Update all non-major dependencies ([#2183](https://github.com/ntucker/anansi/issues/2183)) ([1eeea98](https://github.com/ntucker/anansi/commit/1eeea989173a9009a3828ccc9d36af39be53ad86))

## [12.1.0](https://github.com/ntucker/anansi/compare/@anansi/generator-js@12.0.13...@anansi/generator-js@12.1.0) (2023-09-23)

### 🚀 Features

- Use linaria 5 ([abf2079](https://github.com/ntucker/anansi/commit/abf207900c5add5e5cebad5beada6da0f222019f))

### 📦 Package

- Update all non-major dependencies ([#2175](https://github.com/ntucker/anansi/issues/2175)) ([8c6e708](https://github.com/ntucker/anansi/commit/8c6e7088c31cd73b5e7147fe2359d56746bcac65))
- Update all non-major dependencies ([#2179](https://github.com/ntucker/anansi/issues/2179)) ([b83077f](https://github.com/ntucker/anansi/commit/b83077f3274b4dc5c4c993c0954d30a7ed8ed0ce))

### [12.0.13](https://github.com/ntucker/anansi/compare/@anansi/generator-js@12.0.12...@anansi/generator-js@12.0.13) (2023-09-04)

### 📦 Package

- Update all non-major dependencies ([#2153](https://github.com/ntucker/anansi/issues/2153)) ([74d33b7](https://github.com/ntucker/anansi/commit/74d33b764cbd19c347bd41521e893aa735506091))

### [12.0.12](https://github.com/ntucker/anansi/compare/@anansi/generator-js@12.0.11...@anansi/generator-js@12.0.12) (2023-08-27)

### 💅 Enhancement

- Rename based on Reactive Data Client usage ([#2146](https://github.com/ntucker/anansi/issues/2146)) ([43ce219](https://github.com/ntucker/anansi/commit/43ce21998642a6e9a64779b65f808d1aaaac0f29))
- Update template to use modern coinbase api ([35a9e29](https://github.com/ntucker/anansi/commit/35a9e2909499a8eafa76d36741f618dea2fdd6d3))
- Use router's AsyncBoundary so error gets reset on nav ([f519cee](https://github.com/ntucker/anansi/commit/f519cee6ec9e196e49cfd3f50f4b128a9c868220))

### 📦 Package

- Update `execa` to v8 ([#2133](https://github.com/ntucker/anansi/issues/2133)) ([338108c](https://github.com/ntucker/anansi/commit/338108cda8f9edd8b5260178d5b43efa7018ddd5))
- Update `pacote` to v16 ([#2125](https://github.com/ntucker/anansi/issues/2125)) ([a639226](https://github.com/ntucker/anansi/commit/a6392267778a0ebd8e62efdb10d76b5e6200469b))
- Update `pacote` to v17 ([#2131](https://github.com/ntucker/anansi/issues/2131)) ([55d2b0f](https://github.com/ntucker/anansi/commit/55d2b0f1238ea69a9a3f43a7164eaec624fdeac2))
- Update all non-major dependencies ([#2136](https://github.com/ntucker/anansi/issues/2136)) ([c3be51d](https://github.com/ntucker/anansi/commit/c3be51d1ee193dae8080fabb7a8824fd585318bf))
- Update all non-major dependencies ([#2143](https://github.com/ntucker/anansi/issues/2143)) ([3f812be](https://github.com/ntucker/anansi/commit/3f812be22f4c5fcc0ae7b469d48132699e60f94b))

### [12.0.11](https://github.com/ntucker/anansi/compare/@anansi/generator-js@12.0.10...@anansi/generator-js@12.0.11) (2023-07-29)

### 🐛 Bug Fix

- Revert linaria to working version ([#2106](https://github.com/ntucker/anansi/issues/2106)) ([7d2054d](https://github.com/ntucker/anansi/commit/7d2054d9357d6c471815effe2fb18d98eeca3ef5))

### 📦 Package

- Update all non-major dependencies ([#2102](https://github.com/ntucker/anansi/issues/2102)) ([ad4be27](https://github.com/ntucker/anansi/commit/ad4be27a6a8c0a3377fd4db0fddac7d9ff7d90ad))

### [12.0.10](https://github.com/ntucker/anansi/compare/@anansi/generator-js@12.0.9...@anansi/generator-js@12.0.10) (2023-07-23)

### 📦 Package

- Update `gulp-filter` to v8 ([#2097](https://github.com/ntucker/anansi/issues/2097)) ([3564f38](https://github.com/ntucker/anansi/commit/3564f38bd810526fdc4bb81cc2dfae89b3061992))

### [12.0.9](https://github.com/ntucker/anansi/compare/@anansi/generator-js@12.0.8...@anansi/generator-js@12.0.9) (2023-07-14)

### 💅 Enhancement

- Trailing commas all is now default in prettier ([090d6a8](https://github.com/ntucker/anansi/commit/090d6a8ee94e3adf752a593a6c1a5e9fcea80ffb))

### [12.0.8](https://github.com/ntucker/anansi/compare/@anansi/generator-js@12.0.7...@anansi/generator-js@12.0.8) (2023-07-11)

### 📦 Package

- Update prettier (major) ([#2085](https://github.com/ntucker/anansi/issues/2085)) ([cb88722](https://github.com/ntucker/anansi/commit/cb887226e2084d045010db441c980a09eecd4bad))

### [12.0.7](https://github.com/ntucker/anansi/compare/@anansi/generator-js@12.0.6...@anansi/generator-js@12.0.7) (2023-07-06)

### 💅 Enhancement

- Move from rest-hooks to data-client ([0d8f6b7](https://github.com/ntucker/anansi/commit/0d8f6b7ad78cd712b1fa4f2c16a0d64ace4be135))

### [12.0.6](https://github.com/ntucker/anansi/compare/@anansi/generator-js@12.0.5...@anansi/generator-js@12.0.6) (2023-06-01)

### 📦 Package

- Update all non-major dependencies ([#2031](https://github.com/ntucker/anansi/issues/2031)) ([b6e507a](https://github.com/ntucker/anansi/commit/b6e507a0764608cda88aeeb07e9e373221a4f1ef))

### [12.0.5](https://github.com/ntucker/anansi/compare/@anansi/generator-js@12.0.4...@anansi/generator-js@12.0.5) (2023-05-24)

### 📦 Package

- Update all non-major dependencies ([#2015](https://github.com/ntucker/anansi/issues/2015)) ([09b9c59](https://github.com/ntucker/anansi/commit/09b9c5937717fce3809314931040da6b2e8ad6b6))
- Update all non-major dependencies ([#2022](https://github.com/ntucker/anansi/issues/2022)) ([3273223](https://github.com/ntucker/anansi/commit/3273223232a25bd0e0aa0dc4a616232fe7093a72))

### [12.0.4](https://github.com/ntucker/anansi/compare/@anansi/generator-js@12.0.3...@anansi/generator-js@12.0.4) (2023-05-19)

### 📦 Package

- Update all non-major dependencies ([#2014](https://github.com/ntucker/anansi/issues/2014)) ([a281c0e](https://github.com/ntucker/anansi/commit/a281c0e8403c7b30c1658c4107f9939b85e0363f))

### [12.0.3](https://github.com/ntucker/anansi/compare/@anansi/generator-js@12.0.2...@anansi/generator-js@12.0.3) (2023-05-17)

### 📦 Package

- Update all non-major dependencies ([#2009](https://github.com/ntucker/anansi/issues/2009)) ([6effe5d](https://github.com/ntucker/anansi/commit/6effe5d94018dd840ca4401ef83fdc48f92368f0))

### [12.0.2](https://github.com/ntucker/anansi/compare/@anansi/generator-js@12.0.1...@anansi/generator-js@12.0.2) (2023-05-09)

### 📦 Package

- Update all non-major dependencies ([#1999](https://github.com/ntucker/anansi/issues/1999)) ([59f73d4](https://github.com/ntucker/anansi/commit/59f73d40167f94cc1c323238a5245d4bb52a68b7))
- Update all non-major dependencies ([#2000](https://github.com/ntucker/anansi/issues/2000)) ([f7e082f](https://github.com/ntucker/anansi/commit/f7e082fc5f2942df641ab19e9aa405d1904989d6))

### [12.0.1](https://github.com/ntucker/anansi/compare/@anansi/generator-js@12.0.0...@anansi/generator-js@12.0.1) (2023-05-07)

### 📦 Package

- Update `@types/node` to v20 ([#1994](https://github.com/ntucker/anansi/issues/1994)) ([379a614](https://github.com/ntucker/anansi/commit/379a61487a585c9618c80a6d436e581931040c7f))
- Update all non-major dependencies ([#1986](https://github.com/ntucker/anansi/issues/1986)) ([f3ab671](https://github.com/ntucker/anansi/commit/f3ab671946bd12df8094cc90db3778962be20169))

## [12.0.0](https://github.com/ntucker/anansi/compare/@anansi/generator-js@11.2.5...@anansi/generator-js@12.0.0) (2023-04-25)

### ⚠ 💥 BREAKING CHANGES

- Requires node 18 or higher

### 💅 Enhancement

- meta-resolve is no longer async ([6bd09e0](https://github.com/ntucker/anansi/commit/6bd09e06411c01ed157fea3b5194e1fbe4749d60))

### 📦 Package

- Update `import-meta-resolve` to v3 ([53574d2](https://github.com/ntucker/anansi/commit/53574d264de68dbb8e2c96ad7ca509cce030ee31))
- Update all non-major dependencies ([#1972](https://github.com/ntucker/anansi/issues/1972)) ([32c6aed](https://github.com/ntucker/anansi/commit/32c6aede199a138ad8ffb6f8b58c08e71c6cdc63))

### [11.2.5](https://github.com/ntucker/anansi/compare/@anansi/generator-js@11.2.4...@anansi/generator-js@11.2.5) (2023-04-19)

### 📦 Package

- Update `mem-fs-editor` to v10 ([#1966](https://github.com/ntucker/anansi/issues/1966)) ([cbfe6ef](https://github.com/ntucker/anansi/commit/cbfe6ef9645d794c526c6a2e7c9032f1d23ab0f3))
- Update `mem-fs` to v3 ([#1967](https://github.com/ntucker/anansi/issues/1967)) ([5814b27](https://github.com/ntucker/anansi/commit/5814b279c169fa8020dc2357174db571455a12fc))

### [11.2.4](https://github.com/ntucker/anansi/compare/@anansi/generator-js@11.2.3...@anansi/generator-js@11.2.4) (2023-04-16)

### 📦 Package

- Update all non-major dependencies ([#1962](https://github.com/ntucker/anansi/issues/1962)) ([37d2c3c](https://github.com/ntucker/anansi/commit/37d2c3cba8beaafc89a18f71205554ebddae651a))

### [11.2.3](https://github.com/ntucker/anansi/compare/@anansi/generator-js@11.2.2...@anansi/generator-js@11.2.3) (2023-03-31)

### 💅 Enhancement

- Install normal storybook versions since 7 final release ([b97cd29](https://github.com/ntucker/anansi/commit/b97cd2938b69d08b0c49f2d6d970a6c1798c7271))

### [11.2.2](https://github.com/ntucker/anansi/compare/@anansi/generator-js@11.2.1...@anansi/generator-js@11.2.2) (2023-03-31)

**Note:** Version bump only for package @anansi/generator-js

### [11.2.1](https://github.com/ntucker/anansi/compare/@anansi/generator-js@11.2.0...@anansi/generator-js@11.2.1) (2023-03-28)

**Note:** Version bump only for package @anansi/generator-js

## [11.2.0](https://github.com/ntucker/anansi/compare/@anansi/generator-js@11.1.6...@anansi/generator-js@11.2.0) (2023-03-27)

### 🚀 Features

- Attempt to use yarn berry when yarn is detected ([abd5a8e](https://github.com/ntucker/anansi/commit/abd5a8eaf6bb5bad5d648ab13ef2856de888867c))

### 🐛 Bug Fix

- Templates reference packages correctly ([bb14f2f](https://github.com/ntucker/anansi/commit/bb14f2f2fa13940b0bf7eb4cf776c217650222f6))

### [11.1.6](https://github.com/ntucker/anansi/compare/@anansi/generator-js@11.1.5...@anansi/generator-js@11.1.6) (2023-03-26)

### 💅 Enhancement

- Scripts should just use 'run' rather than mention 'npm' ([2ea9e84](https://github.com/ntucker/anansi/commit/2ea9e8431ac924a7d0a881293e4ba43a2dff79b3))
- Simplify storybook preview template ([977e7d5](https://github.com/ntucker/anansi/commit/977e7d56259503891e2375b2717746717c639de6))

### 📦 Package

- Add missing packages ([aee7ef8](https://github.com/ntucker/anansi/commit/aee7ef83a19e352ff7ee03cd89914810ebf1ed6f))
- Update all non-major dependencies ([#1919](https://github.com/ntucker/anansi/issues/1919)) ([229fc87](https://github.com/ntucker/anansi/commit/229fc87a11f2e6ddc83aab052636eb46bb6327c3))
- We need redux for @rest-hooks/redux ([db60377](https://github.com/ntucker/anansi/commit/db603772d89a8fc85f091a5732c4f6e96c842f3b))

### [11.1.5](https://github.com/ntucker/anansi/compare/@anansi/generator-js@11.1.4...@anansi/generator-js@11.1.5) (2023-03-24)

### 🐛 Bug Fix

- vscode typescript path ([7824398](https://github.com/ntucker/anansi/commit/78243987dc3ab2f2aa60a9f9d3b1400c18445739))

### [11.1.4](https://github.com/ntucker/anansi/compare/@anansi/generator-js@11.1.3...@anansi/generator-js@11.1.4) (2023-03-24)

### 📦 Package

- Update all non-major dependencies ([#1913](https://github.com/ntucker/anansi/issues/1913)) ([ac1bfc0](https://github.com/ntucker/anansi/commit/ac1bfc09c229e48fdacd17c69456ea542d9d123a))

### [11.1.3](https://github.com/ntucker/anansi/compare/@anansi/generator-js@11.1.2...@anansi/generator-js@11.1.3) (2023-03-21)

### 💅 Enhancement

- Skip lib check for applications ([5099135](https://github.com/ntucker/anansi/commit/5099135017e516b51c73e897e1241b2eb95fc257))

### 📦 Package

- Update all non-major dependencies ([#1906](https://github.com/ntucker/anansi/issues/1906)) ([babee96](https://github.com/ntucker/anansi/commit/babee967b98dbb86e1f61c280c8067c3ee5e357c))

### [11.1.2](https://github.com/ntucker/anansi/compare/@anansi/generator-js@11.1.1...@anansi/generator-js@11.1.2) (2023-03-18)

### 🐛 Bug Fix

- Don't use addon we don't install ([cbb111f](https://github.com/ntucker/anansi/commit/cbb111f405026074b31890eccf3ca8734cb65f18))
- Proper transitive peerDeps ([2f6e870](https://github.com/ntucker/anansi/commit/2f6e8709d8db5180c9249eb705810da5a313e8fc))

### [11.1.1](https://github.com/ntucker/anansi/compare/@anansi/generator-js@11.1.0...@anansi/generator-js@11.1.1) (2023-03-18)

**Note:** Version bump only for package @anansi/generator-js

## [11.1.0](https://github.com/ntucker/anansi/compare/@anansi/generator-js@11.0.3...@anansi/generator-js@11.1.0) (2023-03-18)

### 🚀 Features

- Add @anansi/storybook ([#1891](https://github.com/ntucker/anansi/issues/1891)) ([65c6cd4](https://github.com/ntucker/anansi/commit/65c6cd4bed72c02ad4fb4fdc290cfae22d9b6a66))

### 💅 Enhancement

- Use TypeScript 5 moduleResolution settings ([370dec0](https://github.com/ntucker/anansi/commit/370dec02081a25fbf31317b5ed10510611883a48))

### [11.0.3](https://github.com/ntucker/anansi/compare/@anansi/generator-js@11.0.2...@anansi/generator-js@11.0.3) (2023-03-15)

### 💅 Enhancement

- Use moduleResolution: bundler for apps ([66e369b](https://github.com/ntucker/anansi/commit/66e369bf0c7c8378c46f9679d771de5f30316631))

### 📦 Package

- Update all non-major dependencies ([#1881](https://github.com/ntucker/anansi/issues/1881)) ([9f1b6ec](https://github.com/ntucker/anansi/commit/9f1b6eca48e28d74f422c1147ce145a6f9463a6d))
- Update babel packages ([#1879](https://github.com/ntucker/anansi/issues/1879)) ([6edf54a](https://github.com/ntucker/anansi/commit/6edf54a08da22a5b092e162b2d5c6a057f7153b8))

### [11.0.2](https://github.com/ntucker/anansi/compare/@anansi/generator-js@11.0.1...@anansi/generator-js@11.0.2) (2023-03-13)

### 📦 Package

- Update all non-major dependencies ([#1875](https://github.com/ntucker/anansi/issues/1875)) ([c05360b](https://github.com/ntucker/anansi/commit/c05360bb7a058feb6324d2736fbff5a59bdfa7e0))

### [11.0.1](https://github.com/ntucker/anansi/compare/@anansi/generator-js@11.0.0...@anansi/generator-js@11.0.1) (2023-03-09)

### 📦 Package

- Update `rimraf` to v4.3.1 ([#1870](https://github.com/ntucker/anansi/issues/1870)) ([5dbf9b6](https://github.com/ntucker/anansi/commit/5dbf9b660e42b8105789722ac16ae8fb2f9dc023))
- Update all non-major dependencies ([#1874](https://github.com/ntucker/anansi/issues/1874)) ([42d2d5c](https://github.com/ntucker/anansi/commit/42d2d5c7ed2c73fe79ceabd9c140f25f56766c79))
- Update JS test packages to ^29.5.0 ([#1868](https://github.com/ntucker/anansi/issues/1868)) ([2f7ba87](https://github.com/ntucker/anansi/commit/2f7ba87312ed49a817f607020f48058b69b0ca4f))

## [11.0.0](https://github.com/ntucker/anansi/compare/@anansi/generator-js@10.2.20...@anansi/generator-js@11.0.0) (2023-03-05)

### ⚠ 💥 BREAKING CHANGES

- Package is now ESM

### 💅 Enhancement

- Package is now ESM only ([d05d436](https://github.com/ntucker/anansi/commit/d05d436e0dd21b98205ed020a2c063bdb9263e7c))

### 📦 Package

- Update `execa` to v7 ([#1867](https://github.com/ntucker/anansi/issues/1867)) ([04adea9](https://github.com/ntucker/anansi/commit/04adea946dd5eabfd54eb5ffe1ca7241ddc0e6f3))

### [10.2.20](https://github.com/ntucker/anansi/compare/@anansi/generator-js@10.2.19...@anansi/generator-js@10.2.20) (2023-03-05)

### 🐛 Bug Fix

- Fix rollup version to 2 ([d188180](https://github.com/ntucker/anansi/commit/d188180e0c174f09eba33eb9d8613c0a092c0db6))

### 📦 Package

- Update all non-major dependencies ([#1863](https://github.com/ntucker/anansi/issues/1863)) ([20a34cc](https://github.com/ntucker/anansi/commit/20a34cce18310ac3164d5fdc709367d798df71ab))
- Update all non-major dependencies ([#1865](https://github.com/ntucker/anansi/issues/1865)) ([6592098](https://github.com/ntucker/anansi/commit/6592098fce49bddd5585503a8e52b96cafd4d3cb))

### [10.2.19](https://github.com/ntucker/anansi/compare/@anansi/generator-js@10.2.18...@anansi/generator-js@10.2.19) (2023-02-28)

**Note:** Version bump only for package @anansi/generator-js

### [10.2.18](https://github.com/ntucker/anansi/compare/@anansi/generator-js@10.2.17...@anansi/generator-js@10.2.18) (2023-02-28)

**Note:** Version bump only for package @anansi/generator-js

### [10.2.17](https://github.com/ntucker/anansi/compare/@anansi/generator-js@10.2.16...@anansi/generator-js@10.2.17) (2023-02-28)

### 💅 Enhancement

- No need for custom webpack externals ([7e27d6b](https://github.com/ntucker/anansi/commit/7e27d6b9ebd3f8bb1e930475a123d593bd9b9675))

### 📦 Package

- Update all non-major dependencies ([#1860](https://github.com/ntucker/anansi/issues/1860)) ([01da4c5](https://github.com/ntucker/anansi/commit/01da4c50d9e8cde4d26bc0b456e2eb5bfb04d100))

### [10.2.16](https://github.com/ntucker/anansi/compare/@anansi/generator-js@10.2.15...@anansi/generator-js@10.2.16) (2023-02-28)

### 🐛 Bug Fix

- devssl must be defined for templates ([abc58e6](https://github.com/ntucker/anansi/commit/abc58e6fd3820b60c3b715efcd7456dc91180408))

### [10.2.15](https://github.com/ntucker/anansi/compare/@anansi/generator-js@10.2.14...@anansi/generator-js@10.2.15) (2023-02-28)

### 💅 Enhancement

- Temp disable https until feature works ([28c36c8](https://github.com/ntucker/anansi/commit/28c36c8cda06d91b3f4c0628a781ffea3d4bf6ea))

### 🐛 Bug Fix

- Don't include core/server so cssinjs is not needed ([d831036](https://github.com/ntucker/anansi/commit/d83103672f54a8e33bf194ec887cdbff3afa285a))

### [10.2.14](https://github.com/ntucker/anansi/compare/@anansi/generator-js@10.2.13...@anansi/generator-js@10.2.14) (2023-02-26)

### 💅 Enhancement

- Add key to ExchangeRates ([d923155](https://github.com/ntucker/anansi/commit/d923155f318e6f65cfef25e097797d534a441acb))

### [10.2.13](https://github.com/ntucker/anansi/compare/@anansi/generator-js@10.2.12...@anansi/generator-js@10.2.13) (2023-02-26)

### 📦 Package

- Update all non-major dependencies ([#1853](https://github.com/ntucker/anansi/issues/1853)) ([6d67bf2](https://github.com/ntucker/anansi/commit/6d67bf2b70571d3d062383a0e4b727704551e3f2))
- Update babel packages ([#1852](https://github.com/ntucker/anansi/issues/1852)) ([cc5d1e5](https://github.com/ntucker/anansi/commit/cc5d1e5b6cca483a1681b844892b5d850669490e))
- Update JS test packages to ^29.4.3 ([#1854](https://github.com/ntucker/anansi/issues/1854)) ([088bc62](https://github.com/ntucker/anansi/commit/088bc6226301235fca3eed479569451feb8c70d1))

### [10.2.12](https://github.com/ntucker/anansi/compare/@anansi/generator-js@10.2.11...@anansi/generator-js@10.2.12) (2023-02-14)

### 📦 Package

- Update all non-major dependencies ([#1847](https://github.com/ntucker/anansi/issues/1847)) ([d145056](https://github.com/ntucker/anansi/commit/d145056e7273afa84bddd94ac73aed7576b5490d))
- Update all non-major dependencies ([#1848](https://github.com/ntucker/anansi/issues/1848)) ([3940b51](https://github.com/ntucker/anansi/commit/3940b513fc2e899e8bbfe0901714217fc9b896b2))
- Update all non-major dependencies ([#1850](https://github.com/ntucker/anansi/issues/1850)) ([f56024d](https://github.com/ntucker/anansi/commit/f56024d7647a549df96a7b43bc5651c336afa48e))

### [10.2.11](https://github.com/ntucker/anansi/compare/@anansi/generator-js@10.2.10...@anansi/generator-js@10.2.11) (2023-02-10)

### 📦 Package

- Update `yeoman-environment` to v3.14.0 ([#1844](https://github.com/ntucker/anansi/issues/1844)) ([d304ff1](https://github.com/ntucker/anansi/commit/d304ff1dfc7fe4cc5323c730f442aa5c54d0c68e))

### [10.2.10](https://github.com/ntucker/anansi/compare/@anansi/generator-js@10.2.9...@anansi/generator-js@10.2.10) (2023-02-09)

### 💅 Enhancement

- Use unsafe-inline for better legacy browser compat ([595cacb](https://github.com/ntucker/anansi/commit/595cacb9f157537bd0db7b71df8cc5e39dabfd85))

### 📦 Package

- Update all non-major dependencies ([#1838](https://github.com/ntucker/anansi/issues/1838)) ([0bd6008](https://github.com/ntucker/anansi/commit/0bd60089c57d81801d24fa1927cb50a285dde121))
- Update JS test packages to ^29.4.2 ([#1842](https://github.com/ntucker/anansi/issues/1842)) ([2a8c989](https://github.com/ntucker/anansi/commit/2a8c989127268c46524558f4c69714df20d6ca58))

### [10.2.9](https://github.com/ntucker/anansi/compare/@anansi/generator-js@10.2.8...@anansi/generator-js@10.2.9) (2023-01-29)

### 📦 Package

- Update all non-major dependencies ([#1831](https://github.com/ntucker/anansi/issues/1831)) ([0abe80e](https://github.com/ntucker/anansi/commit/0abe80ef359ee1ca4dd6760e9e39174541208c61))
- Update JS test packages ([#1827](https://github.com/ntucker/anansi/issues/1827)) ([b0eb13e](https://github.com/ntucker/anansi/commit/b0eb13efce78005fe179169d5e9e21d0e9d5bd57))

### [10.2.8](https://github.com/ntucker/anansi/compare/@anansi/generator-js@10.2.7...@anansi/generator-js@10.2.8) (2023-01-22)

### 📦 Package

- Update all non-major dependencies ([#1821](https://github.com/ntucker/anansi/issues/1821)) ([c554b53](https://github.com/ntucker/anansi/commit/c554b53d849a4b0135e1a78a69bbf14cd7085e0c))

### [10.2.7](https://github.com/ntucker/anansi/compare/@anansi/generator-js@10.2.6...@anansi/generator-js@10.2.7) (2023-01-18)

### 📦 Package

- Update `rimraf` to v4 ([#1817](https://github.com/ntucker/anansi/issues/1817)) ([1de7e67](https://github.com/ntucker/anansi/commit/1de7e67da2669bfe09f1c7ef5cd1f884dcf6ef60))
- Update all non-major dependencies ([#1808](https://github.com/ntucker/anansi/issues/1808)) ([9db0adf](https://github.com/ntucker/anansi/commit/9db0adf6c856d981cd32f40775b202244b42a763))
- Update linting packages ([#1811](https://github.com/ntucker/anansi/issues/1811)) ([51b95e6](https://github.com/ntucker/anansi/commit/51b95e64a755d64c6bc546602603f5a3fb175b59))

### [10.2.6](https://github.com/ntucker/anansi/compare/@anansi/generator-js@10.2.5...@anansi/generator-js@10.2.6) (2023-01-05)

### 📦 Package

- Update `@babel/core` to v7.20.12 ([#1802](https://github.com/ntucker/anansi/issues/1802)) ([9074ddf](https://github.com/ntucker/anansi/commit/9074ddfad34ef219db99a29ed4941d4da56238c2))
- Update all non-major dependencies ([#1801](https://github.com/ntucker/anansi/issues/1801)) ([6fef87d](https://github.com/ntucker/anansi/commit/6fef87df57ddfa1ae278a4e15371bd1326924b2a))

### [10.2.5](https://github.com/ntucker/anansi/compare/@anansi/generator-js@10.2.4...@anansi/generator-js@10.2.5) (2022-12-22)

### 📦 Package

- Update all non-major dependencies ([#1798](https://github.com/ntucker/anansi/issues/1798)) ([1287199](https://github.com/ntucker/anansi/commit/12871994f6b96801fa11d0470e386a14759c50a4))
- Update babel packages to v7.20.7 ([#1797](https://github.com/ntucker/anansi/issues/1797)) ([fb4e177](https://github.com/ntucker/anansi/commit/fb4e17750bb5cde5b5fb1a7cd8e7b3c508e9bda9))

### [10.2.4](https://github.com/ntucker/anansi/compare/@anansi/generator-js@10.2.3...@anansi/generator-js@10.2.4) (2022-12-17)

### 📦 Package

- Update all non-major dependencies ([#1790](https://github.com/ntucker/anansi/issues/1790)) ([575b8ba](https://github.com/ntucker/anansi/commit/575b8ba8948097f84699f6a4a729050a0bfb9538))
- Update all non-major dependencies ([#1793](https://github.com/ntucker/anansi/issues/1793)) ([453de31](https://github.com/ntucker/anansi/commit/453de319cac8e8e717a6ab800b4a4e9fafd7d4ba))

### [10.2.3](https://github.com/ntucker/anansi/compare/@anansi/generator-js@10.2.2...@anansi/generator-js@10.2.3) (2022-12-06)

### 📦 Package

- Update `yeoman-test` to v7 ([#1785](https://github.com/ntucker/anansi/issues/1785)) ([bb630e6](https://github.com/ntucker/anansi/commit/bb630e6a8983a1f2a61826ee3d06f488ad630f77))

### [10.2.2](https://github.com/ntucker/anansi/compare/@anansi/generator-js@10.2.1...@anansi/generator-js@10.2.2) (2022-12-02)

### 💅 Enhancement

- Switch back to @babel/runtime ([5bc1a67](https://github.com/ntucker/anansi/commit/5bc1a67d984d7987540c5b65bac9a6ab5f0e201f))

### 📦 Package

- Update all non-major dependencies ([#1783](https://github.com/ntucker/anansi/issues/1783)) ([3019ede](https://github.com/ntucker/anansi/commit/3019ede92dd7ab24ba87422fc9bcec2e2dab7296))

### [10.2.1](https://github.com/ntucker/anansi/compare/@anansi/generator-js@10.2.0...@anansi/generator-js@10.2.1) (2022-12-02)

### 💅 Enhancement

- Use @babel/runtime-corejs3 ([00f0118](https://github.com/ntucker/anansi/commit/00f0118cc713e04465c6eb6f88ea10b14f5cf062))

### 📦 Package

- Update all non-major dependencies ([#1778](https://github.com/ntucker/anansi/issues/1778)) ([fdd9086](https://github.com/ntucker/anansi/commit/fdd908697735303705402bcc9567f7edeb4c0969))
- Update babel packages to v7.20.5 ([#1776](https://github.com/ntucker/anansi/issues/1776)) ([a231b89](https://github.com/ntucker/anansi/commit/a231b891a77501717db2e0a3ad351d1d9ed55784))

## [10.2.0](https://github.com/ntucker/anansi/compare/@anansi/generator-js@10.1.1...@anansi/generator-js@10.2.0) (2022-11-23)

### 🚀 Features

- Support new webpack config ([1aeae19](https://github.com/ntucker/anansi/commit/1aeae1981501aaa896d8920ce55261087eedad47))

### 💅 Enhancement

- useLive() in template ([af4b618](https://github.com/ntucker/anansi/commit/af4b618c57e7561927c8b4b2d8d77496903732b8))

### [10.1.1](https://github.com/ntucker/anansi/compare/@anansi/generator-js@10.1.0...@anansi/generator-js@10.1.1) (2022-11-17)

### 💅 Enhancement

- Use AsyncBoundary from rest-hooks ([eaeb925](https://github.com/ntucker/anansi/commit/eaeb9259494e2f2660c27c213c77a3924b6589f5))

## [10.1.0](https://github.com/ntucker/anansi/compare/@anansi/generator-js@10.0.11...@anansi/generator-js@10.1.0) (2022-11-16)

### 🚀 Features

- Support latest @rest-hooks/react pkg ([7d48c2e](https://github.com/ntucker/anansi/commit/7d48c2eae1842c1f24335f27a1bb1da5582287e9))

### 💅 Enhancement

- Compatibility with rest-hooks@7 ([779a8a7](https://github.com/ntucker/anansi/commit/779a8a70830ea3d2510757e983295d015020b68b))
- start:server should serve assets ([8628c33](https://github.com/ntucker/anansi/commit/8628c338c886ed875f6f69fe731559271801b18d))

### [10.0.11](https://github.com/ntucker/anansi/compare/@anansi/generator-js@10.0.10...@anansi/generator-js@10.0.11) (2022-11-15)

### 💅 Enhancement

- Don't install @rest-hooks/core ([a127649](https://github.com/ntucker/anansi/commit/a1276499296fb032de4327b25bc870855ab6d12b))

### 📦 Package

- Update all non-major dependencies ([#1753](https://github.com/ntucker/anansi/issues/1753)) ([82e33a4](https://github.com/ntucker/anansi/commit/82e33a49c0bb63397f6e4ece0fca0b9207f560a6))

### [10.0.10](https://github.com/ntucker/anansi/compare/@anansi/generator-js@10.0.9...@anansi/generator-js@10.0.10) (2022-11-10)

### 📦 Package

- Update JS test packages to ^29.3.1 ([#1748](https://github.com/ntucker/anansi/issues/1748)) ([e9ba003](https://github.com/ntucker/anansi/commit/e9ba0034b4aa8e52b02a7f4d7637b21b8755cb1a))

### [10.0.9](https://github.com/ntucker/anansi/compare/@anansi/generator-js@10.0.8...@anansi/generator-js@10.0.9) (2022-11-08)

### 📦 Package

- Update JS test packages to ^29.3.0 ([#1746](https://github.com/ntucker/anansi/issues/1746)) ([33a1331](https://github.com/ntucker/anansi/commit/33a1331bb1e595727fcaeaf7ac06b83122f34ca2))

### [10.0.8](https://github.com/ntucker/anansi/compare/@anansi/generator-js@10.0.7...@anansi/generator-js@10.0.8) (2022-11-06)

### 📦 Package

- Update babel packages ([#1736](https://github.com/ntucker/anansi/issues/1736)) ([2ec01f5](https://github.com/ntucker/anansi/commit/2ec01f585dc90f5d366e7d1626a3f8b1cf7b752c))

### [10.0.7](https://github.com/ntucker/anansi/compare/@anansi/generator-js@10.0.6...@anansi/generator-js@10.0.7) (2022-11-03)

### 📦 Package

- Update all non-major dependencies ([#1735](https://github.com/ntucker/anansi/issues/1735)) ([45a3129](https://github.com/ntucker/anansi/commit/45a31290a87afa26d080b56aa4e06e09c3681431))

### [10.0.6](https://github.com/ntucker/anansi/compare/@anansi/generator-js@10.0.5...@anansi/generator-js@10.0.6) (2022-10-27)

### 📦 Package

- Update all non-major dependencies ([#1725](https://github.com/ntucker/anansi/issues/1725)) ([a1fb374](https://github.com/ntucker/anansi/commit/a1fb37430afaf254f97cec452d88c4bb18629a82))

### [10.0.5](https://github.com/ntucker/anansi/compare/@anansi/generator-js@10.0.4...@anansi/generator-js@10.0.5) (2022-10-26)

### 📦 Package

- Update all non-major dependencies ([#1722](https://github.com/ntucker/anansi/issues/1722)) ([e80552d](https://github.com/ntucker/anansi/commit/e80552df7463c635935f22a1797dadc72b58f067))
- Update JS test packages to ^29.2.2 ([#1721](https://github.com/ntucker/anansi/issues/1721)) ([9e90458](https://github.com/ntucker/anansi/commit/9e90458c041af252d170b77028628962fc7314a4))

### [10.0.4](https://github.com/ntucker/anansi/compare/@anansi/generator-js@10.0.3...@anansi/generator-js@10.0.4) (2022-10-21)

### 📦 Package

- Update babel packages to v7.19.6 ([#1715](https://github.com/ntucker/anansi/issues/1715)) ([6be2305](https://github.com/ntucker/anansi/commit/6be2305008f4fd7d16dddc2f6b90b88f88372394))

### [10.0.3](https://github.com/ntucker/anansi/compare/@anansi/generator-js@10.0.2...@anansi/generator-js@10.0.3) (2022-10-19)

### 📦 Package

- Update all non-major dependencies ([#1713](https://github.com/ntucker/anansi/issues/1713)) ([ad67882](https://github.com/ntucker/anansi/commit/ad67882e206fbf38bcefbec02b20cc891d577537))
- Update JS test packages ([#1712](https://github.com/ntucker/anansi/issues/1712)) ([4713fca](https://github.com/ntucker/anansi/commit/4713fcad5477ca82daedce1b0f951b4df4e5ae0b))

### [10.0.2](https://github.com/ntucker/anansi/compare/@anansi/generator-js@10.0.1...@anansi/generator-js@10.0.2) (2022-10-15)

### 📦 Package

- Update `pacote` to v15 ([#1703](https://github.com/ntucker/anansi/issues/1703)) ([cde8cc1](https://github.com/ntucker/anansi/commit/cde8cc1dc5c1b9e80532fce55745cfcb38c96083))
- Update all non-major dependencies ([#1700](https://github.com/ntucker/anansi/issues/1700)) ([0fe001b](https://github.com/ntucker/anansi/commit/0fe001bf74d39778bb01d5f3dac33115bfed343e))
- Update all non-major dependencies ([#1701](https://github.com/ntucker/anansi/issues/1701)) ([9fb6886](https://github.com/ntucker/anansi/commit/9fb688661c223b9f08797164a35453c4f633ee5a))
- Update JS test packages to ^29.2.0 ([#1699](https://github.com/ntucker/anansi/issues/1699)) ([04b985a](https://github.com/ntucker/anansi/commit/04b985a6d58d808f942355e409c38cd63c381c4b))

### [10.0.1](https://github.com/ntucker/anansi/compare/@anansi/generator-js@10.0.0...@anansi/generator-js@10.0.1) (2022-10-10)

### 💅 Enhancement

- Move api definition to new canonical location ([9527090](https://github.com/ntucker/anansi/commit/952709067b3283bbf6619114da69530d649121a7))

### 🐛 Bug Fix

- Node requirements for cli ([8dc6622](https://github.com/ntucker/anansi/commit/8dc6622d06a77aacbda77aa32f5b22bf5ae5f307))

## [10.0.0](https://github.com/ntucker/anansi/compare/@anansi/generator-js@9.0.23...@anansi/generator-js@10.0.0) (2022-10-07)

### ⚠ 💥 BREAKING CHANGES

- node 14 or higher required

Co-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>
Co-authored-by: Nathaniel Tucker <me@ntucker.me>

### 📦 Package

- Update `pacote` to v14 ([#1691](https://github.com/ntucker/anansi/issues/1691)) ([a52004b](https://github.com/ntucker/anansi/commit/a52004b54b3764a50534f17c4e5acb4d31d14f40))
- Update all non-major dependencies ([#1685](https://github.com/ntucker/anansi/issues/1685)) ([3ac2591](https://github.com/ntucker/anansi/commit/3ac2591d0cef167fd0a36d0c6d84c6c5d83462fb))
- Update all non-major dependencies ([#1689](https://github.com/ntucker/anansi/issues/1689)) ([1acc72c](https://github.com/ntucker/anansi/commit/1acc72c4028dab8805db6478e96cfcc235a72dfd))

### [9.0.23](https://github.com/ntucker/anansi/compare/@anansi/generator-js@9.0.22...@anansi/generator-js@9.0.23) (2022-10-01)

### 🐛 Bug Fix

- fix path for exchange endpoint ([fcb47d5](https://github.com/ntucker/anansi/commit/fcb47d55232dfa30b7d1a036ff97896f7c210253))
- Fix test for new rest ([603770a](https://github.com/ntucker/anansi/commit/603770a584ef7429f066649fb401b2246d0f2abf))

### [9.0.22](https://github.com/ntucker/anansi/compare/@anansi/generator-js@9.0.21...@anansi/generator-js@9.0.22) (2022-10-01)

### 📦 Package

- Update `@rest-hooks/rest` to v6 ([#1684](https://github.com/ntucker/anansi/issues/1684)) ([3a6d82d](https://github.com/ntucker/anansi/commit/3a6d82d2d82291354bd1125fe3f24f294a643e03))

### [9.0.21](https://github.com/ntucker/anansi/compare/@anansi/generator-js@9.0.20...@anansi/generator-js@9.0.21) (2022-09-30)

### 📦 Package

- Update JS test packages ([#1680](https://github.com/ntucker/anansi/issues/1680)) ([b4cf5e9](https://github.com/ntucker/anansi/commit/b4cf5e9ff6a5208ea7c841105a13317acaff2f82))

### [9.0.20](https://github.com/ntucker/anansi/compare/@anansi/generator-js@9.0.19...@anansi/generator-js@9.0.20) (2022-09-29)

### 📦 Package

- Update all non-major dependencies ([#1674](https://github.com/ntucker/anansi/issues/1674)) ([1356e7b](https://github.com/ntucker/anansi/commit/1356e7bdd2b52b45d771f84e42bcb77e4326b424))
- Update babel packages ([#1673](https://github.com/ntucker/anansi/issues/1673)) ([75fe563](https://github.com/ntucker/anansi/commit/75fe563f44777a379845c85201c7d0ef663e940b))
- Update JS test packages ([#1677](https://github.com/ntucker/anansi/issues/1677)) ([f9cc893](https://github.com/ntucker/anansi/commit/f9cc893fb9a16f276f05967a6abaeebd9cdf3b8f))

### [9.0.19](https://github.com/ntucker/anansi/compare/@anansi/generator-js@9.0.18...@anansi/generator-js@9.0.19) (2022-09-25)

### 📦 Package

- Update all non-major dependencies ([#1671](https://github.com/ntucker/anansi/issues/1671)) ([8a7ae7e](https://github.com/ntucker/anansi/commit/8a7ae7e9798a92ff5e260f1b000fe63abb6478e0))

### [9.0.18](https://github.com/ntucker/anansi/compare/@anansi/generator-js@9.0.17...@anansi/generator-js@9.0.18) (2022-09-14)

### 📦 Package

- Update babel packages to v7.19.1 ([#1662](https://github.com/ntucker/anansi/issues/1662)) ([28c2a3f](https://github.com/ntucker/anansi/commit/28c2a3f10b72f3474092a8f2fa51318941336d5b))

### [9.0.17](https://github.com/ntucker/anansi/compare/@anansi/generator-js@9.0.16...@anansi/generator-js@9.0.17) (2022-09-14)

### 📦 Package

- Update all non-major dependencies ([#1657](https://github.com/ntucker/anansi/issues/1657)) ([7ba73d3](https://github.com/ntucker/anansi/commit/7ba73d31db314f42157cac0012524b6654f2aaba))
- Update all non-major dependencies ([#1659](https://github.com/ntucker/anansi/issues/1659)) ([9fd4f02](https://github.com/ntucker/anansi/commit/9fd4f02939d6ab327a528837ec91365ad334c659))
- Update JS test packages ([#1652](https://github.com/ntucker/anansi/issues/1652)) ([14bffc4](https://github.com/ntucker/anansi/commit/14bffc43cc4dd455eead6b72853c4a9b56922e58))

### [9.0.16](https://github.com/ntucker/anansi/compare/@anansi/generator-js@9.0.15...@anansi/generator-js@9.0.16) (2022-09-08)

### 📦 Package

- Update all non-major dependencies ([#1646](https://github.com/ntucker/anansi/issues/1646)) ([f6afb7c](https://github.com/ntucker/anansi/commit/f6afb7c2b398ac6741b21bdbe68e9506c9475956))

### [9.0.15](https://github.com/ntucker/anansi/compare/@anansi/generator-js@9.0.14...@anansi/generator-js@9.0.15) (2022-09-06)

### 📦 Package

- Update `@types/node` to v18 ([#1644](https://github.com/ntucker/anansi/issues/1644)) ([190de8b](https://github.com/ntucker/anansi/commit/190de8b00a2f7674ba4130a0b8046f9752c85957))
- Update babel packages to v7.19.0 ([#1638](https://github.com/ntucker/anansi/issues/1638)) ([b7438d1](https://github.com/ntucker/anansi/commit/b7438d107b7785aad2f7a336a6121f7a78217b3b))
- Update JS test packages to ^29.0.2 ([#1640](https://github.com/ntucker/anansi/issues/1640)) ([102b01a](https://github.com/ntucker/anansi/commit/102b01a5c30b3df270e1b73062acaee2e9b1c774))

### [9.0.14](https://github.com/ntucker/anansi/compare/@anansi/generator-js@9.0.13...@anansi/generator-js@9.0.14) (2022-08-31)

### 📦 Package

- Update JS test packages to ^29.0.1 ([#1634](https://github.com/ntucker/anansi/issues/1634)) ([8e91a00](https://github.com/ntucker/anansi/commit/8e91a00c968f677a6a1505ed4f7f7a15db288d81))

### [9.0.13](https://github.com/ntucker/anansi/compare/@anansi/generator-js@9.0.12...@anansi/generator-js@9.0.13) (2022-08-25)

### 📦 Package

- Update `@babel/core` to v7.18.13 ([#1622](https://github.com/ntucker/anansi/issues/1622)) ([431a2b4](https://github.com/ntucker/anansi/commit/431a2b49453e8937c5f9e376a5f26395117a1d35))
- Update JS test packages to v29 (major) ([#1629](https://github.com/ntucker/anansi/issues/1629)) ([d3598d6](https://github.com/ntucker/anansi/commit/d3598d652ab3070903cfbf6988b5dacf6a5943f6))

### [9.0.12](https://github.com/ntucker/anansi/compare/@anansi/generator-js@9.0.11...@anansi/generator-js@9.0.12) (2022-08-21)

### 📦 Package

- sass, pacote ([#1621](https://github.com/ntucker/anansi/issues/1621)) ([668d60d](https://github.com/ntucker/anansi/commit/668d60dc88224acd9ee7c7defca640ebbfc6cf62))
- Update all non-major dependencies ([#1616](https://github.com/ntucker/anansi/issues/1616)) ([00e5885](https://github.com/ntucker/anansi/commit/00e588516d58f736f780ac0ef3469c3f69a48360))

### [9.0.11](https://github.com/ntucker/anansi/compare/@anansi/generator-js@9.0.10...@anansi/generator-js@9.0.11) (2022-08-13)

### 📦 Package

- Pin dependencies ([#1608](https://github.com/ntucker/anansi/issues/1608)) ([42cd020](https://github.com/ntucker/anansi/commit/42cd020d19ada65f62db0c0f95041acbe0212a50))

### [9.0.10](https://github.com/ntucker/anansi/compare/@anansi/generator-js@9.0.9...@anansi/generator-js@9.0.10) (2022-08-04)

### 📦 Package

- mem-fs-editor, sass ([#1606](https://github.com/ntucker/anansi/issues/1606)) ([5466f13](https://github.com/ntucker/anansi/commit/5466f13e92b808259e51fda6e50fa96bd41df81d))
- Provide mem-fs to mem-fs-editor ([1468af6](https://github.com/ntucker/anansi/commit/1468af680f2900482e4c861a90290c4b46847585))

### [9.0.9](https://github.com/ntucker/anansi/compare/@anansi/generator-js@9.0.8...@anansi/generator-js@9.0.9) (2022-08-01)

### 📦 Package

- Update babel packages to v7.18.10 ([#1603](https://github.com/ntucker/anansi/issues/1603)) ([bbaa15c](https://github.com/ntucker/anansi/commit/bbaa15c9e9c1e07479568acfb8e91a6ec4692833))

### [9.0.8](https://github.com/ntucker/anansi/compare/@anansi/generator-js@9.0.7...@anansi/generator-js@9.0.8) (2022-07-30)

### 💅 Enhancement

- Use latest linaria ([7d888bc](https://github.com/ntucker/anansi/commit/7d888bc191542578aa7cd0605092f6f4a4303b07))

### 📦 Package

- autoprefixer, yeoman-environment, yeoman-generator ([#1596](https://github.com/ntucker/anansi/issues/1596)) ([79dbc39](https://github.com/ntucker/anansi/commit/79dbc39d66394cf01e7bb8ed656b4a0a5adac2aa))
- Update `style-loader` to v3 ([#1598](https://github.com/ntucker/anansi/issues/1598)) ([c0b2d0d](https://github.com/ntucker/anansi/commit/c0b2d0d3dc421c8109123159d064cf6e5e5b6ec0))

### [9.0.7](https://github.com/ntucker/anansi/compare/@anansi/generator-js@9.0.6...@anansi/generator-js@9.0.7) (2022-07-26)

**Note:** Version bump only for package @anansi/generator-js

### [9.0.6](https://github.com/ntucker/anansi/compare/@anansi/generator-js@9.0.5...@anansi/generator-js@9.0.6) (2022-07-23)

### 📦 Package

- Add @types/react-test-renderer ([5ce362a](https://github.com/ntucker/anansi/commit/5ce362a0a87ff03cb4b71686b6fbafb47ae86b72))
- Remove critters until it is compatible ([5969f04](https://github.com/ntucker/anansi/commit/5969f04a2d6fcd74d549240faa3acde3d8d876de))

### [9.0.5](https://github.com/ntucker/anansi/compare/@anansi/generator-js@9.0.4...@anansi/generator-js@9.0.5) (2022-07-19)

### 📦 Package

- Update `dotenv-webpack` to v8 ([#1584](https://github.com/ntucker/anansi/issues/1584)) ([3597690](https://github.com/ntucker/anansi/commit/3597690f7c334a7ae6a3f009b0ee1a1f6bb1edfc))
- Update babel monorepo to v7.18.9 ([#1583](https://github.com/ntucker/anansi/issues/1583)) ([f49c211](https://github.com/ntucker/anansi/commit/f49c211c633b6bbabdf50e4c8dd62cfd13015e22))

### [9.0.4](https://github.com/ntucker/anansi/compare/@anansi/generator-js@9.0.3...@anansi/generator-js@9.0.4) (2022-07-16)

### 📦 Package

- Update jest monorepo to ^28.1.3 ([#1579](https://github.com/ntucker/anansi/issues/1579)) ([67eb63f](https://github.com/ntucker/anansi/commit/67eb63f426580c74027114f33c5ebfa06c8a366b))

### [9.0.3](https://github.com/ntucker/anansi/compare/@anansi/generator-js@9.0.2...@anansi/generator-js@9.0.3) (2022-07-08)

### 🐛 Bug Fix

- Add base module resolution to jest template ([3935e6a](https://github.com/ntucker/anansi/commit/3935e6a20da17eccfb943b0488388d74db0bc0d3))
- Don't use scss extension when linaria is used ([a88153b](https://github.com/ntucker/anansi/commit/a88153bcef0bf5665a1d34f8db4bfc3c74dd1e1a))

### [9.0.2](https://github.com/ntucker/anansi/compare/@anansi/generator-js@9.0.1...@anansi/generator-js@9.0.2) (2022-06-29)

### 🐛 Bug Fix

- Include .yarnrc.yml when publishing ([1e4c243](https://github.com/ntucker/anansi/commit/1e4c243528626650048a7cda62e1fc90fe391565))
- install jest-environment-jsdom ([86617b1](https://github.com/ntucker/anansi/commit/86617b1dfd5da027936fa8712a69b05be009b3bb))

### [9.0.1](https://github.com/ntucker/anansi/compare/@anansi/generator-js@9.0.0...@anansi/generator-js@9.0.1) (2022-06-29)

### 📦 Package

- Update babel monorepo to v7.18.6 ([#1566](https://github.com/ntucker/anansi/issues/1566)) ([1634f13](https://github.com/ntucker/anansi/commit/1634f1358de98ba724433ffb462094ad17f88b72))
- Update jest monorepo to ^28.1.2 ([#1567](https://github.com/ntucker/anansi/issues/1567)) ([2e614b1](https://github.com/ntucker/anansi/commit/2e614b1bc54ade3cf78717e7d26d606f5e917888))

## [9.0.0](https://github.com/ntucker/anansi/compare/@anansi/generator-js@8.3.2...@anansi/generator-js@9.0.0) (2022-06-23)

### ⚠ 💥 BREAKING CHANGES

- Must use appSpout; Spouts need two generics

### 💅 Enhancement

- Spouts produce props in both directions ([#1559](https://github.com/ntucker/anansi/issues/1559)) ([898cdde](https://github.com/ntucker/anansi/commit/898cdde500a204a7a4dc155ac7ee51930172380e))

### 📦 Package

- sass, babel-plugin-ramda, pacote ([#1560](https://github.com/ntucker/anansi/issues/1560)) ([8d959de](https://github.com/ntucker/anansi/commit/8d959def13bb4d185c1617ef2380b61da1024e26))
- Update all non-major dependencies ([#1553](https://github.com/ntucker/anansi/issues/1553)) ([87df815](https://github.com/ntucker/anansi/commit/87df8150d050dc0d782c1a93cc1aef460baf9b1f))

### [8.3.2](https://github.com/ntucker/anansi/compare/@anansi/generator-js@8.3.1...@anansi/generator-js@8.3.2) (2022-06-15)

### 📦 Package

- Update `@types/node` to v17.0.44 ([#1550](https://github.com/ntucker/anansi/issues/1550)) ([70ae057](https://github.com/ntucker/anansi/commit/70ae057cd141088ab5ff94897b1e0d3d51188971))
- Update babel monorepo to v7.18.5 ([#1545](https://github.com/ntucker/anansi/issues/1545)) ([aaaa8bc](https://github.com/ntucker/anansi/commit/aaaa8bcaa4d9188e9671ee31dc09b7aa9e3ce988))

### [8.3.1](https://github.com/ntucker/anansi/compare/@anansi/generator-js@8.3.0...@anansi/generator-js@8.3.1) (2022-06-13)

### 💅 Enhancement

- Add comment on why 'unsafe-inline' is needed in devmode ([51a9882](https://github.com/ntucker/anansi/commit/51a988270aeb032a31ccf39cbc392d8857e7b281))
- Newer linaria version ([9a4006e](https://github.com/ntucker/anansi/commit/9a4006e648c58a675c4d719304c0aa470d317d9f))

### 🐛 Bug Fix

- Typo in CSP ([908e1ae](https://github.com/ntucker/anansi/commit/908e1ae164189fef2726e4ab5d6f211fd9e6b70a))

## [8.3.0](https://github.com/ntucker/anansi/compare/@anansi/generator-js@8.2.0...@anansi/generator-js@8.3.0) (2022-06-13)

### 🚀 Features

- Use JSONSpout ([8051a47](https://github.com/ntucker/anansi/commit/8051a478c0c59db5ec91b4282ea959a638867990))

## [8.2.0](https://github.com/ntucker/anansi/compare/@anansi/generator-js@8.1.0...@anansi/generator-js@8.2.0) (2022-06-12)

### 🚀 Features

- Add CSP support ([#1541](https://github.com/ntucker/anansi/issues/1541)) ([e8a7415](https://github.com/ntucker/anansi/commit/e8a7415db892d725b76a2d7d451670437d6fb8eb))

### 📦 Package

- Update `@types/node` to v17.0.42 ([#1542](https://github.com/ntucker/anansi/issues/1542)) ([7172056](https://github.com/ntucker/anansi/commit/7172056afa5b6027bb5ae0f9b5ec6362387fa276))

## [8.1.0](https://github.com/ntucker/anansi/compare/@anansi/generator-js@8.0.8...@anansi/generator-js@8.1.0) (2022-06-09)

### 🚀 Features

- SSR feature to codegen ([#1528](https://github.com/ntucker/anansi/issues/1528)) ([ad4e886](https://github.com/ntucker/anansi/commit/ad4e886e073ca17b26d6c33828836a06304c1cee))

### 💅 Enhancement

- Remove legacy react mode ([6301b57](https://github.com/ntucker/anansi/commit/6301b5739b873eaac6ec279767030e7cdc31f1f1))

### 📦 Package

- linaria, postcss-preset-env, ts-jest ([#1532](https://github.com/ntucker/anansi/issues/1532)) ([9bc617f](https://github.com/ntucker/anansi/commit/9bc617f664a1217f6a1553e7dabc44706c013429))
- linaria, sass ([#1537](https://github.com/ntucker/anansi/issues/1537)) ([4e9b77a](https://github.com/ntucker/anansi/commit/4e9b77a51aaafb8d8a4bdcb0791315fff984c423))
- Update all non-major dependencies ([#1531](https://github.com/ntucker/anansi/issues/1531)) ([2677241](https://github.com/ntucker/anansi/commit/26772415c2763f35c1720a08bb4b5417214f20d3))
- Update jest monorepo to ^28.1.1 ([#1534](https://github.com/ntucker/anansi/issues/1534)) ([b73dea2](https://github.com/ntucker/anansi/commit/b73dea2ee14f914bdbca189000265693d7fb112f))

### [8.0.8](https://github.com/ntucker/anansi/compare/@anansi/generator-js@8.0.7...@anansi/generator-js@8.0.8) (2022-05-29)

**Note:** Version bump only for package @anansi/generator-js

### [8.0.7](https://github.com/ntucker/anansi/compare/@anansi/generator-js@8.0.6...@anansi/generator-js@8.0.7) (2022-05-28)

### 💅 Enhancement

- Clear webpack cache on postinstall ([ea5b509](https://github.com/ntucker/anansi/commit/ea5b50942c96cf68a2855268361e1e4608449d68))

### 📦 Package

- Update all non-major dependencies ([#1523](https://github.com/ntucker/anansi/issues/1523)) ([1fdc897](https://github.com/ntucker/anansi/commit/1fdc897d632269e0405946419f632156aef71a14))

### [8.0.6](https://github.com/ntucker/anansi/compare/@anansi/generator-js@8.0.5...@anansi/generator-js@8.0.6) (2022-05-28)

### 📦 Package

- Update all non-major dependencies ([#1518](https://github.com/ntucker/anansi/issues/1518)) ([3d196fe](https://github.com/ntucker/anansi/commit/3d196fe164b66bde1375442758d8a9952e6e8a53))
- Update babel monorepo to v7.18.2 ([#1520](https://github.com/ntucker/anansi/issues/1520)) ([e0fe514](https://github.com/ntucker/anansi/commit/e0fe5142b0c308aff24b86faef6d70084c80691f))

### [8.0.5](https://github.com/ntucker/anansi/compare/@anansi/generator-js@8.0.4...@anansi/generator-js@8.0.5) (2022-05-24)

**Note:** Version bump only for package @anansi/generator-js

### [8.0.4](https://github.com/ntucker/anansi/compare/@anansi/generator-js@8.0.3...@anansi/generator-js@8.0.4) (2022-05-20)

### 📦 Package

- Update all non-major dependencies ([#1516](https://github.com/ntucker/anansi/issues/1516)) ([5d3e9c7](https://github.com/ntucker/anansi/commit/5d3e9c7e9dffcd2f3904e2bf2113df704ed18ffb))
- Update babel monorepo ([#1515](https://github.com/ntucker/anansi/issues/1515)) ([9d51b13](https://github.com/ntucker/anansi/commit/9d51b13218a67c17cfef56a1be88ac4af7933d03))

### [8.0.3](https://github.com/ntucker/anansi/compare/@anansi/generator-js@8.0.2...@anansi/generator-js@8.0.3) (2022-05-18)

**Note:** Version bump only for package @anansi/generator-js

### [8.0.2](https://github.com/ntucker/anansi/compare/@anansi/generator-js@8.0.1...@anansi/generator-js@8.0.2) (2022-05-17)

### 📦 Package

- Update all non-major dependencies ([#1494](https://github.com/ntucker/anansi/issues/1494)) ([d6cef4c](https://github.com/ntucker/anansi/commit/d6cef4ce2c190caddb5e4c7de654b5f1d32a4dd3))
- Update all non-major dependencies ([#1497](https://github.com/ntucker/anansi/issues/1497)) ([84d1fe3](https://github.com/ntucker/anansi/commit/84d1fe3884930b7abd74c65f5826ac1c20e16b29))
- Update all non-major dependencies ([#1506](https://github.com/ntucker/anansi/issues/1506)) ([f10170b](https://github.com/ntucker/anansi/commit/f10170b33abd3bd582d0df7d57638e16246325b6))
- Update babel monorepo to v7.17.12 ([#1505](https://github.com/ntucker/anansi/issues/1505)) ([cdf449c](https://github.com/ntucker/anansi/commit/cdf449c234da377c6968847a500ef77d7340c5bb))
- Update jest monorepo to ^28.1.0 ([#1493](https://github.com/ntucker/anansi/issues/1493)) ([7cc9df4](https://github.com/ntucker/anansi/commit/7cc9df4a439a0743bf243a5ad8393c62c067aa44))

### [8.0.1](https://github.com/ntucker/anansi/compare/@anansi/generator-js@8.0.0...@anansi/generator-js@8.0.1) (2022-05-04)

### 📦 Package

- Update all non-major dependencies ([#1491](https://github.com/ntucker/anansi/issues/1491)) ([c15a3dd](https://github.com/ntucker/anansi/commit/c15a3dd616e9504cc68cdc299dde9ddabff3237a))

## [8.0.0](https://github.com/ntucker/anansi/compare/@anansi/generator-js@7.3.16...@anansi/generator-js@8.0.0) (2022-04-30)

### ⚠ 💥 BREAKING CHANGES

- Requires TypeScript 4.3 and Jest 28

Co-authored-by: Renovate Bot <bot@renovateapp.com>
Co-authored-by: Nathaniel Tucker <me@ntucker.me>

### 📦 Package

- Update all non-major dependencies ([#1476](https://github.com/ntucker/anansi/issues/1476)) ([d6d2876](https://github.com/ntucker/anansi/commit/d6d28766edb86d743952caa6779cdae0316820ef))
- Update all non-major dependencies ([#1477](https://github.com/ntucker/anansi/issues/1477)) ([3d7e740](https://github.com/ntucker/anansi/commit/3d7e740bb76abc0bd2a4179a97870134202fc1f6))
- Update all non-major dependencies ([#1480](https://github.com/ntucker/anansi/issues/1480)) ([81a8df7](https://github.com/ntucker/anansi/commit/81a8df726666ea6d6ab83b0eac290d4eb650d24f))
- Update all non-major dependencies ([#1481](https://github.com/ntucker/anansi/issues/1481)) ([0debae7](https://github.com/ntucker/anansi/commit/0debae7a11cadc9acd4113603b829285cf5eb84a))
- Update all non-major dependencies ([#1489](https://github.com/ntucker/anansi/issues/1489)) ([5a35c99](https://github.com/ntucker/anansi/commit/5a35c99189ba3ee34a41ba83a6425231ad9ffa60))
- Update babel monorepo to v7.17.10 ([#1487](https://github.com/ntucker/anansi/issues/1487)) ([4cae6b5](https://github.com/ntucker/anansi/commit/4cae6b50855c2307ba1cf4e7293579d51614f978))
- Update jest monorepo to ^28.0.2 ([#1484](https://github.com/ntucker/anansi/issues/1484)) ([0792dbf](https://github.com/ntucker/anansi/commit/0792dbf9e9fe2c6b22eb5414ec2a7c7aaf1d9e48))
- Update jest monorepo to ^28.0.3 ([#1486](https://github.com/ntucker/anansi/issues/1486)) ([a5b325a](https://github.com/ntucker/anansi/commit/a5b325af0166351f40c421d4a3a0bef59f6d1218))
- Update jest monorepo to v28 (major) ([#1479](https://github.com/ntucker/anansi/issues/1479)) ([06338de](https://github.com/ntucker/anansi/commit/06338de8bf871945dac4b6b35155e49fd062bfdb))

### [7.3.16](https://github.com/ntucker/anansi/compare/@anansi/generator-js@7.3.15...@anansi/generator-js@7.3.16) (2022-04-22)

### 📦 Package

- Update all non-major dependencies ([#1474](https://github.com/ntucker/anansi/issues/1474)) ([0c51250](https://github.com/ntucker/anansi/commit/0c5125030474a72dc4dfa6a50fda76154c1662c9))

### [7.3.15](https://github.com/ntucker/anansi/compare/@anansi/generator-js@7.3.14...@anansi/generator-js@7.3.15) (2022-04-18)

### 📦 Package

- Update all non-major dependencies ([#1472](https://github.com/ntucker/anansi/issues/1472)) ([903e452](https://github.com/ntucker/anansi/commit/903e452e58dfacb14808d23e1aa883d6126dae1f))

### [7.3.14](https://github.com/ntucker/anansi/compare/@anansi/generator-js@7.3.13...@anansi/generator-js@7.3.14) (2022-04-16)

### 🐛 Bug Fix

- Include .github template ([14c866e](https://github.com/ntucker/anansi/commit/14c866e2234a5d89ea47c7e302837f3fcd81df0b))

### [7.3.13](https://github.com/ntucker/anansi/compare/@anansi/generator-js@7.3.12...@anansi/generator-js@7.3.13) (2022-04-16)

### 💅 Enhancement

- Always find yeoman generator package ([f273ce2](https://github.com/ntucker/anansi/commit/f273ce2f54bf07a6665ee149feb76b456ab04f61))
- Remove react/next as 18 has types ([5103034](https://github.com/ntucker/anansi/commit/5103034551c5c1ad22a5a378c5b2f79444137141))

### 📦 Package

- Update all non-major dependencies ([#1470](https://github.com/ntucker/anansi/issues/1470)) ([7989b53](https://github.com/ntucker/anansi/commit/7989b53c38673e9cda2d2c72be3d3f2193ac81d0))

### [7.3.12](https://github.com/ntucker/anansi/compare/@anansi/generator-js@7.3.11...@anansi/generator-js@7.3.12) (2022-04-08)

### 💅 Enhancement

- Install react-refresh 0.12 since it's now compatible ([395063f](https://github.com/ntucker/anansi/commit/395063fa1a60254d0bcbeef3ee0fa62aff217106))
- Use react 18 main types rather than next ([c2ab640](https://github.com/ntucker/anansi/commit/c2ab64021ef60c9d5e9ce5b71418c1673ab32f4a))

### 📦 Package

- Update `@rest-hooks/rest` to v4 ([#1463](https://github.com/ntucker/anansi/issues/1463)) ([7d228ca](https://github.com/ntucker/anansi/commit/7d228ca76a7b306ce2bca4168b7ca5c7b961310f))
- Update all non-major dependencies ([#1460](https://github.com/ntucker/anansi/issues/1460)) ([0e6a89b](https://github.com/ntucker/anansi/commit/0e6a89b3e988f1d2ed039e36a9e306b2e5c85fa1))
- Update babel monorepo to v7.17.9 ([#1459](https://github.com/ntucker/anansi/issues/1459)) ([57a3221](https://github.com/ntucker/anansi/commit/57a3221e07af845ff732c742af83abc5be3da19e))

### [7.3.11](https://github.com/ntucker/anansi/compare/@anansi/generator-js@7.3.9...@anansi/generator-js@7.3.11) (2022-04-02)

### 💅 Enhancement

- Import from react-dom/client ([cd492e9](https://github.com/ntucker/anansi/commit/cd492e9bb852d56fa8da3be1e36c9a42501a6b31))
- Update React version link ([dbd6413](https://github.com/ntucker/anansi/commit/dbd6413360fa533e203d76bd8c16cb5fcf96ee15))
- useResource -> useSuspense ([ebeb48c](https://github.com/ntucker/anansi/commit/ebeb48c506e78a85e925afdabbacced76990d613))

### 📦 Package

- Update all non-major dependencies ([#1452](https://github.com/ntucker/anansi/issues/1452)) ([354fb41](https://github.com/ntucker/anansi/commit/354fb41e650d2e7c0af0dd8c368718e790899dfe))

### [7.3.10](https://github.com/ntucker/anansi/compare/@anansi/generator-js@7.3.9...@anansi/generator-js@7.3.10) (2022-03-30)

### 💅 Enhancement

- Update React version link ([dbd6413](https://github.com/ntucker/anansi/commit/dbd6413360fa533e203d76bd8c16cb5fcf96ee15))
- useResource -> useSuspense ([ebeb48c](https://github.com/ntucker/anansi/commit/ebeb48c506e78a85e925afdabbacced76990d613))

### [7.3.9](https://github.com/ntucker/anansi/compare/@anansi/generator-js@7.3.8...@anansi/generator-js@7.3.9) (2022-03-30)

### 💅 Enhancement

- Install React 18 final ([f43ffb3](https://github.com/ntucker/anansi/commit/f43ffb3e35c4518d13478ea3e17dc6077caa57d1))

### 📦 Package

- Update all non-major dependencies ([#1449](https://github.com/ntucker/anansi/issues/1449)) ([e24be11](https://github.com/ntucker/anansi/commit/e24be11af399370647dcfe115f75eab26176aeae))

### [7.3.8](https://github.com/ntucker/anansi/compare/@anansi/generator-js@7.3.7...@anansi/generator-js@7.3.8) (2022-03-22)

### 📦 Package

- Update all non-major dependencies ([#1444](https://github.com/ntucker/anansi/issues/1444)) ([46d8a6a](https://github.com/ntucker/anansi/commit/46d8a6a61ae80c750882730d1ebf0b74cc36dde1))

### [7.3.7](https://github.com/ntucker/anansi/compare/@anansi/generator-js@7.3.5...@anansi/generator-js@7.3.7) (2022-03-20)

### 📦 Package

- Update actions/checkout action ([#1431](https://github.com/ntucker/anansi/issues/1431)) ([aaa6b84](https://github.com/ntucker/anansi/commit/aaa6b84a0818392a1a3b1fd1e614d8d4c129e8e8))
- Update actions/setup-node action to v3 ([#1430](https://github.com/ntucker/anansi/issues/1430)) ([58479e1](https://github.com/ntucker/anansi/commit/58479e16aec97e353da9ce4e834e0b0ae67b89bf))
- Update all non-major dependencies ([#1441](https://github.com/ntucker/anansi/issues/1441)) ([b4b7be5](https://github.com/ntucker/anansi/commit/b4b7be5c3ef5c9e5ab870a045942c80b0dc6a4e8))
- Update babel monorepo ([#1442](https://github.com/ntucker/anansi/issues/1442)) ([5939396](https://github.com/ntucker/anansi/commit/59393967c70815608c23daf1e5b2a5b7e000d1b7))

### [7.3.6](https://github.com/ntucker/anansi/compare/@anansi/generator-js@7.3.5...@anansi/generator-js@7.3.6) (2022-03-09)

### 📦 Package

- Update actions/checkout action ([#1431](https://github.com/ntucker/anansi/issues/1431)) ([aaa6b84](https://github.com/ntucker/anansi/commit/aaa6b84a0818392a1a3b1fd1e614d8d4c129e8e8))
- Update actions/setup-node action to v3 ([#1430](https://github.com/ntucker/anansi/issues/1430)) ([58479e1](https://github.com/ntucker/anansi/commit/58479e16aec97e353da9ce4e834e0b0ae67b89bf))

### [7.3.5](https://github.com/ntucker/anansi/compare/@anansi/generator-js@7.3.4...@anansi/generator-js@7.3.5) (2022-02-28)

### 📦 Package

- Update all non-major dependencies ([#1426](https://github.com/ntucker/anansi/issues/1426)) ([00372c1](https://github.com/ntucker/anansi/commit/00372c104ecd4a226de3a10f46d608016342f96f))

### [7.3.4](https://github.com/ntucker/anansi/compare/@anansi/generator-js@7.3.3...@anansi/generator-js@7.3.4) (2022-02-21)

### 📦 Package

- Update `@babel/core` to v7.17.5 ([#1423](https://github.com/ntucker/anansi/issues/1423)) ([cb23726](https://github.com/ntucker/anansi/commit/cb23726f08ef9e0c630b6176eb768d2da89607ea))

### [7.3.3](https://github.com/ntucker/anansi/compare/@anansi/generator-js@7.3.2...@anansi/generator-js@7.3.3) (2022-02-16)

### 💅 Enhancement

- Explicit dependencies ([60d6fa0](https://github.com/ntucker/anansi/commit/60d6fa012b1e1d05a25e8a861971ad11175d9773))
- Include package correction for @linaria/babel-preset ([225bf4d](https://github.com/ntucker/anansi/commit/225bf4dc819a6f636c0ed3c35f711dc8180234b6))

### 📦 Package

- Update `pacote` to v13 ([#1412](https://github.com/ntucker/anansi/issues/1412)) ([c168400](https://github.com/ntucker/anansi/commit/c16840067f61a4e7f72aa52b3086fd2c4daad99e))
- Update all non-major dependencies ([#1419](https://github.com/ntucker/anansi/issues/1419)) ([dbe0dad](https://github.com/ntucker/anansi/commit/dbe0dad880f0de133a5b399d0bc680629d8488df))

### [7.3.2](https://github.com/ntucker/anansi/compare/@anansi/generator-js@7.3.1...@anansi/generator-js@7.3.2) (2022-02-14)

### 💅 Enhancement

- babel/runtime is needed ([5926396](https://github.com/ntucker/anansi/commit/5926396c5b2cf99f59e318834540de8f0c3150bc))
- Use yarn2 if corepack is enabled ([53abc42](https://github.com/ntucker/anansi/commit/53abc425e4380a0c9547dc1c4607cc82f4604113))

### [7.3.1](https://github.com/ntucker/anansi/compare/@anansi/generator-js@7.3.0...@anansi/generator-js@7.3.1) (2022-02-13)

### 💅 Enhancement

- Link to stackbliz demo in readme ([200dee7](https://github.com/ntucker/anansi/commit/200dee7018bcf5d84758f55534626b6da0b4131e))

## [7.3.0](https://github.com/ntucker/anansi/compare/@anansi/generator-js@7.2.1...@anansi/generator-js@7.3.0) (2022-02-12)

### 🚀 Features

- WEBPACK_CACHE allows full cache type control ([450349f](https://github.com/ntucker/anansi/commit/450349f652fcb5efd9057f6b2ddc573e0ffa03e8))

### 📦 Package

- bump @types/node from 17.0.16 to 17.0.17 ([#1389](https://github.com/ntucker/anansi/issues/1389)) ([96d46e1](https://github.com/ntucker/anansi/commit/96d46e1328592eee5367ab5c204a61f1fc5ab9c5))

### [7.2.1](https://github.com/ntucker/anansi/compare/@anansi/generator-js@7.2.0...@anansi/generator-js@7.2.1) (2022-02-09)

### 📦 Package

- bump @babel/runtime from 7.17.0 to 7.17.2 ([#1386](https://github.com/ntucker/anansi/issues/1386)) ([6b2fe59](https://github.com/ntucker/anansi/commit/6b2fe59ac1832c099285a896386e7ab9c5daff3f))
- bump @types/node from 17.0.15 to 17.0.16 ([#1382](https://github.com/ntucker/anansi/issues/1382)) ([209591e](https://github.com/ntucker/anansi/commit/209591e509a24f406b80daf9a69d26524778fb70))
- bump @types/yeoman-generator from 5.2.8 to 5.2.9 ([#1380](https://github.com/ntucker/anansi/issues/1380)) ([a5178a8](https://github.com/ntucker/anansi/commit/a5178a877f4039fe542f729107b7b04f68475d31))
- bump jest from 27.4.7 to 27.5.1 ([#1383](https://github.com/ntucker/anansi/issues/1383)) ([d88b2cc](https://github.com/ntucker/anansi/commit/d88b2cc4a8630196d985801ca01e29d0315b1789))

## [7.2.0](https://github.com/ntucker/anansi/compare/@anansi/generator-js@7.1.13...@anansi/generator-js@7.2.0) (2022-02-07)

### 🚀 Features

- Use SSL in devmode when mkcert is installed ([171d162](https://github.com/ntucker/anansi/commit/171d162e260b1d0fd82457db2213fb594f333a13))

### 🐛 Bug Fix

- css import when using linaria ([ef00f36](https://github.com/ntucker/anansi/commit/ef00f36c74c8e6b28e575eab60198cafe36ff7dd))

### [7.1.13](https://github.com/ntucker/anansi/compare/@anansi/generator-js@7.1.12...@anansi/generator-js@7.1.13) (2022-02-06)

### 🐛 Bug Fix

- Still allow globalStyleDir when sass is disabled ([35ef93e](https://github.com/ntucker/anansi/commit/35ef93e03bad7891a21ac6b047143686b655e965))

### [7.1.12](https://github.com/ntucker/anansi/compare/@anansi/generator-js@7.1.11...@anansi/generator-js@7.1.12) (2022-02-06)

### 📦 Package

- bump @types/node from 17.0.14 to 17.0.15 ([#1369](https://github.com/ntucker/anansi/issues/1369)) ([1de7442](https://github.com/ntucker/anansi/commit/1de74421a87b089899b3dfa5fdf4e3df7fa8f020))

### [7.1.11](https://github.com/ntucker/anansi/compare/@anansi/generator-js@7.1.10...@anansi/generator-js@7.1.11) (2022-02-03)

**Note:** Version bump only for package @anansi/generator-js

### [7.1.10](https://github.com/ntucker/anansi/compare/@anansi/generator-js@7.1.9...@anansi/generator-js@7.1.10) (2022-02-03)

**Note:** Version bump only for package @anansi/generator-js

### [7.1.9](https://github.com/ntucker/anansi/compare/@anansi/generator-js@7.1.8...@anansi/generator-js@7.1.9) (2022-02-03)

**Note:** Version bump only for package @anansi/generator-js

### [7.1.8](https://github.com/ntucker/anansi/compare/@anansi/generator-js@7.1.7...@anansi/generator-js@7.1.8) (2022-02-02)

### 📦 Package

- bump @types/node from 17.0.13 to 17.0.14 ([#1352](https://github.com/ntucker/anansi/issues/1352)) ([f6f9180](https://github.com/ntucker/anansi/commit/f6f9180d928290e5006d7347008db15188721a18))
- bump core-js from 3.20.3 to 3.21.0 ([#1356](https://github.com/ntucker/anansi/issues/1356)) ([6bee03a](https://github.com/ntucker/anansi/commit/6bee03a5327d8475d0a7d571d5a537fedbd9941c))
- bump yeoman-test from 6.2.0 to 6.3.0 ([#1354](https://github.com/ntucker/anansi/issues/1354)) ([d6feb03](https://github.com/ntucker/anansi/commit/d6feb038e952d59bc565c5898f46f1a1e71c1b0f))

### [7.1.7](https://github.com/ntucker/anansi/compare/@anansi/generator-js@7.1.6...@anansi/generator-js@7.1.7) (2022-01-28)

### 📦 Package

- bump @types/node from 17.0.10 to 17.0.12 ([#1326](https://github.com/ntucker/anansi/issues/1326)) ([61baa65](https://github.com/ntucker/anansi/commit/61baa65edc0f4e21f7d785d3e20a3cc1c585709a))
- bump @types/node from 17.0.12 to 17.0.13 ([#1329](https://github.com/ntucker/anansi/issues/1329)) ([9528642](https://github.com/ntucker/anansi/commit/95286429871010a3f276760897661ba330953be9))
- bump pacote from 12.0.2 to 12.0.3 ([#1320](https://github.com/ntucker/anansi/issues/1320)) ([3eddbec](https://github.com/ntucker/anansi/commit/3eddbec5970aac32b3bf089f977081ad1ed23e46))

### [7.1.6](https://github.com/ntucker/anansi/compare/@anansi/generator-js@7.1.5...@anansi/generator-js@7.1.6) (2022-01-21)

### 📦 Package

- bump @types/node from 17.0.8 to 17.0.10 ([#1287](https://github.com/ntucker/anansi/issues/1287)) ([23c309f](https://github.com/ntucker/anansi/commit/23c309f71ceb1a9b6c5ed186e695bb18cd0a1ecd))
- bump core-js from 3.20.2 to 3.20.3 ([#1280](https://github.com/ntucker/anansi/issues/1280)) ([31e90e5](https://github.com/ntucker/anansi/commit/31e90e5e5902a3dd1ae177219e54a9c8c97d7e7d))
- bump yeoman-generator from 5.5.2 to 5.6.0 ([#1286](https://github.com/ntucker/anansi/issues/1286)) ([2a43e86](https://github.com/ntucker/anansi/commit/2a43e86f090ba5157e6ff9afbda59a1d6b13c682))
- bump yeoman-generator from 5.6.0 to 5.6.1 ([#1296](https://github.com/ntucker/anansi/issues/1296)) ([2d560a6](https://github.com/ntucker/anansi/commit/2d560a64cae11356cee7c5b69ff1b08f07bd4af9))

### [7.1.5](https://github.com/ntucker/anansi/compare/@anansi/generator-js@7.1.4...@anansi/generator-js@7.1.5) (2022-01-12)

### 📦 Package

- bump @types/pacote from 11.1.2 to 11.1.3 ([#1253](https://github.com/ntucker/anansi/issues/1253)) ([afeaa73](https://github.com/ntucker/anansi/commit/afeaa735707f40dcad62a28ee27fbf6004dc4b25))
- bump jest from 27.4.6 to 27.4.7 ([#1243](https://github.com/ntucker/anansi/issues/1243)) ([aad0c23](https://github.com/ntucker/anansi/commit/aad0c23d7ce5675262acad162a4d38e9be51e05a))

### [7.1.4](https://github.com/ntucker/anansi/compare/@anansi/generator-js@7.1.3...@anansi/generator-js@7.1.4) (2022-01-06)

### 🐛 Bug Fix

- Fix react rc version as their relases don't follow semver ([de8516c](https://github.com/ntucker/anansi/commit/de8516c222556e578786c6ae77778ce3019d9230))

### 📦 Package

- bump @babel/runtime from 7.16.5 to 7.16.7 ([#1220](https://github.com/ntucker/anansi/issues/1220)) ([d787e69](https://github.com/ntucker/anansi/commit/d787e6991287f2563272b8401c5434975595f67c))
- bump @types/node from 17.0.0 to 17.0.2 ([#1170](https://github.com/ntucker/anansi/issues/1170)) ([2acf9ea](https://github.com/ntucker/anansi/commit/2acf9ea5dfb3d99ec9009c50012027d51e45f014))
- bump @types/node from 17.0.2 to 17.0.3 ([#1185](https://github.com/ntucker/anansi/issues/1185)) ([f6911b1](https://github.com/ntucker/anansi/commit/f6911b1635c6693a9f536805a667c7a538ce06cd))
- bump @types/node from 17.0.3 to 17.0.4 ([#1190](https://github.com/ntucker/anansi/issues/1190)) ([0cd7af7](https://github.com/ntucker/anansi/commit/0cd7af72372dc6e7ca9734af2cd82eec7f788e09))
- bump @types/node from 17.0.4 to 17.0.5 ([#1202](https://github.com/ntucker/anansi/issues/1202)) ([6f0975e](https://github.com/ntucker/anansi/commit/6f0975e9e2fb815265f6db79c46fee418ea64151))
- bump @types/node from 17.0.5 to 17.0.7 ([#1230](https://github.com/ntucker/anansi/issues/1230)) ([87467c7](https://github.com/ntucker/anansi/commit/87467c734dbdc62b01167c797457cf8825072129))
- bump @types/node from 17.0.7 to 17.0.8 ([#1235](https://github.com/ntucker/anansi/issues/1235)) ([e1cca0f](https://github.com/ntucker/anansi/commit/e1cca0f08fdc7a7eb56d2079bd3f1908a60f0151))
- bump @types/pacote from 11.1.1 to 11.1.2 ([#1188](https://github.com/ntucker/anansi/issues/1188)) ([281e08d](https://github.com/ntucker/anansi/commit/281e08d585ca1ef7288d422327ae03f104ed97f9))
- bump @types/yeoman-generator from 5.2.7 to 5.2.8 ([#1189](https://github.com/ntucker/anansi/issues/1189)) ([933fec8](https://github.com/ntucker/anansi/commit/933fec8840c99c892f977e22712e7c5cff328d5d))
- bump core-js from 3.19.1 to 3.20.0 ([#1176](https://github.com/ntucker/anansi/issues/1176)) ([accbfa7](https://github.com/ntucker/anansi/commit/accbfa7c140f9a2a95112a5841cf1a55cdb14246))
- bump core-js from 3.20.0 to 3.20.1 ([#1191](https://github.com/ntucker/anansi/issues/1191)) ([0714c8f](https://github.com/ntucker/anansi/commit/0714c8f0d721b533746b7998cce332ce71404cdf))
- bump core-js from 3.20.1 to 3.20.2 ([#1231](https://github.com/ntucker/anansi/issues/1231)) ([09fa118](https://github.com/ntucker/anansi/commit/09fa1181ea886715052957c88b44044a9afe72dd))
- bump jest from 27.3.1 to 27.4.5 ([#1167](https://github.com/ntucker/anansi/issues/1167)) ([5e8d4f6](https://github.com/ntucker/anansi/commit/5e8d4f6f4d9cfb9b5a0404f6fa5adb8232588ede))
- bump jest from 27.4.5 to 27.4.6 ([#1236](https://github.com/ntucker/anansi/issues/1236)) ([d1d0dcb](https://github.com/ntucker/anansi/commit/d1d0dcbe20a47938c7730599041c5ac12496211a))
- bump react-dev-utils from 11.0.4 to 12.0.0 ([#1162](https://github.com/ntucker/anansi/issues/1162)) ([3179b63](https://github.com/ntucker/anansi/commit/3179b6348c28eb8d28671075579078bb9c4952e1))
- bump yeoman-generator from 5.4.2 to 5.5.2 ([#1238](https://github.com/ntucker/anansi/issues/1238)) ([c431cc1](https://github.com/ntucker/anansi/commit/c431cc1dd3f17cd5bd4c37e4f6567c3a76689fdb))
- linaria to 3-beta.17 ([#1159](https://github.com/ntucker/anansi/issues/1159)) ([c808566](https://github.com/ntucker/anansi/commit/c808566061dd004cf74c1fcda028a6d06e143538))

### [7.1.3](https://github.com/ntucker/anansi/compare/@anansi/generator-js@7.1.2...@anansi/generator-js@7.1.3) (2021-12-19)

### 💅 Enhancement

- Make React 18 the default ([0d0e0c2](https://github.com/ntucker/anansi/commit/0d0e0c21aed7cea7e165d14911806dd9af9bbb3c))

### [7.1.2](https://github.com/ntucker/anansi/compare/@anansi/generator-js@7.1.1...@anansi/generator-js@7.1.2) (2021-12-19)

### 🐛 Bug Fix

- Absolute paths when using sass ([c3132f7](https://github.com/ntucker/anansi/commit/c3132f758ba5557145d262db9d23ee21f6bed1dd))
- Fix linaria version to last working until next release ([51458c5](https://github.com/ntucker/anansi/commit/51458c52c2c1c231393b490e2d5e1bb3a6fa7c34))

### [7.1.1](https://github.com/ntucker/anansi/compare/@anansi/generator-js@7.1.0...@anansi/generator-js@7.1.1) (2021-12-19)

### 💅 Enhancement

- Use react 18 rc ([ce64e98](https://github.com/ntucker/anansi/commit/ce64e9837fb9bca0b2b7a0bbe1a32dafa775b1a9))

### 📦 Package

- babel patch ([1752bc2](https://github.com/ntucker/anansi/commit/1752bc28776ffd22a5649e444301bbe53042adbc))
- bump @types/node from 16.11.10 to 17.0.0 ([#1157](https://github.com/ntucker/anansi/issues/1157)) ([373b454](https://github.com/ntucker/anansi/commit/373b45431f214bd4c9e885659584427e7e80e3ad))
- bump @types/node from 16.11.9 to 16.11.10 ([#1121](https://github.com/ntucker/anansi/issues/1121)) ([6fa0415](https://github.com/ntucker/anansi/commit/6fa0415c7ce478ecc897df01331f0e6550194c2d))

## [7.1.0](https://github.com/ntucker/anansi/compare/@anansi/generator-js@7.0.12...@anansi/generator-js@7.1.0) (2021-11-21)

### 🚀 Features

- New projects should use backCompat=false ([a6470c8](https://github.com/ntucker/anansi/commit/a6470c84b6c84e2255a2f14ff9d471527a23cd4d))

### 📦 Package

- bump @babel/runtime from 7.15.4 to 7.16.0 ([#1044](https://github.com/ntucker/anansi/issues/1044)) ([7e4e3cd](https://github.com/ntucker/anansi/commit/7e4e3cdcc8896c5c6cf86fe83017d386b3d3d41a))
- bump @babel/runtime from 7.16.0 to 7.16.3 ([#1079](https://github.com/ntucker/anansi/issues/1079)) ([7508841](https://github.com/ntucker/anansi/commit/7508841fadc1df1adf15a0ca055cfe20fc19c9eb))
- bump @types/node from 16.11.1 to 16.11.2 ([#1022](https://github.com/ntucker/anansi/issues/1022)) ([bfb90d3](https://github.com/ntucker/anansi/commit/bfb90d3ee4cea4c71365e34cbd3d081690b1f443))
- bump @types/node from 16.11.2 to 16.11.6 ([#1029](https://github.com/ntucker/anansi/issues/1029)) ([ac9b996](https://github.com/ntucker/anansi/commit/ac9b9969c4aab63214f3586b7054d1c6a16b0980))
- bump @types/node from 16.11.6 to 16.11.7 ([#1078](https://github.com/ntucker/anansi/issues/1078)) ([d86f96e](https://github.com/ntucker/anansi/commit/d86f96e492c1920e96908f2fb74600a1f5df868f))
- bump @types/node from 16.11.7 to 16.11.9 ([#1111](https://github.com/ntucker/anansi/issues/1111)) ([4917baf](https://github.com/ntucker/anansi/commit/4917bafe33868d49b7323f66773e07cae33c9be5))
- bump core-js from 3.18.3 to 3.19.0 ([#1030](https://github.com/ntucker/anansi/issues/1030)) ([657795c](https://github.com/ntucker/anansi/commit/657795c1c60bb660940c89b55083b206d903409e))
- bump core-js from 3.19.0 to 3.19.1 ([#1066](https://github.com/ntucker/anansi/issues/1066)) ([f82521f](https://github.com/ntucker/anansi/commit/f82521f16a8e24a69d5885b281d793a6555a190d))
- bump husky from 7.0.2 to 7.0.4 ([#1012](https://github.com/ntucker/anansi/issues/1012)) ([bd875dd](https://github.com/ntucker/anansi/commit/bd875dde720b9658d7dd8502d5efe5d8430a1dc2))
- bump jest from 27.3.0 to 27.3.1 ([#1008](https://github.com/ntucker/anansi/issues/1008)) ([cc62538](https://github.com/ntucker/anansi/commit/cc62538e625a74be57c46781bd63b21ffc2086c2))
- React to beta ([153c419](https://github.com/ntucker/anansi/commit/153c419de3d4392f22fb42a386c9e81ba52ccf7b))

### [7.0.12](https://github.com/ntucker/anansi/compare/@anansi/generator-js@7.0.11...@anansi/generator-js@7.0.12) (2021-10-19)

### 📦 Package

- bump @types/node from 16.11.0 to 16.11.1 ([#1001](https://github.com/ntucker/anansi/issues/1001)) ([4133d1f](https://github.com/ntucker/anansi/commit/4133d1f1d3adfb47965b81014222251711ee47f2))
- bump jest from 27.2.5 to 27.3.0 ([#1004](https://github.com/ntucker/anansi/issues/1004)) ([c9fd30d](https://github.com/ntucker/anansi/commit/c9fd30dc506c7726c9b5be5b9eb669958970d443))

### [7.0.11](https://github.com/ntucker/anansi/compare/@anansi/generator-js@7.0.10...@anansi/generator-js@7.0.11) (2021-10-18)

### 📦 Package

- bump @types/node from 16.10.9 to 16.11.0 ([#994](https://github.com/ntucker/anansi/issues/994)) ([39a317b](https://github.com/ntucker/anansi/commit/39a317b8b5d60a39a8e8a0e4082a8b80c9f91add))

### [7.0.10](https://github.com/ntucker/anansi/compare/@anansi/generator-js@7.0.9...@anansi/generator-js@7.0.10) (2021-10-14)

### 💅 Enhancement

- Install @rest-hooks/img when choosing react 18 ([313ef8c](https://github.com/ntucker/anansi/commit/313ef8cdb48656a6c992d74b39390318645a90b6))
- Set env variables for stackblitz ([3158e64](https://github.com/ntucker/anansi/commit/3158e6419a3035f22a5628b05bd78dab7c5dda07))
- Use new fixture interface ([74b7a55](https://github.com/ntucker/anansi/commit/74b7a55871d0b2fbd998de598321befc3e997417))

### 📦 Package

- bump @types/node from 16.10.1 to 16.10.2 ([#919](https://github.com/ntucker/anansi/issues/919)) ([357d062](https://github.com/ntucker/anansi/commit/357d0628d53350fd83be67361015aeefa36db166))
- bump @types/node from 16.10.2 to 16.10.3 ([#943](https://github.com/ntucker/anansi/issues/943)) ([35b2971](https://github.com/ntucker/anansi/commit/35b2971d7b01cbcac49e45051f9932d6f51e8244))
- bump @types/node from 16.10.3 to 16.10.7 ([#987](https://github.com/ntucker/anansi/issues/987)) ([4c73327](https://github.com/ntucker/anansi/commit/4c73327f92a69293b78f25234481f594ea6d034e))
- bump @types/node from 16.10.7 to 16.10.9 ([#988](https://github.com/ntucker/anansi/issues/988)) ([ef4b5cd](https://github.com/ntucker/anansi/commit/ef4b5cd1d4e60f2ae6bb545c3e06a801bf6421c1))
- bump @types/node from 16.9.2 to 16.9.6 ([#892](https://github.com/ntucker/anansi/issues/892)) ([d4fa0fc](https://github.com/ntucker/anansi/commit/d4fa0fccfcc9ac5098e9efd954e1976cd00c9ed4))
- bump @types/node from 16.9.6 to 16.10.1 ([#906](https://github.com/ntucker/anansi/issues/906)) ([35ffcd9](https://github.com/ntucker/anansi/commit/35ffcd96031f19a11a904c74f5af39beca256430))
- bump core-js from 3.17.3 to 3.18.0 ([#883](https://github.com/ntucker/anansi/issues/883)) ([8c1f252](https://github.com/ntucker/anansi/commit/8c1f2524d03b37125207e19f737998ed7ed2fa63))
- bump core-js from 3.18.0 to 3.18.1 ([#911](https://github.com/ntucker/anansi/issues/911)) ([7d63887](https://github.com/ntucker/anansi/commit/7d638872481ac01fc3f8c754e98da3fead97d0ea))
- bump core-js from 3.18.1 to 3.18.2 ([#941](https://github.com/ntucker/anansi/issues/941)) ([b52355a](https://github.com/ntucker/anansi/commit/b52355a0f839763cc96621e45d02cbc1225f1728))
- bump core-js from 3.18.2 to 3.18.3 ([#969](https://github.com/ntucker/anansi/issues/969)) ([fc79210](https://github.com/ntucker/anansi/commit/fc79210d1ee7448344dfb231448e533d967ba766))
- bump jest from 27.2.0 to 27.2.1 ([#889](https://github.com/ntucker/anansi/issues/889)) ([95d5496](https://github.com/ntucker/anansi/commit/95d5496e24875fb69f19b0539ce8746ccb4da5c4))
- bump jest from 27.2.1 to 27.2.2 ([#900](https://github.com/ntucker/anansi/issues/900)) ([3b572b3](https://github.com/ntucker/anansi/commit/3b572b316194e18458a12e33dc7ae42e1c5caf57))
- bump jest from 27.2.2 to 27.2.3 ([#910](https://github.com/ntucker/anansi/issues/910)) ([b9ff72e](https://github.com/ntucker/anansi/commit/b9ff72e2f8a9075f14099f44f8d88fc2d4f87531))
- bump jest from 27.2.3 to 27.2.4 ([#918](https://github.com/ntucker/anansi/issues/918)) ([6d030d1](https://github.com/ntucker/anansi/commit/6d030d1229ba252f0ce2715c1b756cf0fb8a5520))
- bump jest from 27.2.4 to 27.2.5 ([#962](https://github.com/ntucker/anansi/issues/962)) ([4decbf5](https://github.com/ntucker/anansi/commit/4decbf59cab6d231a7a8a872dfbb6ff16ff79c73))
- bump pacote from 11.3.5 to 12.0.0 ([#944](https://github.com/ntucker/anansi/issues/944)) ([0f305f4](https://github.com/ntucker/anansi/commit/0f305f42e9ba9c9de0ba29225b7bb3d3ed022eb7))
- bump pacote from 12.0.0 to 12.0.2 ([#975](https://github.com/ntucker/anansi/issues/975)) ([93698c7](https://github.com/ntucker/anansi/commit/93698c78ad520eba73b7fef372f19ac992e38d12))

### [7.0.9](https://github.com/ntucker/anansi/compare/@anansi/generator-js@7.0.8...@anansi/generator-js@7.0.9) (2021-09-17)

### 📦 Package

- bump @types/node from 16.9.1 to 16.9.2 ([#879](https://github.com/ntucker/anansi/issues/879)) ([5a8d140](https://github.com/ntucker/anansi/commit/5a8d1405233ce2f8564f2266658b5185db40cd41))

### [7.0.8](https://github.com/ntucker/anansi/compare/@anansi/generator-js@7.0.7...@anansi/generator-js@7.0.8) (2021-09-15)

### 📦 Package

- bump @types/yeoman-generator from 5.2.5 to 5.2.7 ([#864](https://github.com/ntucker/anansi/issues/864)) ([0965fc3](https://github.com/ntucker/anansi/commit/0965fc36698105fa4e7886a4f7625f0fe6f7efd1))
- bump jest from 27.1.1 to 27.2.0 ([#860](https://github.com/ntucker/anansi/issues/860)) ([abba8b2](https://github.com/ntucker/anansi/commit/abba8b2437f8124e0e96adf049599bb1ece2e99b))

### [7.0.7](https://github.com/ntucker/anansi/compare/@anansi/generator-js@7.0.6...@anansi/generator-js@7.0.7) (2021-09-11)

### 📦 Package

- bump @babel/runtime from 7.15.3 to 7.15.4 ([#827](https://github.com/ntucker/anansi/issues/827)) ([2ab26b4](https://github.com/ntucker/anansi/commit/2ab26b40eef66b8c9a0c673ff4c0f9703a96a793))
- bump @types/node from 16.7.10 to 16.7.13 ([#837](https://github.com/ntucker/anansi/issues/837)) ([7f004a9](https://github.com/ntucker/anansi/commit/7f004a92db9ff2c0c65252812c33fb1f4df6d51e))
- bump @types/node from 16.7.13 to 16.9.0 ([#843](https://github.com/ntucker/anansi/issues/843)) ([c63ab82](https://github.com/ntucker/anansi/commit/c63ab82c850ce4e56e6d0d1f55882241b534bb19))
- bump @types/node from 16.9.0 to 16.9.1 ([#848](https://github.com/ntucker/anansi/issues/848)) ([52dbe51](https://github.com/ntucker/anansi/commit/52dbe51989f3792ef2e963c1a39066f370522cee))
- bump @types/yeoman-generator from 5.2.2 to 5.2.4 ([#823](https://github.com/ntucker/anansi/issues/823)) ([02c9aa8](https://github.com/ntucker/anansi/commit/02c9aa8ded4d1b6b033a34741333c66fa5088ad8))
- bump @types/yeoman-generator from 5.2.4 to 5.2.5 ([#832](https://github.com/ntucker/anansi/issues/832)) ([a67b2d8](https://github.com/ntucker/anansi/commit/a67b2d824b3b2faded9a277486232ae457eeca10))
- bump core-js from 3.17.2 to 3.17.3 ([#850](https://github.com/ntucker/anansi/issues/850)) ([e629c60](https://github.com/ntucker/anansi/commit/e629c6065600283574f16eb26bcdb25aea140dff))
- bump jest from 27.1.0 to 27.1.1 ([#852](https://github.com/ntucker/anansi/issues/852)) ([79d0957](https://github.com/ntucker/anansi/commit/79d0957cd884556392936d5de532473425cc790a))

### [7.0.6](https://github.com/ntucker/anansi/compare/@anansi/generator-js@7.0.5...@anansi/generator-js@7.0.6) (2021-09-03)

### 📦 Package

- bump core-js from 3.17.1 to 3.17.2 ([#815](https://github.com/ntucker/anansi/issues/815)) ([3d2caa4](https://github.com/ntucker/anansi/commit/3d2caa407bdd707ff932f02312cf858ca623a78d))

### [7.0.5](https://github.com/ntucker/anansi/compare/@anansi/generator-js@7.0.4...@anansi/generator-js@7.0.5) (2021-09-02)

### 📦 Package

- bump core-js from 3.16.4 to 3.17.1 ([#808](https://github.com/ntucker/anansi/issues/808)) ([bad6b91](https://github.com/ntucker/anansi/commit/bad6b9105f043d30b93e25526613a471a981d70e))

### [7.0.4](https://github.com/ntucker/anansi/compare/@anansi/generator-js@7.0.3...@anansi/generator-js@7.0.4) (2021-09-01)

### 📦 Package

- bump @types/node from 16.7.2 to 16.7.8 ([#796](https://github.com/ntucker/anansi/issues/796)) ([c1a5f1f](https://github.com/ntucker/anansi/commit/c1a5f1fcd68d3466216c95e03f69e509fb3edd9e))
- bump @types/node from 16.7.8 to 16.7.10 ([#801](https://github.com/ntucker/anansi/issues/801)) ([0010f1a](https://github.com/ntucker/anansi/commit/0010f1a4ddc1ff5d006d60d5b5d7016c6cf9bd88))
- bump core-js from 3.16.3 to 3.16.4 ([#797](https://github.com/ntucker/anansi/issues/797)) ([7b93bfb](https://github.com/ntucker/anansi/commit/7b93bfb1eb589116f1733189023adf396f1dd433))

### [7.0.3](https://github.com/ntucker/anansi/compare/@anansi/generator-js@7.0.2...@anansi/generator-js@7.0.3) (2021-08-31)

### 📦 Package

- bump @types/node from 16.7.1 to 16.7.2 ([#778](https://github.com/ntucker/anansi/issues/778)) ([b12f652](https://github.com/ntucker/anansi/commit/b12f652023f0d019fa6a2dd1f9a774dcc8c4faa3))
- bump core-js from 3.16.2 to 3.16.3 ([#776](https://github.com/ntucker/anansi/issues/776)) ([0acf43a](https://github.com/ntucker/anansi/commit/0acf43a582fafd22024b04687433c257729101f5))
- bump husky from 7.0.1 to 7.0.2 ([#774](https://github.com/ntucker/anansi/issues/774)) ([4f5e728](https://github.com/ntucker/anansi/commit/4f5e728e00811a6f1a310fea44d33a3684526415))
- bump jest from 27.0.6 to 27.1.0 ([#792](https://github.com/ntucker/anansi/issues/792)) ([7c92bb3](https://github.com/ntucker/anansi/commit/7c92bb3249a8d7f8e6e60f6257ba28a1f0e07f89))

### [7.0.2](https://github.com/ntucker/anansi/compare/@anansi/generator-js@7.0.1...@anansi/generator-js@7.0.2) (2021-08-24)

### 📦 Package

- bump yeoman-generator from 5.4.1 to 5.4.2 ([#767](https://github.com/ntucker/anansi/issues/767)) ([7631386](https://github.com/ntucker/anansi/commit/7631386d00fbb3eebbb62e30faec73c520885092))

### [7.0.1](https://github.com/ntucker/anansi/compare/@anansi/generator-js@7.0.0...@anansi/generator-js@7.0.1) (2021-08-21)

### 🐛 Bug Fix

- css-loader to right resolution for current webpack config ([8b1acd1](https://github.com/ntucker/anansi/commit/8b1acd1424dadcdb4569b0d7e1aa364d708ac16f))
- Updated vscode task for webpack-dev-server@4 ([f150270](https://github.com/ntucker/anansi/commit/f1502701ef05189477eab3d76e65fb28db8541f1))

## [7.0.0](https://github.com/ntucker/anansi/compare/@anansi/generator-js@6.2.15...@anansi/generator-js@7.0.0) (2021-08-21)

### ⚠ 💥 BREAKING CHANGES

- Requires webpack-dev-server >=4

Bumps [webpack-dev-server](https://github.com/webpack/webpack-dev-server) from 3.11.2 to 4.0.0.

- [Release notes](https://github.com/webpack/webpack-dev-server/releases)
- [Changelog](https://github.com/webpack/webpack-dev-server/blob/master/CHANGELOG.md)
- [Commits](https://github.com/webpack/webpack-dev-server/compare/v3.11.2...v4.0.0)

### 📦 Package

- bump @types/ejs from 3.0.7 to 3.1.0 ([#748](https://github.com/ntucker/anansi/issues/748)) ([abe366b](https://github.com/ntucker/anansi/commit/abe366b955aec20d318891ee4654a86da9473b7a))
- bump @types/node from 16.6.1 to 16.6.2 ([#752](https://github.com/ntucker/anansi/issues/752)) ([e4b8af1](https://github.com/ntucker/anansi/commit/e4b8af1b2439bc71172d461db61de2877c28fb3c))
- bump @types/node from 16.6.2 to 16.7.1 ([#758](https://github.com/ntucker/anansi/issues/758)) ([e866592](https://github.com/ntucker/anansi/commit/e8665929f852435996aeaffe05dc338da2611dca))
- bump core-js from 3.16.1 to 3.16.2 ([#749](https://github.com/ntucker/anansi/issues/749)) ([572e776](https://github.com/ntucker/anansi/commit/572e77642408f2aaf761f89117dc4a162360c5ae))
- bump webpack-dev-server from 3.11.2 to 4.0.0 ([#754](https://github.com/ntucker/anansi/issues/754)) ([7f68b5d](https://github.com/ntucker/anansi/commit/7f68b5dc8466b04c5c3f13a1f32dd2660e09546c))

### [6.2.15](https://github.com/ntucker/anansi/compare/@anansi/generator-js@6.2.14...@anansi/generator-js@6.2.15) (2021-08-16)

### 📦 Package

- bump @babel/runtime from 7.14.8 to 7.15.3 ([#729](https://github.com/ntucker/anansi/issues/729)) ([2ef12ee](https://github.com/ntucker/anansi/commit/2ef12eeef998bf4ff68b07f9c25035c26ac9acf7))
- bump @types/node from 16.4.12 to 16.4.13 ([#710](https://github.com/ntucker/anansi/issues/710)) ([9b90d0a](https://github.com/ntucker/anansi/commit/9b90d0af2b541944dd2ae06702ac24ca9bab79b7))
- bump @types/node from 16.4.13 to 16.6.0 ([#739](https://github.com/ntucker/anansi/issues/739)) ([9fd0bf8](https://github.com/ntucker/anansi/commit/9fd0bf88a9d4d35ab27e4495b1d1aedf4d6836b5))
- bump @types/node from 16.6.0 to 16.6.1 ([#741](https://github.com/ntucker/anansi/issues/741)) ([9c13fcc](https://github.com/ntucker/anansi/commit/9c13fccf68a56bd03dcf4b17eb0a4d8a9c5c3175))
- bump core-js from 3.16.0 to 3.16.1 ([#714](https://github.com/ntucker/anansi/issues/714)) ([74b5df0](https://github.com/ntucker/anansi/commit/74b5df0947ba4756972c62db86d6b2ce2dbaf8ec))
- bump yeoman-generator from 5.4.0 to 5.4.1 ([#732](https://github.com/ntucker/anansi/issues/732)) ([978a6ee](https://github.com/ntucker/anansi/commit/978a6ee74789c4519805642dc715d42141ead87a))

### [6.2.14](https://github.com/ntucker/anansi/compare/@anansi/generator-js@6.2.13...@anansi/generator-js@6.2.14) (2021-08-05)

### 📦 Package

- bump @types/node from 16.4.10 to 16.4.12 ([#708](https://github.com/ntucker/anansi/issues/708)) ([7f35771](https://github.com/ntucker/anansi/commit/7f357714f8539fdc24b3578028eabb3e92e0cc66))
- bump @types/node from 16.4.6 to 16.4.7 ([#679](https://github.com/ntucker/anansi/issues/679)) ([c38d917](https://github.com/ntucker/anansi/commit/c38d917bfa9c2f482541d64a9e9660e5e343d128))
- bump @types/node from 16.4.8 to 16.4.10 ([#692](https://github.com/ntucker/anansi/issues/692)) ([2aea49d](https://github.com/ntucker/anansi/commit/2aea49d7f2a2884e46f31600ab83a0fa8f150369))
- bump core-js from 3.15.2 to 3.16.0 ([#683](https://github.com/ntucker/anansi/issues/683)) ([974f93f](https://github.com/ntucker/anansi/commit/974f93f0169ad194d244da3b0e34fb510d676595))
- bump gulp-prettier from 3.0.0 to 4.0.0 ([#695](https://github.com/ntucker/anansi/issues/695)) ([7f23668](https://github.com/ntucker/anansi/commit/7f23668d505112e9bbe2c251e7e220756dd1e830))
- core-js-compat, @types/yeoman-generator, chalk, @types/node ([#688](https://github.com/ntucker/anansi/issues/688)) ([271210d](https://github.com/ntucker/anansi/commit/271210d228755bb312ff630b83dbe183b6596c65))
- rollup, @types/node, domain-browser ([#676](https://github.com/ntucker/anansi/issues/676)) ([46325f2](https://github.com/ntucker/anansi/commit/46325f2b91405378da0b2f259456b37e80b51436))

### [6.2.13](https://github.com/ntucker/anansi/compare/@anansi/generator-js@6.2.12...@anansi/generator-js@6.2.13) (2021-07-28)

### 📦 Package

- @types/node, domain-browser, mem-fs-editor ([#672](https://github.com/ntucker/anansi/issues/672)) ([fcf453a](https://github.com/ntucker/anansi/commit/fcf453af038180e5f899dda9f79a0ce217b1823a))
- bump @types/node from 16.3.3 to 16.4.0 ([#638](https://github.com/ntucker/anansi/issues/638)) ([2ba7f9e](https://github.com/ntucker/anansi/commit/2ba7f9e337835831b06031ed43181bea2574024a))
- bump @types/node from 16.4.0 to 16.4.1 ([#648](https://github.com/ntucker/anansi/issues/648)) ([7a6e44a](https://github.com/ntucker/anansi/commit/7a6e44afed763570de380aaa8284e92571fd6b76))
- bump @types/node from 16.4.1 to 16.4.3 ([#663](https://github.com/ntucker/anansi/issues/663)) ([ee861ec](https://github.com/ntucker/anansi/commit/ee861ec34d5d88fb56c3b2df07eb3d4961302634))

### [6.2.12](https://github.com/ntucker/anansi/compare/@anansi/generator-js@6.2.11...@anansi/generator-js@6.2.12) (2021-07-20)

### 📦 Package

- babel patch upgrades ([#637](https://github.com/ntucker/anansi/issues/637)) ([49a9c1a](https://github.com/ntucker/anansi/commit/49a9c1abf724c3d0733f15f15d39fbad8d97be0a))
- bump @types/node from 16.3.2 to 16.3.3 ([#629](https://github.com/ntucker/anansi/issues/629)) ([e097172](https://github.com/ntucker/anansi/commit/e097172ebaabe39476cbea85ed0705f4d985ed3d))

### [6.2.11](https://github.com/ntucker/anansi/compare/@anansi/generator-js@6.2.10...@anansi/generator-js@6.2.11) (2021-07-14)

### 📦 Package

- bump @types/node from 16.3.1 to 16.3.2 ([#611](https://github.com/ntucker/anansi/issues/611)) ([729ff46](https://github.com/ntucker/anansi/commit/729ff4642cacdb26e6f8162a5a70207ab5a5a00d))

### [6.2.10](https://github.com/ntucker/anansi/compare/@anansi/generator-js@6.2.9...@anansi/generator-js@6.2.10) (2021-07-12)

**Note:** Version bump only for package @anansi/generator-js

### [6.2.9](https://github.com/ntucker/anansi/compare/@anansi/generator-js@6.2.8...@anansi/generator-js@6.2.9) (2021-07-11)

### 📦 Package

- bump @types/ejs from 3.0.6 to 3.0.7 ([#574](https://github.com/ntucker/anansi/issues/574)) ([1c0287a](https://github.com/ntucker/anansi/commit/1c0287a14b7777881674f7dc80c9d920d851e3b8))
- bump @types/gulp-filter from 3.0.33 to 3.0.34 ([#592](https://github.com/ntucker/anansi/issues/592)) ([c3e453d](https://github.com/ntucker/anansi/commit/c3e453d754c68bea99fb14a7f52780643b6bf857))
- bump @types/mem-fs-editor from 7.0.0 to 7.0.1 ([#595](https://github.com/ntucker/anansi/issues/595)) ([7a3a82a](https://github.com/ntucker/anansi/commit/7a3a82aa81c62e0aef14a05083c4e511a4790a2f))
- bump @types/node from 15.12.5 to 15.14.0 ([#557](https://github.com/ntucker/anansi/issues/557)) ([57a603b](https://github.com/ntucker/anansi/commit/57a603bef3445d108453cd63a5b6bd7b960d6ee5))
- bump @types/node from 15.14.0 to 16.0.1 ([#581](https://github.com/ntucker/anansi/issues/581)) ([b0ab2a8](https://github.com/ntucker/anansi/commit/b0ab2a8853f51f5fee9a8b80e94b82f77fa1b71e))
- bump @types/node from 16.0.1 to 16.3.0 ([#597](https://github.com/ntucker/anansi/issues/597)) ([d69a2e4](https://github.com/ntucker/anansi/commit/d69a2e4b5272036dffb98e4537fd486864cb0b35))
- bump @types/node from 16.3.0 to 16.3.1 ([#602](https://github.com/ntucker/anansi/issues/602)) ([8c20810](https://github.com/ntucker/anansi/commit/8c208101994491c731634d4a24e02db75dea3c5c))
- bump @types/pacote from 11.1.0 to 11.1.1 ([#578](https://github.com/ntucker/anansi/issues/578)) ([5c16748](https://github.com/ntucker/anansi/commit/5c167487b5572cf7e2d5b97c52bbe0d0fc634bb0))
- bump @types/yeoman-generator from 5.2.0 to 5.2.1 ([#564](https://github.com/ntucker/anansi/issues/564)) ([29657a9](https://github.com/ntucker/anansi/commit/29657a9f4f7ebf13eb6d8e15ba03f945922d79dc))
- bump husky from 6.0.0 to 7.0.0 ([#558](https://github.com/ntucker/anansi/issues/558)) ([f7a1056](https://github.com/ntucker/anansi/commit/f7a10566aa759145099f9c098fb88464d1dc7711))
- bump husky from 7.0.0 to 7.0.1 ([#575](https://github.com/ntucker/anansi/issues/575)) ([90b05d0](https://github.com/ntucker/anansi/commit/90b05d0c5c64d32c5d6b8e4b88672c68fc78c9b5))
- bump pacote from 11.3.4 to 11.3.5 ([#561](https://github.com/ntucker/anansi/issues/561)) ([c8ab368](https://github.com/ntucker/anansi/commit/c8ab368b11b1a908f41d8b798f0874084ba9b1f3))
- bump yeoman-generator from 5.3.0 to 5.4.0 ([#568](https://github.com/ntucker/anansi/issues/568)) ([e886df3](https://github.com/ntucker/anansi/commit/e886df3384c21bc09e8b4029993dbf515c74b251))

### [6.2.8](https://github.com/ntucker/anansi/compare/@anansi/generator-js@6.2.7...@anansi/generator-js@6.2.8) (2021-07-01)

### 📦 Package

- bump core-js from 3.15.1 to 3.15.2 ([#533](https://github.com/ntucker/anansi/issues/533)) ([4a6b4c8](https://github.com/ntucker/anansi/commit/4a6b4c8d9f69e05f10a2fc8f3433290a20b56b82))
- bump jest from 27.0.5 to 27.0.6 ([#537](https://github.com/ntucker/anansi/issues/537)) ([8570bff](https://github.com/ntucker/anansi/commit/8570bff67e521d243b169e94858dfed559e0825f))
- bump yeoman-test from 6.1.0 to 6.2.0 ([#548](https://github.com/ntucker/anansi/issues/548)) ([40ae1f2](https://github.com/ntucker/anansi/commit/40ae1f202dfa9248d224f8ce2861778e451a5d08))

### [6.2.7](https://github.com/ntucker/anansi/compare/@anansi/generator-js@6.2.6...@anansi/generator-js@6.2.7) (2021-06-29)

### 📦 Package

- bump @types/node from 15.12.4 to 15.12.5 ([#530](https://github.com/ntucker/anansi/issues/530)) ([aea039f](https://github.com/ntucker/anansi/commit/aea039f7705771819f5bdf63796509e62fe9e9f1))

### [6.2.6](https://github.com/ntucker/anansi/compare/@anansi/generator-js@6.2.5...@anansi/generator-js@6.2.6) (2021-06-25)

### 🐛 Bug Fix

- Feature detection ([16813da](https://github.com/ntucker/anansi/commit/16813da714bc970cb864567061339b61d3c015d9))

### [6.2.5](https://github.com/ntucker/anansi/compare/@anansi/generator-js@6.2.4...@anansi/generator-js@6.2.5) (2021-06-25)

### 📦 Package

- bump @types/yeoman-generator from 5.0.0 to 5.2.0 ([#510](https://github.com/ntucker/anansi/issues/510)) ([299c268](https://github.com/ntucker/anansi/commit/299c26897c9d735422288fb3044bab81d44121b5))
- Storybook 6.3 ([#516](https://github.com/ntucker/anansi/issues/516)) ([162cefa](https://github.com/ntucker/anansi/commit/162cefa4b098784a1f68709576efa3f34a056d1b))

### [6.2.4](https://github.com/ntucker/anansi/compare/@anansi/generator-js@6.2.3...@anansi/generator-js@6.2.4) (2021-06-23)

### 📦 Package

- bump core-js from 3.14.0 to 3.15.0 ([#500](https://github.com/ntucker/anansi/issues/500)) ([d64f458](https://github.com/ntucker/anansi/commit/d64f458c446f4334a8c00e68c7eab3ac051e907c))
- bump core-js from 3.15.0 to 3.15.1 ([#508](https://github.com/ntucker/anansi/issues/508)) ([cd22706](https://github.com/ntucker/anansi/commit/cd227065ca4f9b0b5228e575b5fea97a6971a28a))
- bump jest from 27.0.4 to 27.0.5 ([#504](https://github.com/ntucker/anansi/issues/504)) ([e25a855](https://github.com/ntucker/anansi/commit/e25a855e1c124e51b90b0cf7a90af3dc8cb1ab87))

### [6.2.3](https://github.com/ntucker/anansi/compare/@anansi/generator-js@6.2.2...@anansi/generator-js@6.2.3) (2021-06-19)

### 📦 Package

- bump @babel/runtime from 7.14.5 to 7.14.6 ([#474](https://github.com/ntucker/anansi/issues/474)) ([52c95e0](https://github.com/ntucker/anansi/commit/52c95e0f00e3f252087f6d0a0684adfba556a38e))
- bump @types/node from 15.12.2 to 15.12.4 ([#494](https://github.com/ntucker/anansi/issues/494)) ([e58b570](https://github.com/ntucker/anansi/commit/e58b5706f79dd9c4ceccdb446abdb512549d889f))

### [6.2.2](https://github.com/ntucker/anansi/compare/@anansi/generator-js@6.2.1...@anansi/generator-js@6.2.2) (2021-06-13)

### 📝 Documentation

- Update generator-js title ([513cdac](https://github.com/ntucker/anansi/commit/513cdac61d3d280381e852f31f0ad6e202050169))

### [6.2.1](https://github.com/ntucker/anansi/compare/@anansi/generator-js@6.2.0...@anansi/generator-js@6.2.1) (2021-06-11)

### 📦 Package

- bump @babel/runtime from 7.14.0 to 7.14.5 ([#459](https://github.com/ntucker/anansi/issues/459)) ([7b2d6c5](https://github.com/ntucker/anansi/commit/7b2d6c5c7a60ea8349540f0f92f467b190576672))

## [6.2.0](https://github.com/ntucker/anansi/compare/@anansi/generator-js@6.1.9...@anansi/generator-js@6.2.0) (2021-06-10)

### 🚀 Features

- Support react 18 ([#449](https://github.com/ntucker/anansi/issues/449)) ([14ec576](https://github.com/ntucker/anansi/commit/14ec57633b76b5c5ed45dff0a716e83fe0fe49dc))

### [6.1.9](https://github.com/ntucker/anansi/compare/@anansi/generator-js@6.1.8...@anansi/generator-js@6.1.9) (2021-06-09)

### 📦 Package

- bump @types/node from 15.12.0 to 15.12.1 ([#427](https://github.com/ntucker/anansi/issues/427)) ([47efd3e](https://github.com/ntucker/anansi/commit/47efd3e53b8de2d25dad6b98f5c3afb8c9095abf))
- bump @types/node from 15.12.1 to 15.12.2 ([#445](https://github.com/ntucker/anansi/issues/445)) ([09c1b4c](https://github.com/ntucker/anansi/commit/09c1b4cb290a21f78f4bc5c192fc2526c40164fe))
- bump @types/node from 15.9.0 to 15.12.0 ([#424](https://github.com/ntucker/anansi/issues/424)) ([55b1c4d](https://github.com/ntucker/anansi/commit/55b1c4db03fdd3a9198fd4d90aa110bf1b9dc056))
- bump core-js from 3.13.1 to 3.14.0 ([#435](https://github.com/ntucker/anansi/issues/435)) ([88358a3](https://github.com/ntucker/anansi/commit/88358a3dc9208ae93842def510e9a6b8effe921d))
- bump jest from 27.0.3 to 27.0.4 ([#425](https://github.com/ntucker/anansi/issues/425)) ([365aea2](https://github.com/ntucker/anansi/commit/365aea2188ce57295362a43438d540e7e1d35ae6))

### [6.1.8](https://github.com/ntucker/anansi/compare/@anansi/generator-js@6.1.7...@anansi/generator-js@6.1.8) (2021-06-04)

### 📦 Package

- bump @types/node from 15.6.1 to 15.9.0 ([#417](https://github.com/ntucker/anansi/issues/417)) ([e48b594](https://github.com/ntucker/anansi/commit/e48b594a5345ae78f9e0ec838bf89e66adda3724))
- bump pacote from 11.3.3 to 11.3.4 ([#420](https://github.com/ntucker/anansi/issues/420)) ([f03977c](https://github.com/ntucker/anansi/commit/f03977c02354f9c52b22b2589b3af1e743bcd93d))

### [6.1.7](https://github.com/ntucker/anansi/compare/@anansi/generator-js@6.1.6...@anansi/generator-js@6.1.7) (2021-06-02)

### 📦 Package

- bump jest from 27.0.1 to 27.0.3 ([#409](https://github.com/ntucker/anansi/issues/409)) ([8cd87f9](https://github.com/ntucker/anansi/commit/8cd87f9f0d81155a2b1ad2e7264a213730ffb97e))

### [6.1.6](https://github.com/ntucker/anansi/compare/@anansi/generator-js@6.1.5...@anansi/generator-js@6.1.6) (2021-05-29)

**Note:** Version bump only for package @anansi/generator-js

### [6.1.5](https://github.com/ntucker/anansi/compare/@anansi/generator-js@6.1.4...@anansi/generator-js@6.1.5) (2021-05-29)

### 💅 Enhancement

- Clarify selection names ([072ac55](https://github.com/ntucker/anansi/commit/072ac5524dc33339847da7a8b0e91509996fe422))

### [6.1.4](https://github.com/ntucker/anansi/compare/@anansi/generator-js@6.1.3...@anansi/generator-js@6.1.4) (2021-05-29)

**Note:** Version bump only for package @anansi/generator-js

### [6.1.3](https://github.com/ntucker/anansi/compare/@anansi/generator-js@6.1.2...@anansi/generator-js@6.1.3) (2021-05-28)

**Note:** Version bump only for package @anansi/generator-js

### [6.1.2](https://github.com/ntucker/anansi/compare/@anansi/generator-js@6.1.1...@anansi/generator-js@6.1.2) (2021-05-28)

**Note:** Version bump only for package @anansi/generator-js

### [6.1.1](https://github.com/ntucker/anansi/compare/@anansi/generator-js@6.1.0...@anansi/generator-js@6.1.1) (2021-05-28)

### 💅 Enhancement

- Work with latest jest preset ([a92adff](https://github.com/ntucker/anansi/commit/a92adfff602ab599e85874920c62eaccaf46c385))

## [6.1.0](https://github.com/ntucker/anansi/compare/@anansi/generator-js@6.0.5...@anansi/generator-js@6.1.0) (2021-05-26)

### 🚀 Features

- Support stackblitz ([5e492bd](https://github.com/ntucker/anansi/commit/5e492bd4ee647bde7cd17318e504d86266e7ba99))

### [6.0.5](https://github.com/ntucker/anansi/compare/@anansi/generator-js@6.0.4...@anansi/generator-js@6.0.5) (2021-05-26)

### 📦 Package

- bump @types/node from 15.6.0 to 15.6.1 ([#382](https://github.com/ntucker/anansi/issues/382)) ([f59373c](https://github.com/ntucker/anansi/commit/f59373c0243ed406a18b513e9f336952f62d722c))
- bump core-js from 3.12.1 to 3.13.0 ([#376](https://github.com/ntucker/anansi/issues/376)) ([c6da6f5](https://github.com/ntucker/anansi/commit/c6da6f50f03ccb4f71cf4d67501f09bc6a541512))
- bump jest from 26.6.3 to 27.0.1 ([#379](https://github.com/ntucker/anansi/issues/379)) ([dbb5a40](https://github.com/ntucker/anansi/commit/dbb5a4063691b4db26dff01c6e25bcd74889a869))

### [6.0.4](https://github.com/ntucker/anansi/compare/@anansi/generator-js@6.0.3...@anansi/generator-js@6.0.4) (2021-05-25)

### 🐛 Bug Fix

- Correct node engine req ([7e46e1a](https://github.com/ntucker/anansi/commit/7e46e1aac004ae84182917041e3b81f764e550a0))

### 📦 Package

- bump pacote from 11.3.0 to 11.3.3 ([#369](https://github.com/ntucker/anansi/issues/369)) ([f03d8fc](https://github.com/ntucker/anansi/commit/f03d8fcaed37b747493ca8a75d6bccafd7aab6bd))
- bump yeoman-generator from 5.2.0 to 5.3.0 ([#371](https://github.com/ntucker/anansi/issues/371)) ([01e161f](https://github.com/ntucker/anansi/commit/01e161fb9f81290bb14deeb60156027ad2ca9708))

### [6.0.3](https://github.com/ntucker/anansi/compare/@anansi/generator-js@6.0.2...@anansi/generator-js@6.0.3) (2021-05-23)

### 💅 Enhancement

- More precise project type names ([ffc6209](https://github.com/ntucker/anansi/commit/ffc6209f4ddce7989cacb1da234355f3f1fe8e28))
- Parallelize dep resolution ([96f1aaf](https://github.com/ntucker/anansi/commit/96f1aaf23174f97b925d96de46931547c5b14560))

### [6.0.2](https://github.com/ntucker/anansi/compare/@anansi/generator-js@6.0.1...@anansi/generator-js@6.0.2) (2021-05-22)

### 💅 Enhancement

- Resolve react version ([06d94f7](https://github.com/ntucker/anansi/commit/06d94f75723d7880994649f4d31976d2c9968a28))

### [6.0.1](https://github.com/ntucker/anansi/compare/@anansi/generator-js@6.0.0...@anansi/generator-js@6.0.1) (2021-05-22)

### 🐛 Bug Fix

- Don't break with storybook not selected ([097c890](https://github.com/ntucker/anansi/commit/097c89058f3bba7e18ea2ec033eedd16426388bc))

## [6.0.0](https://github.com/ntucker/anansi/compare/@anansi/generator-js@5.0.4...@anansi/generator-js@6.0.0) (2021-05-22)

### 💅 Enhancement

- More optimal vscode settings ([db29703](https://github.com/ntucker/anansi/commit/db29703b259cfa6408e4fca9174c76fdc352af9c))

### [5.0.4](https://github.com/ntucker/anansi/compare/@anansi/generator-js@5.0.3...@anansi/generator-js@5.0.4) (2021-05-22)

### 💅 Enhancement

- Place storybook instructions after other webpack instructions ([1bcc57a](https://github.com/ntucker/anansi/commit/1bcc57ab388a08c53ffc66f08fb39551fedf51c5))

### 🐛 Bug Fix

- Remove extraneous console.log ([684ba24](https://github.com/ntucker/anansi/commit/684ba24931233aff1ef7e292317a653cbcce7fca))

### [5.0.3](https://github.com/ntucker/anansi/compare/@anansi/generator-js@5.0.2...@anansi/generator-js@5.0.3) (2021-05-22)

### 💅 Enhancement

- Add storybook instructions to readme ([32b5b69](https://github.com/ntucker/anansi/commit/32b5b69051be6147573f4101d87bcdcf2fe45def))
- Resolve package peerDeps without local install ([e1c4e9c](https://github.com/ntucker/anansi/commit/e1c4e9cb9bbba8bbda1d12c36c13264f83036e16))
- start:storybook -> storybook ([18a6259](https://github.com/ntucker/anansi/commit/18a625976abb0a8ffb1fafac794d883a9bb9d213))

### 🐛 Bug Fix

- Await addDependencies to avoid race conditions ([85da44c](https://github.com/ntucker/anansi/commit/85da44cc0d68205998436b9855ddda1105999a33))
- Passthrough generator options ([37b08a5](https://github.com/ntucker/anansi/commit/37b08a5aa5f5134c8148e2258325cf05363177da))
- Peerdep syntax ([9b57a0b](https://github.com/ntucker/anansi/commit/9b57a0bd60f9fa2f8fbe04da92bc6b4a0b85ba2b))

### 📦 Package

- bump @types/node from 15.3.1 to 15.6.0 ([#363](https://github.com/ntucker/anansi/issues/363)) ([fb33220](https://github.com/ntucker/anansi/commit/fb33220aa44193034b7349b4e940357ea6400d29))

### [5.0.2](https://github.com/ntucker/anansi/compare/@anansi/generator-js@5.0.1...@anansi/generator-js@5.0.2) (2021-05-22)

### 🐛 Bug Fix

- Queue package installs correctly ([3e6db44](https://github.com/ntucker/anansi/commit/3e6db44ea2f62f8e71f115035ed380d39d5424a6))

### 📦 Package

- bump @types/node from 15.3.0 to 15.3.1 ([#357](https://github.com/ntucker/anansi/issues/357)) ([e6284e3](https://github.com/ntucker/anansi/commit/e6284e30830397da9c1366c07222e66019ebc920))
- bump yeoman-test from 6.0.0 to 6.1.0 ([#356](https://github.com/ntucker/anansi/issues/356)) ([de3e280](https://github.com/ntucker/anansi/commit/de3e280fd95bc6466c1465309290cb8820e21155))

### [5.0.1](https://github.com/ntucker/anansi/compare/@anansi/generator-js@5.0.0...@anansi/generator-js@5.0.1) (2021-05-18)

### 🐛 Bug Fix

- Need polyfills that are included by babel ([92ec6f8](https://github.com/ntucker/anansi/commit/92ec6f8fb49d17329ee10a36b2cb70ad5d6dd615))

## [5.0.0](https://github.com/ntucker/anansi/compare/@anansi/generator-js@4.1.3...@anansi/generator-js@5.0.0) (2021-05-18)

### ⚠ 💥 BREAKING CHANGES

- Requires yo 4

### 💅 Enhancement

- Improve fixture pattern ([a8c3b24](https://github.com/ntucker/anansi/commit/a8c3b2463fd76191cc6428db5707fcc4eaff2cc9))

### 📦 Package

- bump @babel/core from 7.14.2 to 7.14.3 ([#347](https://github.com/ntucker/anansi/issues/347)) ([3c9de10](https://github.com/ntucker/anansi/commit/3c9de108931a61691214caad7f0d2c3f8a78c581))
- Upgrade yeoman-generator to 5 ([#288](https://github.com/ntucker/anansi/issues/288)) ([b0f9a4f](https://github.com/ntucker/anansi/commit/b0f9a4fb96d2523e06a567c102854cb9d088deb4))

### [4.1.3](https://github.com/ntucker/anansi/compare/@anansi/generator-js@4.1.2...@anansi/generator-js@4.1.3) (2021-05-15)

### 💅 Enhancement

- Rename react option 'legacy' to 'syncrhonous' ([7791745](https://github.com/ntucker/anansi/commit/77917450981496592df3fae6089c91b862f23744))

### [4.1.2](https://github.com/ntucker/anansi/compare/@anansi/generator-js@4.1.1...@anansi/generator-js@4.1.2) (2021-05-15)

### 💅 Enhancement

- Formatting ([c2e07b3](https://github.com/ntucker/anansi/commit/c2e07b3332a9e8330fb14ed14c58a392eeb154ca))
- More descriptive react mode ([84c8fee](https://github.com/ntucker/anansi/commit/84c8feebcd290aeaa59076c54703a18dc764db19))

### 🐛 Bug Fix

- React concurrent mode apis are no longer 'unstable' ([67eccce](https://github.com/ntucker/anansi/commit/67eccced3c326721661fc64ff9bf935033e39639))

### 📦 Package

- bump @types/node from 15.0.3 to 15.3.0 ([#341](https://github.com/ntucker/anansi/issues/341)) ([f1e5f5d](https://github.com/ntucker/anansi/commit/f1e5f5d8f21483a386c80b000726e538294fa920))

### [4.1.1](https://github.com/ntucker/anansi/compare/@anansi/generator-js@4.1.0...@anansi/generator-js@4.1.1) (2021-05-14)

### 💅 Enhancement

- Minimal story setup ([c33a741](https://github.com/ntucker/anansi/commit/c33a74118b6431a2a691199cfec044fd49b87824))

## [4.1.0](https://github.com/ntucker/anansi/compare/@anansi/generator-js@4.0.3...@anansi/generator-js@4.1.0) (2021-05-14)

### 🚀 Features

- Add @anansi/jest-preset ([#337](https://github.com/ntucker/anansi/issues/337)) ([a836ec5](https://github.com/ntucker/anansi/commit/a836ec583b61d0afe764a35de88994517d9ff444))

### 💅 Enhancement

- Exclude build output directories from tsconfig ([75fff6f](https://github.com/ntucker/anansi/commit/75fff6f7ffbe88f21d40779d056de86b03ca5a49))

### 🐛 Bug Fix

- Don't include splash test if testing isn't enabled ([fceda40](https://github.com/ntucker/anansi/commit/fceda40ea2a62a59d99dffd0482f84757d70704b))
- Path based on lib or app ([09fbee9](https://github.com/ntucker/anansi/commit/09fbee9f37597ef002d69ea3bfcfbad1232cc7f2))

### 📦 Package

- bump @babel/core from 7.14.0 to 7.14.2 ([#323](https://github.com/ntucker/anansi/issues/323)) ([12417b6](https://github.com/ntucker/anansi/commit/12417b6c765acfc2b1fc1c3202deaeaf72a429d8))
- bump @types/node from 15.0.2 to 15.0.3 ([#324](https://github.com/ntucker/anansi/issues/324)) ([3900c26](https://github.com/ntucker/anansi/commit/3900c267a381044fc916155bd14f44dec2624011))

### [4.0.3](https://github.com/ntucker/anansi/compare/@anansi/generator-js@4.0.2...@anansi/generator-js@4.0.3) (2021-05-12)

**Note:** Version bump only for package @anansi/generator-js

### [4.0.2](https://github.com/ntucker/anansi/compare/@anansi/generator-js@4.0.1...@anansi/generator-js@4.0.2) (2021-05-11)

### 📦 Package

- bump prettier from 2.2.1 to 2.3.0 ([#314](https://github.com/ntucker/anansi/issues/314)) ([431d113](https://github.com/ntucker/anansi/commit/431d113fca3318b21970447819ccb0bb1cc61121))

### 📝 Documentation

- Reference @anansi/cli for usage ([0c54f1a](https://github.com/ntucker/anansi/commit/0c54f1a7e1780c159c7dc2000ba6b35668c445ce))

### [4.0.1](https://github.com/ntucker/anansi/compare/@anansi/generator-js@4.0.0...@anansi/generator-js@4.0.1) (2021-05-07)

### 💅 Enhancement

- Defaults for name and email ([4247518](https://github.com/ntucker/anansi/commit/4247518347cd154bad0bccb18d99bb7a6125cd73))

## [4.0.0](https://github.com/ntucker/anansi/compare/@anansi/generator-js@3.6.6...@anansi/generator-js@4.0.0) (2021-05-07)

### ⚠ 💥 BREAKING CHANGES

- Install @anansi/cli to get 'anansi' command back

### 🚀 Features

- Add license to generator ([#309](https://github.com/ntucker/anansi/issues/309)) ([868ef4f](https://github.com/ntucker/anansi/commit/868ef4f3896ddbbc87f263f27f16dc4749f9b6b3))

### 💅 Enhancement

- Only prompt for license ([5423f4c](https://github.com/ntucker/anansi/commit/5423f4c7cf29d0d738183d800ec8b5a5c2c4c372))
- Remove CLI from generator package ([16c5757](https://github.com/ntucker/anansi/commit/16c5757d645d5516604e9ce981f84ce017364208))

### [3.6.6](https://github.com/ntucker/anansi/compare/@anansi/generator-js@3.6.5...@anansi/generator-js@3.6.6) (2021-05-05)

**Note:** Version bump only for package @anansi/generator-js

### [3.6.5](https://github.com/ntucker/anansi/compare/@anansi/generator-js@3.6.4...@anansi/generator-js@3.6.5) (2021-05-05)

### 💅 Enhancement

- Provide link to learn more about react modes ([7996229](https://github.com/ntucker/anansi/commit/799622934c0c0076e1ba21fbe68abe73d3b1f24c))

### 🐛 Bug Fix

- mem-fs, mem-fs-editor needed for 'yo' package ([19a56cb](https://github.com/ntucker/anansi/commit/19a56cbb3d25dddb2519e61cd5d2bbf698dbd636))

### 📦 Package

- bump @types/node from 15.0.1 to 15.0.2 ([#293](https://github.com/ntucker/anansi/issues/293)) ([96abfdb](https://github.com/ntucker/anansi/commit/96abfdb870f59c441b25e26be3b2e20f4cae8bfc))

### [3.6.4](https://github.com/ntucker/anansi/compare/@anansi/generator-js@3.6.3...@anansi/generator-js@3.6.4) (2021-05-03)

### 🐛 Bug Fix

- Install webpack ([e7420d6](https://github.com/ntucker/anansi/commit/e7420d64cba4787c03c4ee449196ce50d148d748))

### [3.6.3](https://github.com/ntucker/anansi/compare/@anansi/generator-js@3.6.2...@anansi/generator-js@3.6.3) (2021-05-03)

### 💅 Enhancement

- Ignore cache dirs in VSCode ([bc4526b](https://github.com/ntucker/anansi/commit/bc4526b19c75bdf327fba592dd12e2f7b8b890f5))

### [3.6.2](https://github.com/ntucker/anansi/compare/@anansi/generator-js@3.6.1...@anansi/generator-js@3.6.2) (2021-05-03)

### 💅 Enhancement

- Better readme top ([b149ad6](https://github.com/ntucker/anansi/commit/b149ad6082e7645d7ce869ef3ddf0a399de8b0a9))
- Explain non-legacy react mode is 'experimental' ([92044ef](https://github.com/ntucker/anansi/commit/92044ef0744c46a3c0db87523f8d1d5404fc4e23))
- Include html template by default ([410ef2d](https://github.com/ntucker/anansi/commit/410ef2dfa94a38bc3fd06669778f00ad0cbec39d))

### 🐛 Bug Fix

- div cannot be descendant of p ([44b8f2f](https://github.com/ntucker/anansi/commit/44b8f2f685d1612a439f343e6c329e58add21aea))

### [3.6.1](https://github.com/ntucker/anansi/compare/@anansi/generator-js@3.6.0...@anansi/generator-js@3.6.1) (2021-05-03)

### 🐛 Bug Fix

- Don't fail on reading JSON ([b165072](https://github.com/ntucker/anansi/commit/b165072541ba084e187f31575d7e5e3029c81410))

## [3.6.0](https://github.com/ntucker/anansi/compare/@anansi/generator-js@3.5.1...@anansi/generator-js@3.6.0) (2021-05-03)

### 🚀 Features

- Add vscode launch & tasks ([1956208](https://github.com/ntucker/anansi/commit/1956208f401a451de7ef2b029057ab00a654589c))

### 💅 Enhancement

- Docs recommend yarn now ([c57e431](https://github.com/ntucker/anansi/commit/c57e4313e205449453174a218d22ab5a3b1bbdb8))
- Improve devserver ([daebae9](https://github.com/ntucker/anansi/commit/daebae9d92e8addc52f9135d6f1e54db042c3fc4))
- Use globalStyleDir in template ([237efbc](https://github.com/ntucker/anansi/commit/237efbc112900552ad918a7ab323383039f8a3c5))

### 🐛 Bug Fix

- Don't try to use bower ([54ff93d](https://github.com/ntucker/anansi/commit/54ff93d3ff4140665031c8e5df16ceb4e431a05c))

### [3.5.1](https://github.com/ntucker/anansi/compare/@anansi/generator-js@3.5.0...@anansi/generator-js@3.5.1) (2021-05-02)

### 💅 Enhancement

- Change console intro ([5c719d5](https://github.com/ntucker/anansi/commit/5c719d50ef711d063e184d7d5bce99544f5079ae))
- Install with yarn after ([04e98b6](https://github.com/ntucker/anansi/commit/04e98b636d0d4e10d6a5afdb0414a1d777960f1e))

## [3.5.0](https://github.com/ntucker/anansi/compare/@anansi/generator-js@3.4.8...@anansi/generator-js@3.5.0) (2021-05-02)

### 🚀 Features

- command ([7d63412](https://github.com/ntucker/anansi/commit/7d63412eff6a74781f149ee596e6f611355657ae))

### [3.4.8](https://github.com/ntucker/anansi/compare/@anansi/generator-js@3.4.7...@anansi/generator-js@3.4.8) (2021-05-02)

### 💅 Enhancement

- Change command from hatch-anansi to 'anansi hatch' ([0135519](https://github.com/ntucker/anansi/commit/01355199aecba72fac79a25241b4dc5c706aa4a8))
- Use browserslist config from package ([fc325ca](https://github.com/ntucker/anansi/commit/fc325cab5dfad0b080bf7056c7741f57aa2a8869))

### [3.4.7](https://github.com/ntucker/anansi/compare/@anansi/generator-js@3.4.6...@anansi/generator-js@3.4.7) (2021-05-01)

### 💅 Enhancement

- Improved wording on style choice ([01dc1cd](https://github.com/ntucker/anansi/commit/01dc1cd28927a8bd420d739210804a46b3fe4edc))

### [3.4.6](https://github.com/ntucker/anansi/compare/@anansi/generator-js@3.4.5...@anansi/generator-js@3.4.6) (2021-04-30)

### 📦 Package

- bump @babel/core from 7.13.16 to 7.14.0 ([#278](https://github.com/ntucker/anansi/issues/278)) ([0968a78](https://github.com/ntucker/anansi/commit/0968a780e69859101f058bd95a657fb23766cacf))

### [3.4.5](https://github.com/ntucker/anansi/compare/@anansi/generator-js@3.4.4...@anansi/generator-js@3.4.5) (2021-04-29)

### 🐛 Bug Fix

- Avoid recursive watching by moving cache dir out of node_modules ([3e27040](https://github.com/ntucker/anansi/commit/3e270409082b75a622146babf263c96425ed06d8))

### 📦 Package

- bump @types/node from 15.0.0 to 15.0.1 ([#270](https://github.com/ntucker/anansi/issues/270)) ([f080d87](https://github.com/ntucker/anansi/commit/f080d8704e8777aa5db21a8391911e5200430439))
- bump webpack from 5.35.1 to 5.36.1 ([#273](https://github.com/ntucker/anansi/issues/273)) ([bdd2876](https://github.com/ntucker/anansi/commit/bdd2876bf5f7866d143e9468e939b68347eb24b0))

### [3.4.4](https://github.com/ntucker/anansi/compare/@anansi/generator-js@3.4.3...@anansi/generator-js@3.4.4) (2021-04-27)

### 📦 Package

- bump @types/node from 14.14.41 to 15.0.0 ([#268](https://github.com/ntucker/anansi/issues/268)) ([d1242cb](https://github.com/ntucker/anansi/commit/d1242cb8a57c5761cfc020b00cff8b2f081cc35a))
- bump gulp-filter from 6.0.0 to 7.0.0 ([#258](https://github.com/ntucker/anansi/issues/258)) ([1713a59](https://github.com/ntucker/anansi/commit/1713a5967210d9195cfe6a1f16ef9c8179ab1138))

### [3.4.3](https://github.com/ntucker/anansi/compare/@anansi/generator-js@3.4.2...@anansi/generator-js@3.4.3) (2021-04-25)

### 🐛 Bug Fix

- Only compose webpack once ([3f4c2c5](https://github.com/ntucker/anansi/commit/3f4c2c52417fe212ea6267abc9c651002f290a2a))

### [3.4.2](https://github.com/ntucker/anansi/compare/@anansi/generator-js@3.4.1...@anansi/generator-js@3.4.2) (2021-04-25)

### 🐛 Bug Fix

- Resolutions hack to make storybook work ([5cecc89](https://github.com/ntucker/anansi/commit/5cecc89e82cac6e13e358f884372882521605b07))
- scss path ([6ceac4a](https://github.com/ntucker/anansi/commit/6ceac4a854410e850fbbbe2ae829bf2cd2396f96))

### [3.4.1](https://github.com/ntucker/anansi/compare/@anansi/generator-js@3.4.0...@anansi/generator-js@3.4.1) (2021-04-24)

**Note:** Version bump only for package @anansi/generator-js

## [3.4.0](https://github.com/ntucker/anansi/compare/@anansi/generator-js@3.3.5...@anansi/generator-js@3.4.0) (2021-04-22)

### 🚀 Features

- Add github-actions generator ([59c26ea](https://github.com/ntucker/anansi/commit/59c26eacbbb26a5e48c6f7ff4d8e1e553ca72408))

### [3.3.5](https://github.com/ntucker/anansi/compare/@anansi/generator-js@3.3.4...@anansi/generator-js@3.3.5) (2021-04-21)

### 💅 Enhancement

- Improve provided css ([d4c05d5](https://github.com/ntucker/anansi/commit/d4c05d5f3e650155458f79e5ecc368ea6095f54d))

### 📦 Package

- babel/core ([cec3a77](https://github.com/ntucker/anansi/commit/cec3a77a67f7c0e181e8080eae3637598507aacc))

### [3.3.4](https://github.com/ntucker/anansi/compare/@anansi/generator-js@3.3.3...@anansi/generator-js@3.3.4) (2021-04-15)

**Note:** Version bump only for package @anansi/generator-js

### [3.3.3](https://github.com/ntucker/anansi/compare/@anansi/generator-js@3.3.2...@anansi/generator-js@3.3.3) (2021-04-15)

**Note:** Version bump only for package @anansi/generator-js

### [3.3.2](https://github.com/ntucker/anansi/compare/@anansi/generator-js@3.3.1...@anansi/generator-js@3.3.2) (2021-04-14)

### 💅 Enhancement

- Simplify resource typedef ([6fe0552](https://github.com/ntucker/anansi/commit/6fe05524a54573c822a0c44281ab43de19bd93e1))

### [3.3.1](https://github.com/ntucker/anansi/compare/@anansi/generator-js@3.3.0...@anansi/generator-js@3.3.1) (2021-04-12)

**Note:** Version bump only for package @anansi/generator-js

## [3.3.0](https://github.com/ntucker/anansi/compare/@anansi/generator-js@3.2.1...@anansi/generator-js@3.3.0) (2021-04-11)

### 🚀 Features

- Support storybook usage in libraries ([4ebb19c](https://github.com/ntucker/anansi/commit/4ebb19c8b9cfbbd1502f799cd94edd9775c8b601))

### 📦 Package

- webpack ([fda1f64](https://github.com/ntucker/anansi/commit/fda1f64e09f711b74597f9f9b7b5bc7b95528ea7))

### [3.2.1](https://github.com/ntucker/anansi/compare/@anansi/generator-js@3.2.0...@anansi/generator-js@3.2.1) (2021-04-11)

### 📦 Package

- Bump linaria to 3-beta.2 ([273b04b](https://github.com/ntucker/anansi/commit/273b04bc49ea2554e0b2b87221edc89aaca2d6e4))

## [3.2.0](https://github.com/ntucker/anansi/compare/@anansi/generator-js@3.1.12...@anansi/generator-js@3.2.0) (2021-04-06)

### 🚀 Features

- Add tsConfigPath to automatically apply tsconfig import paths ([1e7ff42](https://github.com/ntucker/anansi/commit/1e7ff42ac9696796fc8d193df690621d67c0bb8d))

### [3.1.12](https://github.com/ntucker/anansi/compare/@anansi/generator-js@3.1.11...@anansi/generator-js@3.1.12) (2021-04-01)

### 📦 Package

- Storybook 6.2 final ([c526a57](https://github.com/ntucker/anansi/commit/c526a576abc3ba1cc3f47cd490954077cd2e5161))

### [3.1.11](https://github.com/ntucker/anansi/compare/@anansi/generator-js@3.1.10...@anansi/generator-js@3.1.11) (2021-03-30)

**Note:** Version bump only for package @anansi/generator-js

### [3.1.10](https://github.com/ntucker/anansi/compare/@anansi/generator-js@3.1.9...@anansi/generator-js@3.1.10) (2021-03-29)

**Note:** Version bump only for package @anansi/generator-js

### [3.1.9](https://github.com/ntucker/anansi/compare/@anansi/generator-js@3.1.8...@anansi/generator-js@3.1.9) (2021-03-29)

### 💅 Enhancement

- Default to linaria for styles ([231e7cd](https://github.com/ntucker/anansi/commit/231e7cdbfc5e7fc12aa40b198f8485bcc3a7ca4a))

### [3.1.8](https://github.com/ntucker/anansi/compare/@anansi/generator-js@3.1.7...@anansi/generator-js@3.1.8) (2021-03-28)

**Note:** Version bump only for package @anansi/generator-js

### [3.1.7](https://github.com/ntucker/anansi/compare/@anansi/generator-js@3.1.6...@anansi/generator-js@3.1.7) (2021-03-28)

### 💅 Enhancement

- Make scripts use more consistent naming ([67d8130](https://github.com/ntucker/anansi/commit/67d8130ca0b135288c1e094728ad50cac8a0903f))

### [3.1.6](https://github.com/ntucker/anansi/compare/@anansi/generator-js@3.1.5...@anansi/generator-js@3.1.6) (2021-03-28)

**Note:** Version bump only for package @anansi/generator-js

### [3.1.5](https://github.com/ntucker/anansi/compare/@anansi/generator-js@3.1.4...@anansi/generator-js@3.1.5) (2021-03-28)

### 📦 Package

- plugin-transform-react-constant-elements, preset-env, preset-react patch ([c81ee25](https://github.com/ntucker/anansi/commit/c81ee257b503bffcc5eebad7ec30b0ab86750718))

### [3.1.4](https://github.com/ntucker/anansi/compare/@anansi/generator-js@3.1.3...@anansi/generator-js@3.1.4) (2021-03-25)

### 🐛 Bug Fix

- **docs:** npm build command in README ([ac800c6](https://github.com/ntucker/anansi/commit/ac800c6caa124ab2d9848cba2bdc459944e77ba0))

### [3.1.3](https://github.com/ntucker/anansi/compare/@anansi/generator-js@3.1.2...@anansi/generator-js@3.1.3) (2021-03-22)

### 💅 Enhancement

- Remove yarn references in everything but CI ([dd6f3c0](https://github.com/ntucker/anansi/commit/dd6f3c093f7935d0c608558d93929c4d98edd8e6))

### [3.1.2](https://github.com/ntucker/anansi/compare/@anansi/generator-js@3.1.1...@anansi/generator-js@3.1.2) (2021-03-22)

### 💅 Enhancement

- Don't install packages during setup ([a8dcb29](https://github.com/ntucker/anansi/commit/a8dcb299177d84e16ad4111067ea0f4198f9ae1e))

### [3.1.1](https://github.com/ntucker/anansi/compare/@anansi/generator-js@3.1.0...@anansi/generator-js@3.1.1) (2021-03-22)

**Note:** Version bump only for package @anansi/generator-js

## [3.1.0](https://github.com/ntucker/anansi/compare/@anansi/generator-js@3.0.0...@anansi/generator-js@3.1.0) (2021-03-21)

### 🚀 Features

- Enable linaria out of the box ([#157](https://github.com/ntucker/anansi/issues/157)) ([473ca19](https://github.com/ntucker/anansi/commit/473ca193753a3f0bf26f18717666f2913931ce8a))

### 📦 Package

- webpack ([13bd8f3](https://github.com/ntucker/anansi/commit/13bd8f3c7997fbac71cd955c532b5a30f9f078a0))

## [3.0.0](https://github.com/ntucker/anansi/compare/@anansi/generator-js@3.0.0-rc.0...@anansi/generator-js@3.0.0) (2021-03-21)

### 🐛 Bug Fix

- @storybook/builder-webpack5 package name ([abca24e](https://github.com/ntucker/anansi/commit/abca24e9b28be9c715d8e3bd97bf26226fcd1100))

## [3.0.0-rc.0](https://github.com/ntucker/anansi/compare/@anansi/generator-js@2.0.27...@anansi/generator-js@3.0.0-rc.0) (2021-03-21)

### ⚠ 💥 BREAKING CHANGES

- - drop support for webpack 4

* remove ~ prefix in sass imports (should still work without it)

### 📦 Package

- Major webpack plugin upgrades for v5 support ([#75](https://github.com/ntucker/anansi/issues/75)) ([ff04988](https://github.com/ntucker/anansi/commit/ff049881d4a5894af4ceecc88de97c32fd7c5115))

### [2.0.27](https://github.com/ntucker/anansi/compare/@anansi/generator-js@2.0.26...@anansi/generator-js@2.0.27) (2021-03-08)

**Note:** Version bump only for package @anansi/generator-js

### [2.0.26](https://github.com/ntucker/anansi/compare/@anansi/generator-js@2.0.25...@anansi/generator-js@2.0.26) (2021-03-04)

### 📦 Package

- Babel things - patch ([a229c54](https://github.com/ntucker/anansi/commit/a229c546331017745b4cc6f14b1d72b4da96312e))
- bump @types/node from 12.12.22 to 14.14.31 ([#121](https://github.com/ntucker/anansi/issues/121)) ([3cf5788](https://github.com/ntucker/anansi/commit/3cf5788dc8f5f0c112414f6e8a2730cff2c91632))

### [2.0.25](https://github.com/ntucker/anansi/compare/@anansi/generator-js@2.0.24...@anansi/generator-js@2.0.25) (2021-02-24)

**Note:** Version bump only for package @anansi/generator-js

### [2.0.24](https://github.com/ntucker/anansi/compare/@anansi/generator-js@2.0.23...@anansi/generator-js@2.0.24) (2021-02-20)

### 📦 Package

- bump husky from 3.0.9 to 5.0.9 ([#103](https://github.com/ntucker/anansi/issues/103)) ([a2f296e](https://github.com/ntucker/anansi/commit/a2f296e3b6ff8b8d7bfad05c40a1a4144feadb95))

### [2.0.23](https://github.com/ntucker/anansi/compare/@anansi/generator-js@2.0.22...@anansi/generator-js@2.0.23) (2021-02-13)

### 📝 Documentation

- **fix:** Fix anansi link ([b7500ea](https://github.com/ntucker/anansi/commit/b7500ea031476a5ff1efbace8811a83197077ac5))

### [2.0.22](https://github.com/ntucker/anansi/compare/@anansi/generator-js@2.0.21...@anansi/generator-js@2.0.22) (2021-02-13)

**Note:** Version bump only for package @anansi/generator-js

### [2.0.21](https://github.com/ntucker/anansi/compare/@anansi/generator-js@2.0.20...@anansi/generator-js@2.0.21) (2021-02-13)

### 🐛 Bug Fix

- Keep react-refresh version in sync with react ([81a1598](https://github.com/ntucker/anansi/commit/81a1598d511d06e9640ecbc7fe63d600f17f34dd))

### [2.0.20](https://github.com/ntucker/anansi/compare/@anansi/generator-js@2.0.19...@anansi/generator-js@2.0.20) (2021-02-13)

### 💅 Enhancement

- Use namedspaced linaria packages ([11c2cf6](https://github.com/ntucker/anansi/commit/11c2cf6bb42988802d7bbcbb763989b1c18aa750))

### 🐛 Bug Fix

- Correctly install beta webpack-config ([54e6320](https://github.com/ntucker/anansi/commit/54e63201450567b804574a1d0162bec3ce5164e4))
- Correctly resolve peerDeps ([c580309](https://github.com/ntucker/anansi/commit/c580309f1a7937c04e03caa29734d5fabb6d47af))

### [2.0.19](https://github.com/ntucker/anansi/compare/@anansi/generator-js@2.0.18...@anansi/generator-js@2.0.19) (2021-02-13)

### 💅 Enhancement

- Use beta webpack-config for webpack@5 ([dc7d6ce](https://github.com/ntucker/anansi/commit/dc7d6cefe6262576ab446d1c7492d499619601c0))

### 🐛 Bug Fix

- Correct dependencies for eslint ([1236d7d](https://github.com/ntucker/anansi/commit/1236d7dcd4a6c647ccc097f906e9041030b847ca))

### [2.0.18](https://github.com/ntucker/anansi/compare/@anansi/generator-js@2.0.17...@anansi/generator-js@2.0.18) (2021-02-13)

### 🐛 Bug Fix

- Webpack still installs without storybook ([3380267](https://github.com/ntucker/anansi/commit/3380267ae6165a54b144f2eb2f57832b0f38a71d))

### [2.0.17](https://github.com/ntucker/anansi/compare/@anansi/generator-js@2.0.16...@anansi/generator-js@2.0.17) (2021-02-13)

### 📦 Package

- Bump babel (patch) ([22152c5](https://github.com/ntucker/anansi/commit/22152c51fce5534890a8737fc285a35228ee90ba))
- yeoman-generator ([72164cc](https://github.com/ntucker/anansi/commit/72164cce4e0123b74167cc5aa8637adeabb15050))

### [2.0.16](https://github.com/ntucker/anansi/compare/@anansi/generator-js@2.0.15...@anansi/generator-js@2.0.16) (2021-02-10)

### 📦 Package

- bump @types/mem-fs-editor from 5.1.1 to 7.0.0 ([#84](https://github.com/ntucker/anansi/issues/84)) ([587afc3](https://github.com/ntucker/anansi/commit/587afc33fedf1e00bc12bebd33146ab95cdf6b3a))
- bump chalk from 3.0.0 to 4.1.0 ([#82](https://github.com/ntucker/anansi/issues/82)) ([202cf56](https://github.com/ntucker/anansi/commit/202cf56946f90246dfdc19a567fc69d99e963e31))
- bump yeoman-test from 1.9.1 to 4.0.0 ([#85](https://github.com/ntucker/anansi/issues/85)) ([0f25f24](https://github.com/ntucker/anansi/commit/0f25f2451d22b4aef19ce790424df561cc662046))

### [2.0.15](https://github.com/ntucker/anansi/compare/@anansi/generator-js@2.0.14...@anansi/generator-js@2.0.15) (2021-02-05)

### 💅 Enhancement

- Choose webpack installs explicitly ([31016b8](https://github.com/ntucker/anansi/commit/31016b8a86aa69022ce314b8cc390afb0dc30faa))

### [2.0.14](https://github.com/ntucker/anansi/compare/@anansi/generator-js@2.0.13...@anansi/generator-js@2.0.14) (2021-02-03)

### 📦 Package

- bump @babel/preset-env from 7.12.11 to 7.12.13 ([#74](https://github.com/ntucker/anansi/issues/74)) ([8b1225d](https://github.com/ntucker/anansi/commit/8b1225d1f9e42f1b113bef9e2eabfa353ae7f93a))
- Upgrade webpack to latest 4 ([ff80e1c](https://github.com/ntucker/anansi/commit/ff80e1cce395bbdd1e674b57ceaec697b94e154d))

### [2.0.13](https://github.com/ntucker/anansi/compare/@anansi/generator-js@2.0.12...@anansi/generator-js@2.0.13) (2021-01-25)

### 🐛 Bug Fix

- Copy correct file for storybook gen ([6a2e643](https://github.com/ntucker/anansi/commit/6a2e6438b34a15e7f88758c862ac0657b134e18f))

### [2.0.12](https://github.com/ntucker/anansi/compare/@anansi/generator-js@2.0.11...@anansi/generator-js@2.0.12) (2021-01-25)

### 🐛 Bug Fix

- Copy correct file for storybook gen ([434b79a](https://github.com/ntucker/anansi/commit/434b79a9d2c774c5665acd3d4feeb3b14ea487c8))

### [2.0.11](https://github.com/ntucker/anansi/compare/@anansi/generator-js@2.0.10...@anansi/generator-js@2.0.11) (2021-01-23)

### 📦 Package

- patch ejs, babel/core ([400dbfd](https://github.com/ntucker/anansi/commit/400dbfd8233933601fdb09d78069e6616d7e88d6))

### [2.0.10](https://github.com/ntucker/anansi/compare/@anansi/generator-js@2.0.9...@anansi/generator-js@2.0.10) (2021-01-20)

### 💅 Enhancement

- Update codgen with latest Rest Hooks 5 practices ([#64](https://github.com/ntucker/anansi/issues/64)) ([5fc840f](https://github.com/ntucker/anansi/commit/5fc840f471479176d4b24a56ec09be9e32506fed))

### [2.0.9](https://github.com/ntucker/anansi/compare/@anansi/generator-js@2.0.8...@anansi/generator-js@2.0.9) (2021-01-18)

**Note:** Version bump only for package @anansi/generator-js

### [2.0.8](https://github.com/ntucker/anansi/compare/@anansi/generator-js@2.0.7...@anansi/generator-js@2.0.8) (2020-12-29)

### 🐛 Bug Fix

- Use webpack 4 if storybook is used ([#59](https://github.com/ntucker/anansi/issues/59)) ([de613de](https://github.com/ntucker/anansi/commit/de613de5478e94f7e27b5935f5299122d05a6ddf))

### [2.0.7](https://github.com/ntucker/anansi/compare/@anansi/generator-js@2.0.6...@anansi/generator-js@2.0.7) (2020-12-17)

**Note:** Version bump only for package @anansi/generator-js

### [2.0.6](https://github.com/ntucker/anansi/compare/@anansi/generator-js@2.0.5...@anansi/generator-js@2.0.6) (2020-12-04)

**Note:** Version bump only for package @anansi/generator-js

### [2.0.5](https://github.com/ntucker/anansi/compare/@anansi/generator-js@2.0.4...@anansi/generator-js@2.0.5) (2020-11-14)

**Note:** Version bump only for package @anansi/generator-js

### [2.0.4](https://github.com/ntucker/anansi/compare/@anansi/generator-js@2.0.3...@anansi/generator-js@2.0.4) (2020-10-27)

**Note:** Version bump only for package @anansi/generator-js

### [2.0.3](https://github.com/ntucker/anansi/compare/@anansi/generator-js@2.0.2...@anansi/generator-js@2.0.3) (2020-10-26)

**Note:** Version bump only for package @anansi/generator-js

### [2.0.2](https://github.com/ntucker/anansi/compare/@anansi/generator-js@2.0.1...@anansi/generator-js@2.0.2) (2020-10-24)

### 💅 Enhancement

- Use TypeScript 4.1 jsx transform support ([#54](https://github.com/ntucker/anansi/issues/54)) ([c43744d](https://github.com/ntucker/anansi/commit/c43744d1a256932050eb4910492acf72c12bfdf0))

### [2.0.1](https://github.com/ntucker/anansi/compare/@anansi/generator-js@2.0.0...@anansi/generator-js@2.0.1) (2020-10-24)

### 💅 Enhancement

- Do not require importing React - use >16.14 ([3d457bf](https://github.com/ntucker/anansi/commit/3d457bfabfd7d67e6b3da36bbd0649997ae4bc06))

### 📦 Package

- Babel patch to 7.12.1 ([14db1ab](https://github.com/ntucker/anansi/commit/14db1abf4f2853c30c8baf9a6aec100780d8d578))

## [2.0.0](https://github.com/ntucker/anansi/compare/@anansi/generator-js@1.1.4...@anansi/generator-js@2.0.0) (2020-10-24)

### ⚠ 💥 BREAKING CHANGES

- args from period to space
  (e.g., --env readable)

Also requires webpack-cli v4

- --analyze, --profile, --check, --readable
  now use --env. prefix: e.g., --env.analyze
- Requires @babel/core and @babel/runtime of at least
  7.12

### 🚀 Features

- Support class static initialization blocks ([#47](https://github.com/ntucker/anansi/issues/47)) ([8625b5b](https://github.com/ntucker/anansi/commit/8625b5bd5b5745aaecfec09e9b09f723b23739a6))

### 💅 Enhancement

- Switch webpack args to use --env. prefix. ([#50](https://github.com/ntucker/anansi/issues/50)) ([11933ef](https://github.com/ntucker/anansi/commit/11933ef4db7322303943c5cf152dff329cfdd935))

### 📦 Package

- babel to 7.12 ([#46](https://github.com/ntucker/anansi/issues/46)) ([b4154f8](https://github.com/ntucker/anansi/commit/b4154f8f867c1ed245b5f34bb7c3ff28ae20dbc8))
- Require webpack-cli v4 ([#51](https://github.com/ntucker/anansi/issues/51)) ([4cc699f](https://github.com/ntucker/anansi/commit/4cc699ff60e943c69933d5f88368bd2b763a585c))
- Use webpack 5 by default ([#48](https://github.com/ntucker/anansi/issues/48)) ([f1e6631](https://github.com/ntucker/anansi/commit/f1e6631c47cf14360a224cdd8fbd9825179ff47a))

### [1.1.4](https://github.com/ntucker/anansi/compare/@anansi/generator-js@1.1.3...@anansi/generator-js@1.1.4) (2020-10-07)

### 🐛 Bug Fix

- Install webpack-dev-server ([45bbe76](https://github.com/ntucker/anansi/commit/45bbe76c28375eb03dedf1d1326c3a95e1b64eeb))

### [1.1.3](https://github.com/ntucker/anansi/compare/@anansi/generator-js@1.1.2...@anansi/generator-js@1.1.3) (2020-10-02)

### 💅 Enhancement

- webpack-dev-server no longer peerDep ([16f8ea0](https://github.com/ntucker/anansi/commit/16f8ea06b1b2372db733602f223a3fc22b11eaff))

### [1.1.2](https://github.com/ntucker/anansi/compare/@anansi/generator-js@1.1.1...@anansi/generator-js@1.1.2) (2020-09-06)

### 💅 Enhancement

- Update stories for storybook 6 ([23771cb](https://github.com/ntucker/anansi/commit/23771cb6d02d43a68c62eeef3e5b77665ca9de25))

### [1.1.1](https://github.com/ntucker/anansi/compare/@anansi/generator-js@1.1.0...@anansi/generator-js@1.1.1) (2020-09-05)

### 💅 Enhancement

- Add rest-hook backed story ([ae72f5a](https://github.com/ntucker/anansi/commit/ae72f5acc819db75e32deca5f82a8f1ef8a8b4e4))
- Use linaria in Home if option is chosen ([02100a0](https://github.com/ntucker/anansi/commit/02100a0a7fe539e3a2491526e4bc528f984569f0))

## [1.1.0](https://github.com/ntucker/anansi/compare/@anansi/generator-js@1.0.44...@anansi/generator-js@1.1.0) (2020-09-05)

### 🚀 Features

- Add choice between scss and linaria ([c49077d](https://github.com/ntucker/anansi/commit/c49077d9ba083b024f1baa1ef94fcfb4708da27d))

### [1.0.44](https://github.com/ntucker/anansi/compare/@anansi/generator-js@1.0.43...@anansi/generator-js@1.0.44) (2020-09-01)

### 🐛 Bug Fix

- Copy babelrc for storybook ([7cddf02](https://github.com/ntucker/anansi/commit/7cddf02d234825ffef8172002717e3c1f5fdbb8a))

### [1.0.43](https://github.com/ntucker/anansi/compare/@anansi/generator-js@1.0.42...@anansi/generator-js@1.0.43) (2020-08-31)

**Note:** Version bump only for package @anansi/generator-js

### [1.0.42](https://github.com/ntucker/anansi/compare/@anansi/generator-js@1.0.41...@anansi/generator-js@1.0.42) (2020-08-31)

**Note:** Version bump only for package @anansi/generator-js

### [1.0.41](https://github.com/ntucker/anansi/compare/@anansi/generator-js@1.0.40...@anansi/generator-js@1.0.41) (2020-08-30)

### 🐛 Bug Fix

- Storybook 6 compatibility ([f236cf6](https://github.com/ntucker/anansi/commit/f236cf62cba030abf26fb267cc44f5587b5edd85))

### [1.0.40](https://github.com/ntucker/anansi/compare/@anansi/generator-js@1.0.39...@anansi/generator-js@1.0.40) (2020-08-26)

### 💅 Enhancement

- Streamline TypeScript webpack integration ([5ecb8c4](https://github.com/ntucker/anansi/commit/5ecb8c43c6a5b598f5e07bafb1b1c2f6f272d0bf))

### 📝 Documentation

- Add badges to readmes ([e377889](https://github.com/ntucker/anansi/commit/e3778896d0e3f24a7ba4f35592b1de2e51273c85))

### [1.0.39](https://github.com/ntucker/anansi/compare/@anansi/generator-js@1.0.38...@anansi/generator-js@1.0.39) (2020-08-26)

### 💅 Enhancement

- Use latest rest-hooks ([963184f](https://github.com/ntucker/anansi/commit/963184f4170aaf3487049e73d090770f6b13c486))
- Use provided type defs for media files ([61fdf61](https://github.com/ntucker/anansi/commit/61fdf61be8e5f817affa62c721b1c6ec297a01d1))

### [1.0.38](https://github.com/ntucker/anansi/compare/@anansi/generator-js@1.0.37...@anansi/generator-js@1.0.38) (2020-08-26)

**Note:** Version bump only for package @anansi/generator-js

### [1.0.37](https://github.com/ntucker/anansi/compare/@anansi/generator-js@1.0.36...@anansi/generator-js@1.0.37) (2020-08-25)

**Note:** Version bump only for package @anansi/generator-js

### [1.0.36](https://github.com/ntucker/anansi/compare/@anansi/generator-js@1.0.35...@anansi/generator-js@1.0.36) (2020-08-25)

**Note:** Version bump only for package @anansi/generator-js

## <small>1.0.35 (2020-08-14)</small>

- fix: Copy new storybook config file location ([934224f](https://github.com/ntucker/anansi/commit/934224f))

## <small>1.0.34 (2020-08-14)</small>

- enhance: Upgrade to storybook 6 (major) ([da30bf7](https://github.com/ntucker/anansi/commit/da30bf7))
- pkg: Upgrade to latest rest-hooks 5 ([3906d30](https://github.com/ntucker/anansi/commit/3906d30))

### [1.0.33](https://github.com/ntucker/anansi/compare/@anansi/generator-js@1.0.32...@anansi/generator-js@1.0.33) (2020-08-08)

**Note:** Version bump only for package @anansi/generator-js

### [1.0.32](https://github.com/ntucker/anansi/compare/@anansi/generator-js@1.0.31...@anansi/generator-js@1.0.32) (2020-07-31)

### 🐛 Bug Fix

- Fix circleci config ([d94a557](https://github.com/ntucker/anansi/commit/d94a5571b827b12f5483e07db160e33f6f35d7a7))

### 🏠 Internal

- Bump internal packages ([f87eb44](https://github.com/ntucker/anansi/commit/f87eb44e59e1481ab8dd16c84d501b922071a919))

### [1.0.31](https://github.com/ntucker/anansi/compare/@anansi/generator-js@1.0.30...@anansi/generator-js@1.0.31) (2020-07-31)

### 📦 Package

- Upgrade babel to 7.11 ([9d8cd12](https://github.com/ntucker/anansi/commit/9d8cd124b7cd5d2f31bfda57dccae32bef46af1c))

### [1.0.30](https://github.com/ntucker/anansi/compare/@anansi/generator-js@1.0.29...@anansi/generator-js@1.0.30) (2020-07-18)

**Note:** Version bump only for package @anansi/generator-js

### [1.0.29](https://github.com/ntucker/anansi/compare/@anansi/generator-js@1.0.28...@anansi/generator-js@1.0.29) (2020-07-14)

### 💅 Enhancement

- Update rest-hooks integration to splash ([3e7bec8](https://github.com/ntucker/anansi/commit/3e7bec8b59483e91f6907d5ca2b83cbcab72eb65))

### [1.0.28](https://github.com/ntucker/anansi/compare/@anansi/generator-js@1.0.27...@anansi/generator-js@1.0.28) (2020-07-11)

**Note:** Version bump only for package @anansi/generator-js

### [1.0.27](https://github.com/ntucker/anansi/compare/@anansi/generator-js@1.0.26...@anansi/generator-js@1.0.27) (2020-07-11)

**Note:** Version bump only for package @anansi/generator-js

### [1.0.26](https://github.com/ntucker/anansi/compare/@anansi/generator-js@1.0.25...@anansi/generator-js@1.0.26) (2020-07-04)

### 🏠 Internal

- Don't commit package-lock.json ([35ac23f](https://github.com/ntucker/anansi/commit/35ac23f9d09ff49e583f6a88ce372ee0e1b02adf))

### [1.0.25](https://github.com/ntucker/anansi/compare/@anansi/generator-js@1.0.24...@anansi/generator-js@1.0.25) (2020-07-03)

### 💅 Enhancement

- Improve eslint config env ([9bd9bbe](https://github.com/ntucker/anansi/commit/9bd9bbef848e14b0d1f46c3dfe8d78bc86224292))

### 📦 Package

- Upgrade yeoman, gulp-prettier, ejs, @babel/core ([c96ce9f](https://github.com/ntucker/anansi/commit/c96ce9fbed181ef8e7fbc7d76ea2842a393547ce))

### [1.0.24](https://github.com/ntucker/anansi/compare/@anansi/generator-js@1.0.23...@anansi/generator-js@1.0.24) (2020-07-01)

### 🐛 Bug Fix

- Add sassResources to template ([9a90048](https://github.com/ntucker/anansi/commit/9a9004880349c73c106f81c8318bf283b8c27ed2))

### [1.0.23](https://github.com/ntucker/anansi/compare/@anansi/generator-js@1.0.22...@anansi/generator-js@1.0.23) (2020-07-01)

**Note:** Version bump only for package @anansi/generator-js

### [1.0.22](https://github.com/ntucker/anansi/compare/@anansi/generator-js@1.0.21...@anansi/generator-js@1.0.22) (2020-07-01)

**Note:** Version bump only for package @anansi/generator-js

### [1.0.21](https://github.com/ntucker/anansi/compare/@anansi/generator-js@1.0.20...@anansi/generator-js@1.0.21) (2020-06-28)

**Note:** Version bump only for package @anansi/generator-js

### [1.0.20](https://github.com/ntucker/anansi/compare/@anansi/generator-js@1.0.19...@anansi/generator-js@1.0.20) (2020-05-28)

**Note:** Version bump only for package @anansi/generator-js

### [1.0.19](https://github.com/ntucker/anansi/compare/@anansi/generator-js@1.0.18...@anansi/generator-js@1.0.19) (2020-05-25)

**Note:** Version bump only for package @anansi/generator-js

### [1.0.18](https://github.com/ntucker/anansi/compare/@anansi/generator-js@1.0.17...@anansi/generator-js@1.0.18) (2020-05-25)

**Note:** Version bump only for package @anansi/generator-js

### [1.0.17](https://github.com/ntucker/anansi/compare/@anansi/generator-js@1.0.16...@anansi/generator-js@1.0.17) (2020-05-25)

### 🐛 Bug Fix

- Update React APIs for latest experimental release ([bcbf8ee](https://github.com/ntucker/anansi/commit/bcbf8ee8a43bad9e6016a6a80eeb1a3d6acc0d0d))

### [1.0.16](https://github.com/ntucker/anansi/compare/@anansi/generator-js@1.0.15...@anansi/generator-js@1.0.16) (2020-05-13)

**Note:** Version bump only for package @anansi/generator-js

### [1.0.15](https://github.com/ntucker/anansi/compare/@anansi/generator-js@1.0.14...@anansi/generator-js@1.0.15) (2020-05-11)

### 🐛 Bug Fix

- Security vuln package updates ([#35](https://github.com/ntucker/anansi/issues/35)) ([ce15d09](https://github.com/ntucker/anansi/commit/ce15d09f7c16ce06c0e9d84cd9a8311e55ccdc81))

### [1.0.14](https://github.com/ntucker/anansi/compare/@anansi/generator-js@1.0.13...@anansi/generator-js@1.0.14) (2020-05-02)

**Note:** Version bump only for package @anansi/generator-js

### [1.0.13](https://github.com/ntucker/anansi/compare/@anansi/generator-js@1.0.12...@anansi/generator-js@1.0.13) (2020-04-20)

### 🐛 Bug Fix

- Webpack generator yarn run v1.22.0 ([ebbd288](https://github.com/ntucker/anansi/commit/ebbd28877d65f2c72b01ad5933d7060925c6ef7b))

### [1.0.12](https://github.com/ntucker/anansi/compare/@anansi/generator-js@1.0.11...@anansi/generator-js@1.0.12) (2020-04-19)

**Note:** Version bump only for package @anansi/generator-js

### [1.0.11](https://github.com/ntucker/anansi/compare/@anansi/generator-js@1.0.10...@anansi/generator-js@1.0.11) (2020-04-09)

### 📦 Package

- Bump plugin-transform-typescript, preset-react ([6ae906c](https://github.com/ntucker/anansi/commit/6ae906c747e0f011ea776f1699e61c4c6e907c44))

### [1.0.10](https://github.com/ntucker/anansi/compare/@anansi/generator-js@1.0.9...@anansi/generator-js@1.0.10) (2020-03-22)

**Note:** Version bump only for package @anansi/generator-js

### [1.0.9](https://github.com/ntucker/anansi/compare/@anansi/generator-js@1.0.8...@anansi/generator-js@1.0.9) (2020-03-22)

**Note:** Version bump only for package @anansi/generator-js

### [1.0.8](https://github.com/ntucker/anansi/compare/@anansi/generator-js@1.0.7...@anansi/generator-js@1.0.8) (2020-03-14)

**Note:** Version bump only for package @anansi/generator-js

### [1.0.7](https://github.com/ntucker/anansi/compare/@anansi/generator-js@1.0.6...@anansi/generator-js@1.0.7) (2020-03-08)

### 📦 Package

- Babel typescript, preset-env ([ec8adcf](https://github.com/ntucker/anansi/commit/ec8adcf96a5001ea734e906d42eb47c6369caaac))
- Upgrade to antd 4 ([#30](https://github.com/ntucker/anansi/issues/30)) ([8f78ad1](https://github.com/ntucker/anansi/commit/8f78ad117fb9bf6d76b1915aa702c539caae420c))

### 📝 Documentation

- Add more keywords ([2a080e5](https://github.com/ntucker/anansi/commit/2a080e5ff3b2498297afd2603a51a8700a2e8100))

### [1.0.6](https://github.com/ntucker/anansi/compare/@anansi/generator-js@1.0.5...@anansi/generator-js@1.0.6) (2020-02-19)

### 🐛 Bug Fix

- Use same prettier config for format stream as written to disk ([c37795b](https://github.com/ntucker/anansi/commit/c37795b8ee0cbc549aea2bdf709f02b5655e7b01))

### [1.0.5](https://github.com/ntucker/anansi/compare/@anansi/generator-js@1.0.4...@anansi/generator-js@1.0.5) (2020-02-19)

### 🐛 Bug Fix

- Don't build stories types ([47c9202](https://github.com/ntucker/anansi/commit/47c9202950bdef5b20f3ad3a0d5730d2b5f2bd80))

### [1.0.4](https://github.com/ntucker/anansi/compare/@anansi/generator-js@1.0.3...@anansi/generator-js@1.0.4) (2020-02-19)

### 📝 Documentation

- Fix generator-js homepage link ([0aa7686](https://github.com/ntucker/anansi/commit/0aa76860c0dc8b4d88d78817cd5dd8ab9db8f1e1))

### [1.0.3](https://github.com/ntucker/anansi/compare/@anansi/generator-js@1.0.2...@anansi/generator-js@1.0.3) (2020-02-19)

### 🐛 Bug Fix

- Add back files list in library package.json template ([a401d10](https://github.com/ntucker/anansi/commit/a401d10704fb791939f9bd9e60b168d61f149c65))

### [1.0.2](https://github.com/ntucker/anansi/compare/@anansi/generator-js@1.0.1...@anansi/generator-js@1.0.2) (2020-02-19)

### 🐛 Bug Fix

- Include all template files in npm package ([#29](https://github.com/ntucker/anansi/issues/29)) ([da250a5](https://github.com/ntucker/anansi/commit/da250a5f744fba3bad958cb30ee4711357e5a7fd))

### [1.0.1](https://github.com/ntucker/anansi/compare/@anansi/generator-js@1.0.0...@anansi/generator-js@1.0.1) (2020-02-17)

### 💅 Enhancement

- More comprehensive vscode settings ([01ef7d7](https://github.com/ntucker/anansi/commit/01ef7d7964f68cf6f0bd3cde3c2524a9b1463d00))
- Prettier template files on write ([#27](https://github.com/ntucker/anansi/issues/27)) ([74c7e4e](https://github.com/ntucker/anansi/commit/74c7e4ea4678abf55dc187133bd94e21f05c5d92))

### 🐛 Bug Fix

- Format src templates correctly ([99fb7ae](https://github.com/ntucker/anansi/commit/99fb7ae47846d0888634c8806b9d9c8ff196cd87))

### 🏠 Internal

- Update linting configs ([df4447e](https://github.com/ntucker/anansi/commit/df4447eed9401b7d01361c80bcd13cc4fc49f7a1))

## [1.0.0](https://github.com/ntucker/anansi/compare/@anansi/generator-js@0.1.7...@anansi/generator-js@1.0.0) (2020-02-16)

### ⚠ 💥 BREAKING CHANGES

- Requires TypeScript 3.8

### 🚀 Features

- Support 'export * as' with TypeScript ([f3d40c8](https://github.com/ntucker/anansi/commit/f3d40c8675162497f048c6e3d60e6023703e6fbc))

### 💅 Enhancement

- Remove type-aware config for eslint ([ff4a375](https://github.com/ntucker/anansi/commit/ff4a37519320e27cf16e81f85369a1f1ae36384d))

### 🐛 Bug Fix

- Include needed peerdeps from eslint-plugin ([#26](https://github.com/ntucker/anansi/issues/26)) ([ef1ef77](https://github.com/ntucker/anansi/commit/ef1ef779fd1c12939bf5b381e6835a9fbc46790e))

### [0.1.7](https://github.com/ntucker/anansi/compare/@anansi/generator-js@0.1.6...@anansi/generator-js@0.1.7) (2020-01-29)

**Note:** Version bump only for package @anansi/generator-js

### [0.1.6](https://github.com/ntucker/anansi/compare/@anansi/generator-js@0.1.5...@anansi/generator-js@0.1.6) (2020-01-27)

### 🐛 Bug Fix

- Install peerdeps for lint plugin ([1e4157c](https://github.com/ntucker/anansi/commit/1e4157cbda7e1309c1c7f8e50b1c2101404667ec))

### [0.1.5](https://github.com/ntucker/anansi/compare/@anansi/generator-js@0.1.4...@anansi/generator-js@0.1.5) (2020-01-22)

### 🐛 Bug Fix

- Include all library generator templates ([d35d54e](https://github.com/ntucker/anansi/commit/d35d54e7cd73bbe27768606c940168c3bcca6c22))

### [0.1.4](https://github.com/ntucker/anansi/compare/@anansi/generator-js@0.1.3...@anansi/generator-js@0.1.4) (2020-01-22)

### 🐛 Bug Fix

- Build .gitignore for library generator as template ([bf4fb69](https://github.com/ntucker/anansi/commit/bf4fb697457409d3944d9651d3612248d73476b8))

### [0.1.3](https://github.com/ntucker/anansi/compare/@anansi/generator-js@0.1.2...@anansi/generator-js@0.1.3) (2020-01-14)

### 🐛 Bug Fix

- Generate applications without any features won't crash ([3b2ed86](https://github.com/ntucker/anansi/commit/3b2ed86343f255fc025b7df7a9199b1d05466dc5))

### [0.1.2](https://github.com/ntucker/anansi/compare/@anansi/generator-js@0.1.1...@anansi/generator-js@0.1.2) (2020-01-13)

### 🐛 Bug Fix

- Include all template files ([#23](https://github.com/ntucker/anansi/issues/23)) ([f356b74](https://github.com/ntucker/anansi/commit/f356b74eb2ad387a39ba1a0b811ab0c45f49e909))

### [0.1.1](https://github.com/ntucker/anansi/compare/@anansi/generator-js@0.1.0...@anansi/generator-js@0.1.1) (2020-01-13)

### 📝 Documentation

- Update author links in readme ([b2a6330](https://github.com/ntucker/anansi/commit/b2a6330c84de4cbd72b3b264b5dbd2b2e45af385))

## [0.1.0] (2020-01-07)

### 🚀 Features

- Add CLI to generate new projects ([#21](https://github.com/ntucker/anansi/issues/21)) ([9da4c8f](https://github.com/ntucker/anansi/commit/9da4c8fbeafdbc2363c7a63738ffc26343927d2d))
