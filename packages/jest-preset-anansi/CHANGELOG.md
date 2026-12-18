# Change Log

## 0.12.4

### Patch Changes

- Updated dependencies [[`27cfa72`](https://github.com/ntucker/anansi/commit/27cfa72f8111eb86ec545ddaeeda9439918f731f)]:
  - @anansi/ts-utils@0.4.0

## 0.12.3

### Patch Changes

- [#3257](https://github.com/ntucker/anansi/pull/3257) [`e9f33e5`](https://github.com/ntucker/anansi/commit/e9f33e51f76e024e6c6c33607ad5af494bacc1d3) Thanks [@renovate](https://github.com/apps/renovate)! - Update `ts-jest` to ^29.4.15

## 0.12.2

### Patch Changes

- [#3242](https://github.com/ntucker/anansi/pull/3242) [`d5aef19`](https://github.com/ntucker/anansi/commit/d5aef19b7cd415760469bf26fcb9bc8a0702f40b) Thanks [@renovate](https://github.com/apps/renovate)! - Update `@types/node` to ^26.6.6
  Update `commander` to ^15.1.0
  Update `globals` to ^17.14.0
  Update `semver` to ^7.8.6

## 0.12.1

### Patch Changes

- [#3202](https://github.com/ntucker/anansi/pull/3202) [`e5eebb2`](https://github.com/ntucker/anansi/commit/e5eebb215990c2445b91e6adcb3af60f07768aeb) - Yarn PnP installs can load these presets. The ESLint plugin passes import resolvers by path, the Jest preset uses Jest's resolver and declares `core-js` and `jest-util`, and the webpack node target externalizes the package's own declared dependencies ([#3197](https://github.com/ntucker/anansi/issues/3197)).

## [0.12.0](https://github.com/ntucker/anansi/compare/%40anansi%2Fjest-preset%400.11.34...%40anansi%2Fjest-preset%400.12.0) (2026-10-13)

### ⚠ 💥 BREAKING CHANGES

- Remove the `minify` option and `babel-minify` peer; it
  did not work with Babel 8 (or as a preset at all). Minify with your bundler.
- Requires babel 8

### 🚀 Features

- **cli:** add `anansi guide` to teach agents how to use anansi ([#3132](https://github.com/ntucker/anansi/issues/3132)) ([cfaeb16](https://github.com/ntucker/anansi/commit/cfaeb160ddc285bd8190db8a37373e65c2fa69c0)), references [#3133](https://github.com/ntucker/anansi/issues/3133)

### 💅 Enhancement

- Run tsc on TypeScript 7, keep the 6.0 API for tooling ([#3168](https://github.com/ntucker/anansi/issues/3168)) ([0ddd6e7](https://github.com/ntucker/anansi/commit/0ddd6e77a071803addb3fc4e0bb007729e649f70))

### 🐛 Bug Fix

- Close Babel 8 migration gaps in @anansi/babel-preset ([#3149](https://github.com/ntucker/anansi/issues/3149)) ([afbc0d2](https://github.com/ntucker/anansi/commit/afbc0d20b589141fafd5b1eb2a6c49067a62b3b1))

### 📦 Package

- Update `@types/node` to v26 ([#3186](https://github.com/ntucker/anansi/issues/3186)) ([fcce541](https://github.com/ntucker/anansi/commit/fcce541585ccdd0eca385e9d4808342db721f9d9))
- Update all non-major dependencies ([#3152](https://github.com/ntucker/anansi/issues/3152)) ([8d1ab90](https://github.com/ntucker/anansi/commit/8d1ab906bbb7fa5095295dc03507fa8c28b51029))
- Update babel packages (major) ([#3084](https://github.com/ntucker/anansi/issues/3084)) ([2aa8a8f](https://github.com/ntucker/anansi/commit/2aa8a8f50dfcc071ac38d7ad5a1095056e4c5ecb))
- Update JS test packages ([#3151](https://github.com/ntucker/anansi/issues/3151)) ([99a5372](https://github.com/ntucker/anansi/commit/99a53728b5329f184c6f1bfd1b6c897e326860ac))
- Update linaria packages (major) ([#3169](https://github.com/ntucker/anansi/issues/3169)) ([e57d0b2](https://github.com/ntucker/anansi/commit/e57d0b2cdcfd9fef1e0af73031747a623d7c42eb))

## [0.11.34](/github.com/ntucker/anansi/compare/@anansi/jest-preset@0.11.33...@anansi/jest-preset@0.11.34) (2026-06-21)

### 📦 Package

- Update all non-major dependencies ([#3077](/github.com/ntucker/anansi/issues/3077)) ([2022d8e](/github.com/ntucker/anansi/commit/2022d8eb66c9cd001ae34a0534cc7ddf7af2b071))
- Update JS test packages ([#3073](/github.com/ntucker/anansi/issues/3073)) ([6215dc4](/github.com/ntucker/anansi/commit/6215dc4f73d68885e2aab5c764b6719de9d4dd04))
- Update JS test packages to v30.4.1 ([#3054](/github.com/ntucker/anansi/issues/3054)) ([b326067](/github.com/ntucker/anansi/commit/b32606720e5312234959644d5e5d682b9aaa29dd))

## [0.11.33](/github.com/ntucker/anansi/compare/@anansi/jest-preset@0.11.32...@anansi/jest-preset@0.11.33) (2026-05-03)

### 📦 Package

- Update `typescript` to v6 ([#3010](/github.com/ntucker/anansi/issues/3010)) ([4658545](/github.com/ntucker/anansi/commit/465854593db82fbbccbbad8158e35dcd202bfc1b))

## [0.11.32](/github.com/ntucker/anansi/compare/@anansi/jest-preset@0.11.31...@anansi/jest-preset@0.11.32) (2026-04-10)

### 📦 Package

- Update `ts-jest` to ^29.4.9 ([#3023](/github.com/ntucker/anansi/issues/3023)) ([a0c2a47](/github.com/ntucker/anansi/commit/a0c2a47059684777cad07441dda2402a7c73d9e2))

## [0.11.31](/github.com/ntucker/anansi/compare/@anansi/jest-preset@0.11.30...@anansi/jest-preset@0.11.31) (2026-03-11)

### 📦 Package

- Update JS test packages to v30.3.0 ([#2997](/github.com/ntucker/anansi/issues/2997)) ([b1d289f](/github.com/ntucker/anansi/commit/b1d289f051a6890c2b773d9cf06fbb294be075f0))

## [0.11.30](/github.com/ntucker/anansi/compare/@anansi/jest-preset@0.11.29...@anansi/jest-preset@0.11.30) (2026-02-13)

### 📦 Package

- Update all non-major dependencies ([#2972](/github.com/ntucker/anansi/issues/2972)) ([e5d8b15](/github.com/ntucker/anansi/commit/e5d8b15ab5f4504487b59c3c87bd3302ae3c9869))

## [0.11.29](/github.com/ntucker/anansi/compare/@anansi/jest-preset@0.11.28...@anansi/jest-preset@0.11.29) (2025-12-07)

### 📦 Package

- Yarn warnings about transitive deps ([6dc69af](/github.com/ntucker/anansi/commit/6dc69af79814340e7a286787238e16bcae274d12))

## [0.11.28](/github.com/ntucker/anansi/compare/@anansi/jest-preset@0.11.27...@anansi/jest-preset@0.11.28) (2025-12-03)

### 📦 Package

- Update `ts-jest` to ^29.4.6 ([#2891](/github.com/ntucker/anansi/issues/2891)) ([b08d0e9](/github.com/ntucker/anansi/commit/b08d0e96186cf55befba777e1d5c1aea9bb10359))

## [0.11.27](/github.com/ntucker/anansi/compare/@anansi/jest-preset@0.11.26...@anansi/jest-preset@0.11.27) (2025-11-29)

### 📦 Package

- Update validation packages ([#2884](/github.com/ntucker/anansi/issues/2884)) ([aa67942](/github.com/ntucker/anansi/commit/aa6794216a798016ad725412b7f82906886ac4c3))

## [0.11.26](/github.com/ntucker/anansi/compare/@anansi/jest-preset@0.11.25...@anansi/jest-preset@0.11.26) (2025-10-14)

### 📦 Package

- Update `ts-jest` to ^29.4.5 ([#2842](/github.com/ntucker/anansi/issues/2842)) ([530b2ce](/github.com/ntucker/anansi/commit/530b2ce63a7e0c414ba264de30d6d3cc6bacc062))
- Update all non-major dependencies ([#2844](/github.com/ntucker/anansi/issues/2844)) ([389f248](/github.com/ntucker/anansi/commit/389f24899771ecd1b486c2fb8fc6452fe7e50777))

## [0.11.25](/github.com/ntucker/anansi/compare/@anansi/jest-preset@0.11.24...@anansi/jest-preset@0.11.25) (2025-10-02)

### 📦 Package

- Update JS test packages ([#2836](/github.com/ntucker/anansi/issues/2836)) ([b04b306](/github.com/ntucker/anansi/commit/b04b306ffcdd6c5dd6abbbb9301f0dcfb03a0e38))

## [0.11.24](/github.com/ntucker/anansi/compare/@anansi/jest-preset@0.11.23...@anansi/jest-preset@0.11.24) (2025-09-06)

### 📦 Package

- Update JS test packages to ^30.1.2 ([#2821](/github.com/ntucker/anansi/issues/2821)) ([b96ebf4](/github.com/ntucker/anansi/commit/b96ebf483bf85c854b84124eba55ae1c6ee65722))

## [0.11.23](/github.com/ntucker/anansi/compare/@anansi/jest-preset@0.11.22...@anansi/jest-preset@0.11.23) (2025-08-09)

### 📦 Package

- Update `ts-jest` to ^29.4.1 ([#2809](/github.com/ntucker/anansi/issues/2809)) ([91ede8e](/github.com/ntucker/anansi/commit/91ede8e359301eabcbe83022957ad3e2acfd7590))

## [0.11.22](/github.com/ntucker/anansi/compare/@anansi/jest-preset@0.11.21...@anansi/jest-preset@0.11.22) (2025-07-22)

### 📦 Package

- Update JS test packages to ^30.0.5 ([#2797](/github.com/ntucker/anansi/issues/2797)) ([9558a5f](/github.com/ntucker/anansi/commit/9558a5f866507c86ec0d87c0b5733164c2ece0cc))

## [0.11.21](/github.com/ntucker/anansi/compare/@anansi/jest-preset@0.11.20...@anansi/jest-preset@0.11.21) (2025-07-03)

### 📦 Package

- Update JS test packages to ^30.0.4 ([#2787](/github.com/ntucker/anansi/issues/2787)) ([76aa06e](/github.com/ntucker/anansi/commit/76aa06e542ba77ccb1960331ba77916b27660d73))

## [0.11.20](/github.com/ntucker/anansi/compare/@anansi/jest-preset@0.11.19...@anansi/jest-preset@0.11.20) (2025-06-26)

### 📦 Package

- Update `@types/node` to v24 ([#2773](/github.com/ntucker/anansi/issues/2773)) ([a3b5913](/github.com/ntucker/anansi/commit/a3b5913f9aca95f41fbe31e9b2cfb41e2f4244aa))
- Update JS test packages ([#2777](/github.com/ntucker/anansi/issues/2777)) ([c0b4e02](/github.com/ntucker/anansi/commit/c0b4e028a84a52dac5bcbce0b5051932c76be592))
- Update JS test packages to v30 ([#2771](/github.com/ntucker/anansi/issues/2771)) ([a646f0f](/github.com/ntucker/anansi/commit/a646f0fa98d13c562b73c77f8bc380a75e0bee22))

## [0.11.19](/github.com/ntucker/anansi/compare/@anansi/jest-preset@0.11.18...@anansi/jest-preset@0.11.19) (2025-05-27)

### 📦 Package

- Update `ts-jest` to ^29.3.4 ([#2760](/github.com/ntucker/anansi/issues/2760)) ([df0b18b](/github.com/ntucker/anansi/commit/df0b18b2264f10147107e169bdef07591dd68d5e))

### [0.11.18](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.11.17...@anansi/jest-preset@0.11.18) (2025-05-14)

### 📦 Package

- Update `ts-jest` to ^29.3.3 ([#2746](https://github.com/ntucker/anansi/issues/2746)) ([dadaffb](https://github.com/ntucker/anansi/commit/dadaffbf56508b263316bc7288951b6001a62490))
- Update all non-major dependencies ([#2745](https://github.com/ntucker/anansi/issues/2745)) ([f8d770c](https://github.com/ntucker/anansi/commit/f8d770c91bfdd16e4769b728bcea70c7a25165dc))

### [0.11.17](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.11.16...@anansi/jest-preset@0.11.17) (2025-04-23)

### 📦 Package

- Update `ts-jest` to ^29.3.2 ([#2736](https://github.com/ntucker/anansi/issues/2736)) ([561945a](https://github.com/ntucker/anansi/commit/561945aa8f3c5bbbe8ff5abdc936bb8922e2bb57))

### [0.11.16](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.11.15...@anansi/jest-preset@0.11.16) (2025-04-05)

### 📦 Package

- Update JS test packages ([#2724](https://github.com/ntucker/anansi/issues/2724)) ([16f74ff](https://github.com/ntucker/anansi/commit/16f74ff2b480f1569570c71361b8444224a4dd9f))

### [0.11.15](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.11.14...@anansi/jest-preset@0.11.15) (2025-03-24)

### 📦 Package

- Update `ts-jest` to ^29.3.0 ([#2709](https://github.com/ntucker/anansi/issues/2709)) ([ef5f9cc](https://github.com/ntucker/anansi/commit/ef5f9ccd5231021cad0716296fed9a20b758f92c))

### [0.11.14](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.11.13...@anansi/jest-preset@0.11.14) (2025-02-23)

### 📦 Package

- Update `ts-jest` to ^29.2.6 ([#2665](https://github.com/ntucker/anansi/issues/2665)) ([c103adf](https://github.com/ntucker/anansi/commit/c103adfca5094c15d14b2350e8d74e236ba20e1a))

### [0.11.13](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.11.12...@anansi/jest-preset@0.11.13) (2025-02-16)

### 💅 Enhancement

- Update build with core-js-pure ([ad8d283](https://github.com/ntucker/anansi/commit/ad8d283bd4f64bac59f0b6595ac2a1d4d34ef256))

### [0.11.12](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.11.11...@anansi/jest-preset@0.11.12) (2025-02-09)

### 📦 Package

- Update all non-major dependencies ([#2644](https://github.com/ntucker/anansi/issues/2644)) ([ccf8dce](https://github.com/ntucker/anansi/commit/ccf8dce61cdac452a4b2124dabd95577a1bdab14))
- Update all non-major dependencies ([#2650](https://github.com/ntucker/anansi/issues/2650)) ([ccda187](https://github.com/ntucker/anansi/commit/ccda187cc731e718450e70b999e344c50d2a4696))

### [0.11.11](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.11.10...@anansi/jest-preset@0.11.11) (2025-01-25)

### 💅 Enhancement

- Do not pollute with polyfills ([22c9bf8](https://github.com/ntucker/anansi/commit/22c9bf83d4058db360a21c2c7156903efe762788))

### [0.11.10](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.11.9...@anansi/jest-preset@0.11.10) (2024-12-29)

### 📦 Package

- Update all non-major dependencies ([#2617](https://github.com/ntucker/anansi/issues/2617)) ([102b68c](https://github.com/ntucker/anansi/commit/102b68cd1b7e6760100e4db24df2b3a713ca5bbb))

### [0.11.9](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.11.8...@anansi/jest-preset@0.11.9) (2024-12-25)

### 📦 Package

- Add missing @babel/runtime dep for pnp ([8326289](https://github.com/ntucker/anansi/commit/8326289314023660212a0fc2c25b9d0cd111459e))

### [0.11.8](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.11.7...@anansi/jest-preset@0.11.8) (2024-09-06)

### 💅 Enhancement

- Support latest eslint ([58c84cd](https://github.com/ntucker/anansi/commit/58c84cd0e1d0f960411cc358261f51855dd7975d))

### [0.11.7](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.11.6...@anansi/jest-preset@0.11.7) (2024-08-24)

### 📦 Package

- Update `ts-jest` to ^29.2.5 ([#2501](https://github.com/ntucker/anansi/issues/2501)) ([4073f3a](https://github.com/ntucker/anansi/commit/4073f3ac810f4ce3577e62a2b39e38df01e812e8))

### [0.11.6](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.11.5...@anansi/jest-preset@0.11.6) (2024-08-05)

### 📦 Package

- Update `ts-jest` to ^29.2.4 ([#2484](https://github.com/ntucker/anansi/issues/2484)) ([17018b3](https://github.com/ntucker/anansi/commit/17018b31fa738c0421aca622f4cdd69cf5896794))

### [0.11.5](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.11.4...@anansi/jest-preset@0.11.5) (2024-07-28)

### 💅 Enhancement

- Move css-module mocking to not depend on external library ([6fefa9e](https://github.com/ntucker/anansi/commit/6fefa9ea566d3973d2e3921d9aaa6de6b6c25f1c))

### 🐛 Bug Fix

- import * as styles for css modules ([3cd0a1d](https://github.com/ntucker/anansi/commit/3cd0a1dc857d16b22984fef79f2ee036fed19a25))

### 📦 Package

- Update `@types/node` to v22 ([#2476](https://github.com/ntucker/anansi/issues/2476)) ([a52bfad](https://github.com/ntucker/anansi/commit/a52bfad6714d94e3b4ef327ac072fbcb386ee63a))
- Update `ts-jest` to ^29.2.3 ([#2467](https://github.com/ntucker/anansi/issues/2467)) ([4329686](https://github.com/ntucker/anansi/commit/43296866114194a75961f5eeca77b8965789c611))
- Update all non-major dependencies ([#2462](https://github.com/ntucker/anansi/issues/2462)) ([3856d0f](https://github.com/ntucker/anansi/commit/3856d0f3ac35de3167a3f3bb6260ce06721507aa))

### [0.11.4](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.11.3...@anansi/jest-preset@0.11.4) (2024-07-13)

### 📦 Package

- Update `ts-jest` to ^29.2.2 ([#2457](https://github.com/ntucker/anansi/issues/2457)) ([3dd0b01](https://github.com/ntucker/anansi/commit/3dd0b01726625bffa72c48a05c6d7d7aed63c234))

### [0.11.3](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.11.2...@anansi/jest-preset@0.11.3) (2024-06-18)

### 📦 Package

- Update `ts-jest` to ^29.1.5 ([#2445](https://github.com/ntucker/anansi/issues/2445)) ([5ec29b7](https://github.com/ntucker/anansi/commit/5ec29b7f224f6eb6f464c3bbbc6bfd8dcf97a679))

### [0.11.2](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.11.1...@anansi/jest-preset@0.11.2) (2024-06-11)

### 📦 Package

- Update `ts-jest` to ^29.1.4 ([#2432](https://github.com/ntucker/anansi/issues/2432)) ([6a0edc5](https://github.com/ntucker/anansi/commit/6a0edc56d6947a5b419c304b66bd244af1be8338))

### [0.11.1](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.11.0...@anansi/jest-preset@0.11.1) (2024-05-25)

### 📦 Package

- Update all non-major dependencies ([#2406](https://github.com/ntucker/anansi/issues/2406)) ([c8ae650](https://github.com/ntucker/anansi/commit/c8ae650a7d32d5e91d10c7c75e5018de96e01a10))
- Update all non-major dependencies ([#2413](https://github.com/ntucker/anansi/issues/2413)) ([082aad1](https://github.com/ntucker/anansi/commit/082aad19ae056ca30444a0f2e8501b656ac3c3ac))
- Update JS test packages ([#2422](https://github.com/ntucker/anansi/issues/2422)) ([9732521](https://github.com/ntucker/anansi/commit/9732521adc82a6d801aa0340ebef7f50af69f9fd))

## [0.11.0](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.10.27...@anansi/jest-preset@0.11.0) (2024-04-16)

### 🚀 Features

- Add ANANSI_JEST_TYPECHECK option to jest ([4fed1c8](https://github.com/ntucker/anansi/commit/4fed1c889a084584e1e5e9d5f1e77dfe47531bd3))

### [0.10.27](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.10.26...@anansi/jest-preset@0.10.27) (2024-02-08)

### 📦 Package

- Update all non-major dependencies ([#2318](https://github.com/ntucker/anansi/issues/2318)) ([14161f3](https://github.com/ntucker/anansi/commit/14161f320e613dd718b976f97177a7ce9e7fd278))

### [0.10.26](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.10.25...@anansi/jest-preset@0.10.26) (2024-01-26)

### 📦 Package

- Update JS test packages ([#2299](https://github.com/ntucker/anansi/issues/2299)) ([e253670](https://github.com/ntucker/anansi/commit/e2536703fc994022ace5fc2ada2f73e6ae435153))

### [0.10.25](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.10.24...@anansi/jest-preset@0.10.25) (2024-01-19)

**Note:** Version bump only for package @anansi/jest-preset

### [0.10.24](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.10.23...@anansi/jest-preset@0.10.24) (2023-11-30)

### 📦 Package

- Update all non-major dependencies ([#2245](https://github.com/ntucker/anansi/issues/2245)) ([d1413a1](https://github.com/ntucker/anansi/commit/d1413a106fb9b5864b1ee8d173c7a6406f5cbe5d))

### [0.10.23](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.10.22...@anansi/jest-preset@0.10.23) (2023-11-10)

### 📦 Package

- Update all non-major dependencies ([#2225](https://github.com/ntucker/anansi/issues/2225)) ([3b68fbb](https://github.com/ntucker/anansi/commit/3b68fbbdde94619b814f4f5931b5851931997882))

### [0.10.22](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.10.21...@anansi/jest-preset@0.10.22) (2023-10-28)

### 📦 Package

- Update all non-major dependencies ([#2200](https://github.com/ntucker/anansi/issues/2200)) ([ad0ca8d](https://github.com/ntucker/anansi/commit/ad0ca8d65b4e90fc08d4e897093c1d5395690b7f))

### [0.10.21](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.10.20...@anansi/jest-preset@0.10.21) (2023-09-15)

### 📦 Package

- Update all non-major dependencies ([#2170](https://github.com/ntucker/anansi/issues/2170)) ([5fc80f3](https://github.com/ntucker/anansi/commit/5fc80f373ea5d88dbf300364ea95c9071bdfef39))
- Update JS test packages to ^29.7.0 ([#2164](https://github.com/ntucker/anansi/issues/2164)) ([017535c](https://github.com/ntucker/anansi/commit/017535cdf1b6d5ade3a33a434a06bf5364feb0d4))

### [0.10.20](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.10.19...@anansi/jest-preset@0.10.20) (2023-08-27)

### 📦 Package

- Update JS test packages ([#2141](https://github.com/ntucker/anansi/issues/2141)) ([953506d](https://github.com/ntucker/anansi/commit/953506d591852e9e5e7bf26166c8df7c4cf97778))

### [0.10.19](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.10.18...@anansi/jest-preset@0.10.19) (2023-07-29)

### 📦 Package

- Update JS test packages ([#2105](https://github.com/ntucker/anansi/issues/2105)) ([398c558](https://github.com/ntucker/anansi/commit/398c558a22ddf07ddb9ee3beb735038dd34bb43d))

### [0.10.18](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.10.17...@anansi/jest-preset@0.10.18) (2023-07-26)

### 📦 Package

- Update all non-major dependencies ([#2101](https://github.com/ntucker/anansi/issues/2101)) ([e95a1f2](https://github.com/ntucker/anansi/commit/e95a1f2606d58f73f3d712500042869514ca91fa))

### [0.10.17](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.10.16...@anansi/jest-preset@0.10.17) (2023-07-11)

### 📦 Package

- Update all non-major dependencies ([#2087](https://github.com/ntucker/anansi/issues/2087)) ([ef41e71](https://github.com/ntucker/anansi/commit/ef41e71d0dbbb98dedb6aecf04a7e25af2651215))

### [0.10.16](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.10.15...@anansi/jest-preset@0.10.16) (2023-07-06)

### 📦 Package

- Update all non-major dependencies ([#2079](https://github.com/ntucker/anansi/issues/2079)) ([8c3e824](https://github.com/ntucker/anansi/commit/8c3e824cdd26a002da6152827db982365118ed20))
- Update JS test packages ([#2072](https://github.com/ntucker/anansi/issues/2072)) ([ea239d9](https://github.com/ntucker/anansi/commit/ea239d9fc9c9fcf2a34916592456fe789a22ebc3))
- Update JS test packages to ^29.6.1 ([#2084](https://github.com/ntucker/anansi/issues/2084)) ([8e07d96](https://github.com/ntucker/anansi/commit/8e07d96df3d3d6a29d8f894235c79653967d2b8d))

### [0.10.15](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.10.14...@anansi/jest-preset@0.10.15) (2023-07-04)

### 📦 Package

- Update `cross-fetch` to v4 ([#2069](https://github.com/ntucker/anansi/issues/2069)) ([73a92b3](https://github.com/ntucker/anansi/commit/73a92b3468a9f3f55199e38f0001c916e62f3979))
- Update all non-major dependencies ([#2066](https://github.com/ntucker/anansi/issues/2066)) ([1bf7605](https://github.com/ntucker/anansi/commit/1bf7605e9976aeae7a1a908254df1e63d5da399b))

### [0.10.14](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.10.13...@anansi/jest-preset@0.10.14) (2023-06-29)

### 📦 Package

- Update all non-major dependencies ([#2063](https://github.com/ntucker/anansi/issues/2063)) ([eb8529b](https://github.com/ntucker/anansi/commit/eb8529b30decf543ec6f7a9f50607066d238baf4))

### [0.10.13](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.10.12...@anansi/jest-preset@0.10.13) (2023-06-18)

### 📦 Package

- Update all non-major dependencies ([#2053](https://github.com/ntucker/anansi/issues/2053)) ([2fa2d4f](https://github.com/ntucker/anansi/commit/2fa2d4f26925f45f8b035e98cb082491a0f11f7d))

### [0.10.12](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.10.11...@anansi/jest-preset@0.10.12) (2023-05-27)

### 📦 Package

- Update all non-major dependencies ([#2026](https://github.com/ntucker/anansi/issues/2026)) ([6ddba27](https://github.com/ntucker/anansi/commit/6ddba270f0dea0e8ecbc3b463bdc7438c8af1145))

### [0.10.11](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.10.10...@anansi/jest-preset@0.10.11) (2023-05-17)

### 📦 Package

- Update all non-major dependencies ([#2009](https://github.com/ntucker/anansi/issues/2009)) ([6effe5d](https://github.com/ntucker/anansi/commit/6effe5d94018dd840ca4401ef83fdc48f92368f0))

### [0.10.10](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.10.9...@anansi/jest-preset@0.10.10) (2023-05-07)

### 📦 Package

- Update `@types/node` to v20 ([#1994](https://github.com/ntucker/anansi/issues/1994)) ([379a614](https://github.com/ntucker/anansi/commit/379a61487a585c9618c80a6d436e581931040c7f))

### [0.10.9](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.10.8...@anansi/jest-preset@0.10.9) (2023-04-19)

### 📦 Package

- Update all non-major dependencies ([#1971](https://github.com/ntucker/anansi/issues/1971)) ([770166d](https://github.com/ntucker/anansi/commit/770166dc832cec4bb6beea5445176b29ecfb4536))

### [0.10.8](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.10.7...@anansi/jest-preset@0.10.8) (2023-04-11)

### 📦 Package

- Update all non-major dependencies ([#1955](https://github.com/ntucker/anansi/issues/1955)) ([66570ec](https://github.com/ntucker/anansi/commit/66570ec5f9236adb4d0c81c2d477bbfa1d1183ca))

### [0.10.7](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.10.6...@anansi/jest-preset@0.10.7) (2023-04-03)

### 📦 Package

- Update `ts-jest` to ^29.1.0 ([#1938](https://github.com/ntucker/anansi/issues/1938)) ([29d4f1a](https://github.com/ntucker/anansi/commit/29d4f1abffe6cb5c58e31865fc0aa8386561d9af))

### [0.10.6](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.10.5...@anansi/jest-preset@0.10.6) (2023-03-28)

**Note:** Version bump only for package @anansi/jest-preset

### [0.10.5](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.10.4...@anansi/jest-preset@0.10.5) (2023-03-27)

**Note:** Version bump only for package @anansi/jest-preset

### [0.10.4](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.10.3...@anansi/jest-preset@0.10.4) (2023-03-26)

### 📦 Package

- Add missing packages ([aee7ef8](https://github.com/ntucker/anansi/commit/aee7ef83a19e352ff7ee03cd89914810ebf1ed6f))

### [0.10.3](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.10.2...@anansi/jest-preset@0.10.3) (2023-03-24)

### 📦 Package

- Update all non-major dependencies ([#1913](https://github.com/ntucker/anansi/issues/1913)) ([ac1bfc0](https://github.com/ntucker/anansi/commit/ac1bfc09c229e48fdacd17c69456ea542d9d123a))

### [0.10.2](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.10.1...@anansi/jest-preset@0.10.2) (2023-03-18)

### 🐛 Bug Fix

- Setup script works with native and node env ([f579032](https://github.com/ntucker/anansi/commit/f5790325d664d7c3b0ee90e6eafe7923e1e998c1))

### [0.10.1](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.10.0...@anansi/jest-preset@0.10.1) (2023-03-18)

**Note:** Version bump only for package @anansi/jest-preset

## [0.10.0](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.9.0...@anansi/jest-preset@0.10.0) (2023-03-18)

### 🚀 Features

- Mock window.Worker ([3793b9c](https://github.com/ntucker/anansi/commit/3793b9c7745a345cc1c710c93237154e72a3a26a))

## [0.9.0](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.8.8...@anansi/jest-preset@0.9.0) (2023-03-15)

### 🚀 Features

- Support TypeScript 5.0 ([ee1ae7c](https://github.com/ntucker/anansi/commit/ee1ae7c533df43679da0ee17eef796ca9595b0b2))

### 📦 Package

- Update babel packages ([#1879](https://github.com/ntucker/anansi/issues/1879)) ([6edf54a](https://github.com/ntucker/anansi/commit/6edf54a08da22a5b092e162b2d5c6a057f7153b8))

### [0.8.8](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.8.7...@anansi/jest-preset@0.8.8) (2023-03-09)

### 📦 Package

- Update `rimraf` to v4.3.1 ([#1870](https://github.com/ntucker/anansi/issues/1870)) ([5dbf9b6](https://github.com/ntucker/anansi/commit/5dbf9b660e42b8105789722ac16ae8fb2f9dc023))
- Update all non-major dependencies ([#1874](https://github.com/ntucker/anansi/issues/1874)) ([42d2d5c](https://github.com/ntucker/anansi/commit/42d2d5c7ed2c73fe79ceabd9c140f25f56766c79))
- Update JS test packages to ^29.5.0 ([#1868](https://github.com/ntucker/anansi/issues/1868)) ([2f7ba87](https://github.com/ntucker/anansi/commit/2f7ba87312ed49a817f607020f48058b69b0ca4f))

### [0.8.7](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.8.6...@anansi/jest-preset@0.8.7) (2023-03-05)

### 📦 Package

- Update all non-major dependencies ([#1863](https://github.com/ntucker/anansi/issues/1863)) ([20a34cc](https://github.com/ntucker/anansi/commit/20a34cce18310ac3164d5fdc709367d798df71ab))
- Update all non-major dependencies ([#1865](https://github.com/ntucker/anansi/issues/1865)) ([6592098](https://github.com/ntucker/anansi/commit/6592098fce49bddd5585503a8e52b96cafd4d3cb))

### [0.8.6](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.8.5...@anansi/jest-preset@0.8.6) (2023-02-28)

**Note:** Version bump only for package @anansi/jest-preset

### [0.8.5](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.8.4...@anansi/jest-preset@0.8.5) (2023-02-28)

**Note:** Version bump only for package @anansi/jest-preset

### [0.8.4](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.8.3...@anansi/jest-preset@0.8.4) (2023-02-28)

**Note:** Version bump only for package @anansi/jest-preset

### [0.8.3](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.8.2...@anansi/jest-preset@0.8.3) (2023-02-26)

### 📦 Package

- Update babel packages ([#1852](https://github.com/ntucker/anansi/issues/1852)) ([cc5d1e5](https://github.com/ntucker/anansi/commit/cc5d1e5b6cca483a1681b844892b5d850669490e))
- Update JS test packages to ^29.4.3 ([#1854](https://github.com/ntucker/anansi/issues/1854)) ([088bc62](https://github.com/ntucker/anansi/commit/088bc6226301235fca3eed479569451feb8c70d1))

### [0.8.2](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.8.1...@anansi/jest-preset@0.8.2) (2023-02-09)

### 📦 Package

- Update JS test packages to ^29.4.2 ([#1842](https://github.com/ntucker/anansi/issues/1842)) ([2a8c989](https://github.com/ntucker/anansi/commit/2a8c989127268c46524558f4c69714df20d6ca58))

### [0.8.1](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.8.0...@anansi/jest-preset@0.8.1) (2023-01-29)

### 📦 Package

- Update all non-major dependencies ([#1831](https://github.com/ntucker/anansi/issues/1831)) ([0abe80e](https://github.com/ntucker/anansi/commit/0abe80ef359ee1ca4dd6760e9e39174541208c61))
- Update JS test packages ([#1827](https://github.com/ntucker/anansi/issues/1827)) ([b0eb13e](https://github.com/ntucker/anansi/commit/b0eb13efce78005fe179169d5e9e21d0e9d5bd57))

## [0.8.0](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.7.45...@anansi/jest-preset@0.8.0) (2023-01-22)

### 🚀 Features

- Support cjs files ([4ef2b29](https://github.com/ntucker/anansi/commit/4ef2b296b32af57440cc4c670128dc88f4a27dce))

### [0.7.45](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.7.44...@anansi/jest-preset@0.7.45) (2023-01-18)

### 📦 Package

- Update `rimraf` to v4 ([#1817](https://github.com/ntucker/anansi/issues/1817)) ([1de7e67](https://github.com/ntucker/anansi/commit/1de7e67da2669bfe09f1c7ef5cd1f884dcf6ef60))
- Update JS test packages ([#1812](https://github.com/ntucker/anansi/issues/1812)) ([9f55b79](https://github.com/ntucker/anansi/commit/9f55b7924396911c0a45830996a0211302dc61f3))
- Update linting packages ([#1811](https://github.com/ntucker/anansi/issues/1811)) ([51b95e6](https://github.com/ntucker/anansi/commit/51b95e64a755d64c6bc546602603f5a3fb175b59))

### [0.7.44](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.7.43...@anansi/jest-preset@0.7.44) (2023-01-05)

### 📦 Package

- Update `@babel/core` to v7.20.12 ([#1802](https://github.com/ntucker/anansi/issues/1802)) ([9074ddf](https://github.com/ntucker/anansi/commit/9074ddfad34ef219db99a29ed4941d4da56238c2))

### [0.7.43](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.7.42...@anansi/jest-preset@0.7.43) (2022-12-22)

### 📦 Package

- Update babel packages to v7.20.7 ([#1797](https://github.com/ntucker/anansi/issues/1797)) ([fb4e177](https://github.com/ntucker/anansi/commit/fb4e17750bb5cde5b5fb1a7cd8e7b3c508e9bda9))

### [0.7.42](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.7.41...@anansi/jest-preset@0.7.42) (2022-12-02)

**Note:** Version bump only for package @anansi/jest-preset

### [0.7.41](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.7.40...@anansi/jest-preset@0.7.41) (2022-12-02)

### 📦 Package

- Update babel packages to v7.20.5 ([#1776](https://github.com/ntucker/anansi/issues/1776)) ([a231b89](https://github.com/ntucker/anansi/commit/a231b891a77501717db2e0a3ad351d1d9ed55784))

### [0.7.40](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.7.39...@anansi/jest-preset@0.7.40) (2022-11-15)

### 📦 Package

- Update JS test packages ([#1756](https://github.com/ntucker/anansi/issues/1756)) ([9ad568e](https://github.com/ntucker/anansi/commit/9ad568e120fe663c0222bc4489d1252348c991a0))

### [0.7.39](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.7.38...@anansi/jest-preset@0.7.39) (2022-11-10)

### 📦 Package

- Update JS test packages to ^29.3.1 ([#1748](https://github.com/ntucker/anansi/issues/1748)) ([e9ba003](https://github.com/ntucker/anansi/commit/e9ba0034b4aa8e52b02a7f4d7637b21b8755cb1a))

### [0.7.38](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.7.37...@anansi/jest-preset@0.7.38) (2022-11-08)

### 📦 Package

- Update JS test packages to ^29.3.0 ([#1746](https://github.com/ntucker/anansi/issues/1746)) ([33a1331](https://github.com/ntucker/anansi/commit/33a1331bb1e595727fcaeaf7ac06b83122f34ca2))

### [0.7.37](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.7.36...@anansi/jest-preset@0.7.37) (2022-11-06)

### 📦 Package

- Update babel packages ([#1736](https://github.com/ntucker/anansi/issues/1736)) ([2ec01f5](https://github.com/ntucker/anansi/commit/2ec01f585dc90f5d366e7d1626a3f8b1cf7b752c))

### [0.7.36](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.7.35...@anansi/jest-preset@0.7.36) (2022-10-27)

**Note:** Version bump only for package @anansi/jest-preset

### [0.7.35](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.7.34...@anansi/jest-preset@0.7.35) (2022-10-26)

### 📦 Package

- Update JS test packages to ^29.2.2 ([#1721](https://github.com/ntucker/anansi/issues/1721)) ([9e90458](https://github.com/ntucker/anansi/commit/9e90458c041af252d170b77028628962fc7314a4))

### [0.7.34](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.7.33...@anansi/jest-preset@0.7.34) (2022-10-21)

### 📦 Package

- Update babel packages to v7.19.6 ([#1715](https://github.com/ntucker/anansi/issues/1715)) ([6be2305](https://github.com/ntucker/anansi/commit/6be2305008f4fd7d16dddc2f6b90b88f88372394))

### [0.7.33](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.7.32...@anansi/jest-preset@0.7.33) (2022-10-19)

### 📦 Package

- Update JS test packages ([#1712](https://github.com/ntucker/anansi/issues/1712)) ([4713fca](https://github.com/ntucker/anansi/commit/4713fcad5477ca82daedce1b0f951b4df4e5ae0b))

### [0.7.32](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.7.31...@anansi/jest-preset@0.7.32) (2022-10-15)

### 📦 Package

- Update JS test packages to ^29.2.0 ([#1699](https://github.com/ntucker/anansi/issues/1699)) ([04b985a](https://github.com/ntucker/anansi/commit/04b985a6d58d808f942355e409c38cd63c381c4b))

### [0.7.31](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.7.30...@anansi/jest-preset@0.7.31) (2022-10-10)

**Note:** Version bump only for package @anansi/jest-preset

### [0.7.30](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.7.29...@anansi/jest-preset@0.7.30) (2022-10-07)

### 📦 Package

- Update all non-major dependencies ([#1685](https://github.com/ntucker/anansi/issues/1685)) ([3ac2591](https://github.com/ntucker/anansi/commit/3ac2591d0cef167fd0a36d0c6d84c6c5d83462fb))

### [0.7.29](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.7.28...@anansi/jest-preset@0.7.29) (2022-09-30)

### 📦 Package

- Update JS test packages ([#1680](https://github.com/ntucker/anansi/issues/1680)) ([b4cf5e9](https://github.com/ntucker/anansi/commit/b4cf5e9ff6a5208ea7c841105a13317acaff2f82))

### [0.7.28](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.7.27...@anansi/jest-preset@0.7.28) (2022-09-29)

### 📦 Package

- Update babel packages ([#1673](https://github.com/ntucker/anansi/issues/1673)) ([75fe563](https://github.com/ntucker/anansi/commit/75fe563f44777a379845c85201c7d0ef663e940b))
- Update JS test packages ([#1677](https://github.com/ntucker/anansi/issues/1677)) ([f9cc893](https://github.com/ntucker/anansi/commit/f9cc893fb9a16f276f05967a6abaeebd9cdf3b8f))
- Update JS test packages ([#1678](https://github.com/ntucker/anansi/issues/1678)) ([fb50aaa](https://github.com/ntucker/anansi/commit/fb50aaa7922c312e47bf521703f8aa535bdb01de))

### [0.7.27](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.7.26...@anansi/jest-preset@0.7.27) (2022-09-25)

### 📦 Package

- Update JS test packages ([#1668](https://github.com/ntucker/anansi/issues/1668)) ([6573f99](https://github.com/ntucker/anansi/commit/6573f99746d1f57bc17752308c8ba86e9d71cc84))

### [0.7.26](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.7.25...@anansi/jest-preset@0.7.26) (2022-09-14)

### 📦 Package

- Update babel packages to v7.19.1 ([#1662](https://github.com/ntucker/anansi/issues/1662)) ([28c2a3f](https://github.com/ntucker/anansi/commit/28c2a3f10b72f3474092a8f2fa51318941336d5b))

### [0.7.25](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.7.24...@anansi/jest-preset@0.7.25) (2022-09-14)

### 📦 Package

- Update JS test packages ([#1652](https://github.com/ntucker/anansi/issues/1652)) ([14bffc4](https://github.com/ntucker/anansi/commit/14bffc43cc4dd455eead6b72853c4a9b56922e58))
- Update JS test packages ([#1660](https://github.com/ntucker/anansi/issues/1660)) ([41b0198](https://github.com/ntucker/anansi/commit/41b019888b17647b8f969698c0c2c2f1e1db20c9))

### [0.7.24](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.7.23...@anansi/jest-preset@0.7.24) (2022-09-09)

### 📦 Package

- Update `ts-jest` to v29 ([#1648](https://github.com/ntucker/anansi/issues/1648)) ([6ec86ea](https://github.com/ntucker/anansi/commit/6ec86ea3d9a90d6cefd3686535b1c4c0b07a2583))

### [0.7.23](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.7.22...@anansi/jest-preset@0.7.23) (2022-09-06)

### 📦 Package

- Update babel packages to v7.19.0 ([#1638](https://github.com/ntucker/anansi/issues/1638)) ([b7438d1](https://github.com/ntucker/anansi/commit/b7438d107b7785aad2f7a336a6121f7a78217b3b))
- Update JS test packages to ^29.0.2 ([#1640](https://github.com/ntucker/anansi/issues/1640)) ([102b01a](https://github.com/ntucker/anansi/commit/102b01a5c30b3df270e1b73062acaee2e9b1c774))

### [0.7.22](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.7.21...@anansi/jest-preset@0.7.22) (2022-08-31)

### 📦 Package

- Update JS test packages to ^29.0.1 ([#1634](https://github.com/ntucker/anansi/issues/1634)) ([8e91a00](https://github.com/ntucker/anansi/commit/8e91a00c968f677a6a1505ed4f7f7a15db288d81))

### [0.7.21](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.7.20...@anansi/jest-preset@0.7.21) (2022-08-25)

### 📦 Package

- Update `@babel/core` to v7.18.13 ([#1622](https://github.com/ntucker/anansi/issues/1622)) ([431a2b4](https://github.com/ntucker/anansi/commit/431a2b49453e8937c5f9e376a5f26395117a1d35))
- Update `babel-jest` to v29 ([#1628](https://github.com/ntucker/anansi/issues/1628)) ([5d389d0](https://github.com/ntucker/anansi/commit/5d389d0ac628ee2990311dd272ff70a45e9a59fd))
- Update JS test packages to v29 (major) ([#1629](https://github.com/ntucker/anansi/issues/1629)) ([d3598d6](https://github.com/ntucker/anansi/commit/d3598d652ab3070903cfbf6988b5dacf6a5943f6))

### [0.7.20](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.7.19...@anansi/jest-preset@0.7.20) (2022-08-21)

### 📦 Package

- Update JS test packages ([#1615](https://github.com/ntucker/anansi/issues/1615)) ([4a13b34](https://github.com/ntucker/anansi/commit/4a13b340d610cce350f733c7f5fee1774c932292))

### [0.7.19](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.7.18...@anansi/jest-preset@0.7.19) (2022-08-13)

### 📦 Package

- Pin dependencies ([#1608](https://github.com/ntucker/anansi/issues/1608)) ([42cd020](https://github.com/ntucker/anansi/commit/42cd020d19ada65f62db0c0f95041acbe0212a50))

### [0.7.18](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.7.17...@anansi/jest-preset@0.7.18) (2022-08-01)

### 📦 Package

- Update babel packages to v7.18.10 ([#1603](https://github.com/ntucker/anansi/issues/1603)) ([bbaa15c](https://github.com/ntucker/anansi/commit/bbaa15c9e9c1e07479568acfb8e91a6ec4692833))

### [0.7.17](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.7.16...@anansi/jest-preset@0.7.17) (2022-07-30)

**Note:** Version bump only for package @anansi/jest-preset

### [0.7.16](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.7.15...@anansi/jest-preset@0.7.16) (2022-07-26)

**Note:** Version bump only for package @anansi/jest-preset

### [0.7.15](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.7.14...@anansi/jest-preset@0.7.15) (2022-07-23)

### 📦 Package

- @svgr/webpack, sass, core-js-compat, ts-jest, rest-hooks ([#1588](https://github.com/ntucker/anansi/issues/1588)) ([2fb6d6a](https://github.com/ntucker/anansi/commit/2fb6d6ae39f547689e4d482d935bad06fb80124f))

### [0.7.14](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.7.13...@anansi/jest-preset@0.7.14) (2022-07-19)

### 📦 Package

- Update babel monorepo to v7.18.9 ([#1583](https://github.com/ntucker/anansi/issues/1583)) ([f49c211](https://github.com/ntucker/anansi/commit/f49c211c633b6bbabdf50e4c8dd62cfd13015e22))

### [0.7.13](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.7.12...@anansi/jest-preset@0.7.13) (2022-07-16)

### 📦 Package

- commander, postcss-loader, readable-stream, ts-jest ([#1581](https://github.com/ntucker/anansi/issues/1581)) ([02e7eb8](https://github.com/ntucker/anansi/commit/02e7eb876e14e8a9ec9d453d4d19e6b5a0c81bee))
- Update jest monorepo to ^28.1.3 ([#1579](https://github.com/ntucker/anansi/issues/1579)) ([67eb63f](https://github.com/ntucker/anansi/commit/67eb63f426580c74027114f33c5ebfa06c8a366b))

### [0.7.12](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.7.11...@anansi/jest-preset@0.7.12) (2022-07-08)

**Note:** Version bump only for package @anansi/jest-preset

### [0.7.11](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.7.10...@anansi/jest-preset@0.7.11) (2022-06-29)

### 📦 Package

- Update babel monorepo to v7.18.6 ([#1566](https://github.com/ntucker/anansi/issues/1566)) ([1634f13](https://github.com/ntucker/anansi/commit/1634f1358de98ba724433ffb462094ad17f88b72))
- Update jest monorepo to ^28.1.2 ([#1567](https://github.com/ntucker/anansi/issues/1567)) ([2e614b1](https://github.com/ntucker/anansi/commit/2e614b1bc54ade3cf78717e7d26d606f5e917888))

### [0.7.10](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.7.9...@anansi/jest-preset@0.7.10) (2022-06-23)

**Note:** Version bump only for package @anansi/jest-preset

### [0.7.9](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.7.8...@anansi/jest-preset@0.7.9) (2022-06-15)

### 📦 Package

- ts-jest, core-js ([#1547](https://github.com/ntucker/anansi/issues/1547)) ([5ce69db](https://github.com/ntucker/anansi/commit/5ce69db30109aece708e7be7c33c3d3b9e7c5f73))
- Update babel monorepo to v7.18.5 ([#1545](https://github.com/ntucker/anansi/issues/1545)) ([aaaa8bc](https://github.com/ntucker/anansi/commit/aaaa8bcaa4d9188e9671ee31dc09b7aa9e3ce988))

### [0.7.8](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.7.7...@anansi/jest-preset@0.7.8) (2022-06-09)

### 📦 Package

- linaria, postcss-preset-env, ts-jest ([#1532](https://github.com/ntucker/anansi/issues/1532)) ([9bc617f](https://github.com/ntucker/anansi/commit/9bc617f664a1217f6a1553e7dabc44706c013429))
- Update jest monorepo to ^28.1.1 ([#1534](https://github.com/ntucker/anansi/issues/1534)) ([b73dea2](https://github.com/ntucker/anansi/commit/b73dea2ee14f914bdbca189000265693d7fb112f))

### [0.7.7](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.7.6...@anansi/jest-preset@0.7.7) (2022-05-29)

**Note:** Version bump only for package @anansi/jest-preset

### [0.7.6](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.7.5...@anansi/jest-preset@0.7.6) (2022-05-28)

### 📦 Package

- Update all non-major dependencies ([#1518](https://github.com/ntucker/anansi/issues/1518)) ([3d196fe](https://github.com/ntucker/anansi/commit/3d196fe164b66bde1375442758d8a9952e6e8a53))
- Update babel monorepo to v7.18.2 ([#1520](https://github.com/ntucker/anansi/issues/1520)) ([e0fe514](https://github.com/ntucker/anansi/commit/e0fe5142b0c308aff24b86faef6d70084c80691f))

### [0.7.5](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.7.4...@anansi/jest-preset@0.7.5) (2022-05-24)

**Note:** Version bump only for package @anansi/jest-preset

### [0.7.4](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.7.3...@anansi/jest-preset@0.7.4) (2022-05-20)

### 📦 Package

- Update babel monorepo ([#1515](https://github.com/ntucker/anansi/issues/1515)) ([9d51b13](https://github.com/ntucker/anansi/commit/9d51b13218a67c17cfef56a1be88ac4af7933d03))

### [0.7.3](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.7.2...@anansi/jest-preset@0.7.3) (2022-05-18)

**Note:** Version bump only for package @anansi/jest-preset

### [0.7.2](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.7.1...@anansi/jest-preset@0.7.2) (2022-05-17)

### 📦 Package

- Update all non-major dependencies ([#1495](https://github.com/ntucker/anansi/issues/1495)) ([e1c7851](https://github.com/ntucker/anansi/commit/e1c7851312bc2b203a471f37056c2747987bdb77))
- Update babel monorepo to v7.17.12 ([#1505](https://github.com/ntucker/anansi/issues/1505)) ([cdf449c](https://github.com/ntucker/anansi/commit/cdf449c234da377c6968847a500ef77d7340c5bb))
- Update jest monorepo to ^28.1.0 ([#1493](https://github.com/ntucker/anansi/issues/1493)) ([7cc9df4](https://github.com/ntucker/anansi/commit/7cc9df4a439a0743bf243a5ad8393c62c067aa44))

### [0.7.1](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.7.0...@anansi/jest-preset@0.7.1) (2022-05-04)

### 📦 Package

- Update `ts-jest` to ^28.0.1 ([#1492](https://github.com/ntucker/anansi/issues/1492)) ([677ae8c](https://github.com/ntucker/anansi/commit/677ae8c6950af04806761205d0089789f8d78003))
- Update all non-major dependencies ([#1491](https://github.com/ntucker/anansi/issues/1491)) ([c15a3dd](https://github.com/ntucker/anansi/commit/c15a3dd616e9504cc68cdc299dde9ddabff3237a))

## [0.7.0](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.6.8...@anansi/jest-preset@0.7.0) (2022-04-30)

### ⚠ 💥 BREAKING CHANGES

- Requires TypeScript 4.3 and Jest 28

Co-authored-by: Renovate Bot <bot@renovateapp.com>
Co-authored-by: Nathaniel Tucker <me@ntucker.me>

### 🚀 Features

- Support mjs cjs extensions ([954628d](https://github.com/ntucker/anansi/commit/954628d3eea3ab7857e41d4d3fff1487d9326235))

### 📦 Package

- Update all non-major dependencies ([#1480](https://github.com/ntucker/anansi/issues/1480)) ([81a8df7](https://github.com/ntucker/anansi/commit/81a8df726666ea6d6ab83b0eac290d4eb650d24f))
- Update all non-major dependencies ([#1481](https://github.com/ntucker/anansi/issues/1481)) ([0debae7](https://github.com/ntucker/anansi/commit/0debae7a11cadc9acd4113603b829285cf5eb84a))
- Update all non-major dependencies ([#1489](https://github.com/ntucker/anansi/issues/1489)) ([5a35c99](https://github.com/ntucker/anansi/commit/5a35c99189ba3ee34a41ba83a6425231ad9ffa60))
- Update babel monorepo to v7.17.10 ([#1487](https://github.com/ntucker/anansi/issues/1487)) ([4cae6b5](https://github.com/ntucker/anansi/commit/4cae6b50855c2307ba1cf4e7293579d51614f978))
- Update jest monorepo to ^28.0.2 ([#1484](https://github.com/ntucker/anansi/issues/1484)) ([0792dbf](https://github.com/ntucker/anansi/commit/0792dbf9e9fe2c6b22eb5414ec2a7c7aaf1d9e48))
- Update jest monorepo to ^28.0.3 ([#1486](https://github.com/ntucker/anansi/issues/1486)) ([a5b325a](https://github.com/ntucker/anansi/commit/a5b325af0166351f40c421d4a3a0bef59f6d1218))
- Update jest monorepo to v28 (major) ([#1479](https://github.com/ntucker/anansi/issues/1479)) ([06338de](https://github.com/ntucker/anansi/commit/06338de8bf871945dac4b6b35155e49fd062bfdb))

### [0.6.8](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.6.7...@anansi/jest-preset@0.6.8) (2022-04-22)

**Note:** Version bump only for package @anansi/jest-preset

### [0.6.7](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.6.6...@anansi/jest-preset@0.6.7) (2022-04-16)

### 📦 Package

- Update all non-major dependencies ([#1468](https://github.com/ntucker/anansi/issues/1468)) ([9c11a58](https://github.com/ntucker/anansi/commit/9c11a589cb06dbb5b0d9d2fc46899f716bf7a198))

### [0.6.6](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.6.5...@anansi/jest-preset@0.6.6) (2022-04-08)

### 📦 Package

- Update all non-major dependencies ([#1460](https://github.com/ntucker/anansi/issues/1460)) ([0e6a89b](https://github.com/ntucker/anansi/commit/0e6a89b3e988f1d2ed039e36a9e306b2e5c85fa1))
- Update babel monorepo to v7.17.9 ([#1459](https://github.com/ntucker/anansi/issues/1459)) ([57a3221](https://github.com/ntucker/anansi/commit/57a3221e07af845ff732c742af83abc5be3da19e))

### [0.6.5](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.6.4...@anansi/jest-preset@0.6.5) (2022-03-30)

### 📦 Package

- Update all non-major dependencies ([#1449](https://github.com/ntucker/anansi/issues/1449)) ([e24be11](https://github.com/ntucker/anansi/commit/e24be11af399370647dcfe115f75eab26176aeae))

### [0.6.4](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.6.3...@anansi/jest-preset@0.6.4) (2022-03-22)

**Note:** Version bump only for package @anansi/jest-preset

### [0.6.3](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.6.2...@anansi/jest-preset@0.6.3) (2022-03-20)

### 📦 Package

- Update babel monorepo ([#1442](https://github.com/ntucker/anansi/issues/1442)) ([5939396](https://github.com/ntucker/anansi/commit/59393967c70815608c23daf1e5b2a5b7e000d1b7))

### [0.6.2](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.6.1...@anansi/jest-preset@0.6.2) (2022-02-21)

### 📦 Package

- Update `@babel/core` to v7.17.5 ([#1423](https://github.com/ntucker/anansi/issues/1423)) ([cb23726](https://github.com/ntucker/anansi/commit/cb23726f08ef9e0c630b6176eb768d2da89607ea))

### [0.6.1](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.6.0...@anansi/jest-preset@0.6.1) (2022-02-16)

### 💅 Enhancement

- Explicit dependencies ([60d6fa0](https://github.com/ntucker/anansi/commit/60d6fa012b1e1d05a25e8a861971ad11175d9773))

## [0.6.0](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.5.26...@anansi/jest-preset@0.6.0) (2022-02-14)

### 🚀 Features

- Support pnp packaging ([48c1ab3](https://github.com/ntucker/anansi/commit/48c1ab3e07131af8e8e949276593d5e2507b7dbb))

### [0.5.26](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.5.25...@anansi/jest-preset@0.5.26) (2022-02-09)

### 📦 Package

- bump babel-jest from 27.4.6 to 27.5.0 ([#1376](https://github.com/ntucker/anansi/issues/1376)) ([3791fff](https://github.com/ntucker/anansi/commit/3791ffffb7b090bf7b6ca77f823950b3beee87eb))
- bump babel-jest from 27.5.0 to 27.5.1 ([#1384](https://github.com/ntucker/anansi/issues/1384)) ([9164aa9](https://github.com/ntucker/anansi/commit/9164aa920370c71cf985b835a201fa553378268a))

### [0.5.25](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.5.24...@anansi/jest-preset@0.5.25) (2022-02-03)

**Note:** Version bump only for package @anansi/jest-preset

### [0.5.24](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.5.23...@anansi/jest-preset@0.5.24) (2022-02-03)

**Note:** Version bump only for package @anansi/jest-preset

### [0.5.23](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.5.22...@anansi/jest-preset@0.5.23) (2022-02-03)

**Note:** Version bump only for package @anansi/jest-preset

### [0.5.22](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.5.21...@anansi/jest-preset@0.5.22) (2022-02-02)

### 📦 Package

- bump core-js from 3.20.3 to 3.21.0 ([#1356](https://github.com/ntucker/anansi/issues/1356)) ([6bee03a](https://github.com/ntucker/anansi/commit/6bee03a5327d8475d0a7d571d5a537fedbd9941c))

### [0.5.21](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.5.20...@anansi/jest-preset@0.5.21) (2022-01-21)

### 💅 Enhancement

- Transform @babel/runtime in jest ([#1302](https://github.com/ntucker/anansi/issues/1302)) ([1f19d93](https://github.com/ntucker/anansi/commit/1f19d93a0cdad9d8b88f20bb389e109cf98ecfa9))

### 📦 Package

- bump core-js from 3.20.2 to 3.20.3 ([#1280](https://github.com/ntucker/anansi/issues/1280)) ([31e90e5](https://github.com/ntucker/anansi/commit/31e90e5e5902a3dd1ae177219e54a9c8c97d7e7d))
- mini-css-extract-plugin, ts-jest, rollup ([#1277](https://github.com/ntucker/anansi/issues/1277)) ([264419a](https://github.com/ntucker/anansi/commit/264419aa034985a17e8bacfaa9ca87c57102a087))

### [0.5.20](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.5.19...@anansi/jest-preset@0.5.20) (2022-01-12)

**Note:** Version bump only for package @anansi/jest-preset

### [0.5.19](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.5.18...@anansi/jest-preset@0.5.19) (2022-01-06)

### 📦 Package

- bump babel-jest from 27.4.5 to 27.4.6 ([#1237](https://github.com/ntucker/anansi/issues/1237)) ([09b9e1c](https://github.com/ntucker/anansi/commit/09b9e1ceee71690d4d7eed7b8cd3dc2aff397a34))
- bump core-js from 3.19.1 to 3.20.0 ([#1176](https://github.com/ntucker/anansi/issues/1176)) ([accbfa7](https://github.com/ntucker/anansi/commit/accbfa7c140f9a2a95112a5841cf1a55cdb14246))
- bump core-js from 3.20.0 to 3.20.1 ([#1191](https://github.com/ntucker/anansi/issues/1191)) ([0714c8f](https://github.com/ntucker/anansi/commit/0714c8f0d721b533746b7998cce332ce71404cdf))
- bump core-js from 3.20.1 to 3.20.2 ([#1231](https://github.com/ntucker/anansi/issues/1231)) ([09fa118](https://github.com/ntucker/anansi/commit/09fa1181ea886715052957c88b44044a9afe72dd))

### [0.5.18](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.5.17...@anansi/jest-preset@0.5.18) (2021-12-19)

### 📦 Package

- babel-jest, ts-jest ([5392165](https://github.com/ntucker/anansi/commit/539216536bc4ec1a969d82862f7c2aa451bd4b1e))

### [0.5.17](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.5.16...@anansi/jest-preset@0.5.17) (2021-11-21)

### 📦 Package

- bump babel-jest from 27.3.0 to 27.3.1 ([#1006](https://github.com/ntucker/anansi/issues/1006)) ([b98ae17](https://github.com/ntucker/anansi/commit/b98ae1707671970e9a57ffbb5c74a941f4923eb3))
- bump core-js from 3.18.3 to 3.19.0 ([#1030](https://github.com/ntucker/anansi/issues/1030)) ([657795c](https://github.com/ntucker/anansi/commit/657795c1c60bb660940c89b55083b206d903409e))
- bump core-js from 3.19.0 to 3.19.1 ([#1066](https://github.com/ntucker/anansi/issues/1066)) ([f82521f](https://github.com/ntucker/anansi/commit/f82521f16a8e24a69d5885b281d793a6555a190d))

### [0.5.16](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.5.15...@anansi/jest-preset@0.5.16) (2021-10-19)

### 📦 Package

- bump babel-jest from 27.2.5 to 27.3.0 ([#1002](https://github.com/ntucker/anansi/issues/1002)) ([49626c7](https://github.com/ntucker/anansi/commit/49626c726e1533b4b7924902ac60a93391e46b9d))
- bump ts-jest from 27.0.6 to 27.0.7 ([#1005](https://github.com/ntucker/anansi/issues/1005)) ([0734507](https://github.com/ntucker/anansi/commit/07345078e6e9a1620244d6ce0ed99df166c55348))

### [0.5.15](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.5.14...@anansi/jest-preset@0.5.15) (2021-10-18)

### 📦 Package

- bump ts-jest from 27.0.5 to 27.0.6 ([#991](https://github.com/ntucker/anansi/issues/991)) ([ec5f6ef](https://github.com/ntucker/anansi/commit/ec5f6ef84b9350b75628480dbb616a5c6c76924f))

### [0.5.14](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.5.13...@anansi/jest-preset@0.5.14) (2021-10-14)

### 📦 Package

- bump babel-jest from 27.2.0 to 27.2.1 ([#882](https://github.com/ntucker/anansi/issues/882)) ([22fab4d](https://github.com/ntucker/anansi/commit/22fab4d9e8b58ad247ad4d8493d90e6f015ec877))
- bump babel-jest from 27.2.1 to 27.2.3 ([#907](https://github.com/ntucker/anansi/issues/907)) ([93f59a5](https://github.com/ntucker/anansi/commit/93f59a55f32449aa792260076a41961152927bcd))
- bump babel-jest from 27.2.3 to 27.2.4 ([#916](https://github.com/ntucker/anansi/issues/916)) ([1ad4baf](https://github.com/ntucker/anansi/commit/1ad4baf940713ad1271f601a702aac55760d973f))
- bump babel-jest from 27.2.4 to 27.2.5 ([#964](https://github.com/ntucker/anansi/issues/964)) ([4fc8d81](https://github.com/ntucker/anansi/commit/4fc8d81b4562a4b1ec7a857b93c71e31e311588b))
- bump core-js from 3.17.3 to 3.18.0 ([#883](https://github.com/ntucker/anansi/issues/883)) ([8c1f252](https://github.com/ntucker/anansi/commit/8c1f2524d03b37125207e19f737998ed7ed2fa63))
- bump core-js from 3.18.0 to 3.18.1 ([#911](https://github.com/ntucker/anansi/issues/911)) ([7d63887](https://github.com/ntucker/anansi/commit/7d638872481ac01fc3f8c754e98da3fead97d0ea))
- bump core-js from 3.18.1 to 3.18.2 ([#941](https://github.com/ntucker/anansi/issues/941)) ([b52355a](https://github.com/ntucker/anansi/commit/b52355a0f839763cc96621e45d02cbc1225f1728))
- bump core-js from 3.18.2 to 3.18.3 ([#969](https://github.com/ntucker/anansi/issues/969)) ([fc79210](https://github.com/ntucker/anansi/commit/fc79210d1ee7448344dfb231448e533d967ba766))

### [0.5.13](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.5.12...@anansi/jest-preset@0.5.13) (2021-09-15)

### 📦 Package

- bump babel-jest from 27.1.1 to 27.2.0 ([#859](https://github.com/ntucker/anansi/issues/859)) ([0e55a94](https://github.com/ntucker/anansi/commit/0e55a94378741e4ee0719aac1049b620928125f8))

### [0.5.12](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.5.11...@anansi/jest-preset@0.5.12) (2021-09-11)

### 📦 Package

- bump babel-jest from 27.1.0 to 27.1.1 ([#839](https://github.com/ntucker/anansi/issues/839)) ([b9bdb3d](https://github.com/ntucker/anansi/commit/b9bdb3dfd83cd584e00d1a26e8b1a0dcbacd8ac4))
- bump core-js from 3.17.2 to 3.17.3 ([#850](https://github.com/ntucker/anansi/issues/850)) ([e629c60](https://github.com/ntucker/anansi/commit/e629c6065600283574f16eb26bcdb25aea140dff))

### [0.5.11](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.5.10...@anansi/jest-preset@0.5.11) (2021-09-03)

### 📦 Package

- bump core-js from 3.17.1 to 3.17.2 ([#815](https://github.com/ntucker/anansi/issues/815)) ([3d2caa4](https://github.com/ntucker/anansi/commit/3d2caa407bdd707ff932f02312cf858ca623a78d))

### [0.5.10](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.5.9...@anansi/jest-preset@0.5.10) (2021-09-02)

### 📦 Package

- bump core-js from 3.16.4 to 3.17.1 ([#808](https://github.com/ntucker/anansi/issues/808)) ([bad6b91](https://github.com/ntucker/anansi/commit/bad6b9105f043d30b93e25526613a471a981d70e))

### [0.5.9](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.5.8...@anansi/jest-preset@0.5.9) (2021-09-01)

### 📦 Package

- bump core-js from 3.16.3 to 3.16.4 ([#797](https://github.com/ntucker/anansi/issues/797)) ([7b93bfb](https://github.com/ntucker/anansi/commit/7b93bfb1eb589116f1733189023adf396f1dd433))

### [0.5.8](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.5.7...@anansi/jest-preset@0.5.8) (2021-08-31)

### 📦 Package

- bump babel-jest from 27.0.6 to 27.1.0 ([#790](https://github.com/ntucker/anansi/issues/790)) ([b24013c](https://github.com/ntucker/anansi/commit/b24013c843a879f3ea07b3c2cec70935015a18dc))
- bump core-js from 3.16.2 to 3.16.3 ([#776](https://github.com/ntucker/anansi/issues/776)) ([0acf43a](https://github.com/ntucker/anansi/commit/0acf43a582fafd22024b04687433c257729101f5))

### [0.5.7](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.5.6...@anansi/jest-preset@0.5.7) (2021-08-21)

### 📦 Package

- bump core-js from 3.16.1 to 3.16.2 ([#749](https://github.com/ntucker/anansi/issues/749)) ([572e776](https://github.com/ntucker/anansi/commit/572e77642408f2aaf761f89117dc4a162360c5ae))
- bump ts-jest from 27.0.4 to 27.0.5 ([#751](https://github.com/ntucker/anansi/issues/751)) ([f010a3d](https://github.com/ntucker/anansi/commit/f010a3d344b702ecdb61d5053124e4595d1ec806))

### [0.5.6](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.5.5...@anansi/jest-preset@0.5.6) (2021-08-16)

### 📦 Package

- bump core-js from 3.16.0 to 3.16.1 ([#714](https://github.com/ntucker/anansi/issues/714)) ([74b5df0](https://github.com/ntucker/anansi/commit/74b5df0947ba4756972c62db86d6b2ce2dbaf8ec))

### [0.5.5](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.5.4...@anansi/jest-preset@0.5.5) (2021-08-05)

### 📦 Package

- bump core-js from 3.15.2 to 3.16.0 ([#683](https://github.com/ntucker/anansi/issues/683)) ([974f93f](https://github.com/ntucker/anansi/commit/974f93f0169ad194d244da3b0e34fb510d676595))

### [0.5.4](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.5.3...@anansi/jest-preset@0.5.4) (2021-07-28)

### 📦 Package

- rollup, postcss, ts-jest ([#642](https://github.com/ntucker/anansi/issues/642)) ([35937e1](https://github.com/ntucker/anansi/commit/35937e127ebbe8c40a18e4391deb2d147157a67c))

### [0.5.3](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.5.2...@anansi/jest-preset@0.5.3) (2021-07-20)

**Note:** Version bump only for package @anansi/jest-preset

### [0.5.2](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.5.1...@anansi/jest-preset@0.5.2) (2021-07-12)

**Note:** Version bump only for package @anansi/jest-preset

### [0.5.1](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.5.0...@anansi/jest-preset@0.5.1) (2021-07-01)

### 📦 Package

- bump babel-jest from 27.0.5 to 27.0.6 ([#534](https://github.com/ntucker/anansi/issues/534)) ([9217e96](https://github.com/ntucker/anansi/commit/9217e96286d8da467a3df7692587b544e2732c6d))
- bump core-js from 3.15.1 to 3.15.2 ([#533](https://github.com/ntucker/anansi/issues/533)) ([4a6b4c8](https://github.com/ntucker/anansi/commit/4a6b4c8d9f69e05f10a2fc8f3433290a20b56b82))

## [0.5.0](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.4.12...@anansi/jest-preset@0.5.0) (2021-06-29)

### 🚀 Features

- Export babelConfig ([dbb5fe2](https://github.com/ntucker/anansi/commit/dbb5fe20f6fc397c819746b5ddc458dccd618b17))

### 💅 Enhancement

- import/require pulls from lib file ([9fea5db](https://github.com/ntucker/anansi/commit/9fea5db928ca537a8ca60c31c677388217fae6f4))
- Improved exports ([468f476](https://github.com/ntucker/anansi/commit/468f476ecf9e81cbf919a104572480e53a50bd4e))

### [0.4.12](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.4.11...@anansi/jest-preset@0.4.12) (2021-06-25)

### 🐛 Bug Fix

- Correctly handle base babel configs ([ca32392](https://github.com/ntucker/anansi/commit/ca3239203f05a362e6bd964eca8e5b5f849e4787))

### [0.4.11](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.4.10...@anansi/jest-preset@0.4.11) (2021-06-25)

### 💅 Enhancement

- Improve babel detection ([#521](https://github.com/ntucker/anansi/issues/521)) ([eb59b70](https://github.com/ntucker/anansi/commit/eb59b700e5649f26da4c9bbd2672046f79d0f8a5))

### 📦 Package

- bump mitt from 2.1.0 to 3.0.0 ([#514](https://github.com/ntucker/anansi/issues/514)) ([be20e4f](https://github.com/ntucker/anansi/commit/be20e4f59f74ceadf34077108788cfbe64abe131))

### [0.4.10](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.4.9...@anansi/jest-preset@0.4.10) (2021-06-23)

### 📦 Package

- bump babel-jest from 27.0.2 to 27.0.5 ([#505](https://github.com/ntucker/anansi/issues/505)) ([752d838](https://github.com/ntucker/anansi/commit/752d8389b4da2e97d48d4be7bf0571475d3223f5))
- bump core-js from 3.14.0 to 3.15.0 ([#500](https://github.com/ntucker/anansi/issues/500)) ([d64f458](https://github.com/ntucker/anansi/commit/d64f458c446f4334a8c00e68c7eab3ac051e907c))
- bump core-js from 3.15.0 to 3.15.1 ([#508](https://github.com/ntucker/anansi/issues/508)) ([cd22706](https://github.com/ntucker/anansi/commit/cd227065ca4f9b0b5228e575b5fea97a6971a28a))

### [0.4.9](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.4.8...@anansi/jest-preset@0.4.9) (2021-06-19)

**Note:** Version bump only for package @anansi/jest-preset

### [0.4.8](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.4.7...@anansi/jest-preset@0.4.8) (2021-06-11)

**Note:** Version bump only for package @anansi/jest-preset

### [0.4.7](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.4.6...@anansi/jest-preset@0.4.7) (2021-06-10)

**Note:** Version bump only for package @anansi/jest-preset

### [0.4.6](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.4.5...@anansi/jest-preset@0.4.6) (2021-06-09)

### 📦 Package

- bump core-js from 3.13.1 to 3.14.0 ([#435](https://github.com/ntucker/anansi/issues/435)) ([88358a3](https://github.com/ntucker/anansi/commit/88358a3dc9208ae93842def510e9a6b8effe921d))
- bump ts-jest from 27.0.2 to 27.0.3 ([#444](https://github.com/ntucker/anansi/issues/444)) ([4cdba47](https://github.com/ntucker/anansi/commit/4cdba474fdf22cb3ecd21c9277ad6bea0c08cac4))

### [0.4.5](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.4.4...@anansi/jest-preset@0.4.5) (2021-06-02)

### 📦 Package

- bump babel-jest from 27.0.1 to 27.0.2 ([#399](https://github.com/ntucker/anansi/issues/399)) ([fb79955](https://github.com/ntucker/anansi/commit/fb799552122b4e26cd553af8b958fd231c1cb4ce))
- bump ts-jest from 27.0.1 to 27.0.2 ([#398](https://github.com/ntucker/anansi/issues/398)) ([bdeeb99](https://github.com/ntucker/anansi/commit/bdeeb9985ae4f80fae7ff36e24409c215ec16dba))

### [0.4.4](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.4.3...@anansi/jest-preset@0.4.4) (2021-05-29)

**Note:** Version bump only for package @anansi/jest-preset

### [0.4.3](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.4.2...@anansi/jest-preset@0.4.3) (2021-05-29)

**Note:** Version bump only for package @anansi/jest-preset

### [0.4.2](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.4.1...@anansi/jest-preset@0.4.2) (2021-05-28)

**Note:** Version bump only for package @anansi/jest-preset

### [0.4.1](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.4.0...@anansi/jest-preset@0.4.1) (2021-05-28)

**Note:** Version bump only for package @anansi/jest-preset

## [0.4.0](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.3.0...@anansi/jest-preset@0.4.0) (2021-05-28)

### ⚠ 💥 BREAKING CHANGES

- users should set testEnvironment themselves

### 💅 Enhancement

- No testEnvironment ([df0ccea](https://github.com/ntucker/anansi/commit/df0ccea5c349c9c31ef410a9954e3dd3ccabb652))

### 📦 Package

- bump ts-jest from 27.0.0 to 27.0.1 ([#388](https://github.com/ntucker/anansi/issues/388)) ([5bacff8](https://github.com/ntucker/anansi/commit/5bacff83317d927d2720c917b50c6c28ee0cbcac))

## [0.3.0](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.2.3...@anansi/jest-preset@0.3.0) (2021-05-26)

### ⚠ 💥 BREAKING CHANGES

- Requires Jest 27

### 📦 Package

- bump core-js from 3.12.1 to 3.13.0 ([#376](https://github.com/ntucker/anansi/issues/376)) ([c6da6f5](https://github.com/ntucker/anansi/commit/c6da6f50f03ccb4f71cf4d67501f09bc6a541512))
- bump ts-jest from 26.5.6 to 27.0.0 ([#380](https://github.com/ntucker/anansi/issues/380)) ([0dee1a9](https://github.com/ntucker/anansi/commit/0dee1a96d461092c3bcd99c611cb53318fb30f71))
- Jest 27; use provided jest transforms ([da56bf0](https://github.com/ntucker/anansi/commit/da56bf09dc4448c575ffe09ae6fbc48d028bc1ff))

### [0.2.3](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.2.2...@anansi/jest-preset@0.2.3) (2021-05-18)

### 📝 Documentation

- Add usage for env setting inside config file ([6aa0878](https://github.com/ntucker/anansi/commit/6aa08784df4f57116d61e5ffea2856c40fd342ce))

### [0.2.2](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.2.1...@anansi/jest-preset@0.2.2) (2021-05-15)

### 📝 Documentation

- Document license for worker loader ([70b0cb6](https://github.com/ntucker/anansi/commit/70b0cb646f1836a545ec911a09a8d968de54bad1))

### [0.2.1](https://github.com/ntucker/anansi/compare/@anansi/jest-preset@0.2.0...@anansi/jest-preset@0.2.1) (2021-05-14)

### 📝 Documentation

- Fix badge links ([05987d7](https://github.com/ntucker/anansi/commit/05987d76b981095ac632a991711fc569f2689fa5))

## [0.2.0] (2021-05-14)

### 🚀 Features

- Add @anansi/jest-preset ([#337](https://github.com/ntucker/anansi/issues/337)) ([a836ec5](https://github.com/ntucker/anansi/commit/a836ec583b61d0afe764a35de88994517d9ff444))

### 📝 Documentation

- Add keywords ([f0e47e8](https://github.com/ntucker/anansi/commit/f0e47e831eae9ddee716c2cf39b3f52d58e4ee26))
- Improve readme ([4872159](https://github.com/ntucker/anansi/commit/48721592251d2ef5d96c15820c6ae23d0c0fffc3))
