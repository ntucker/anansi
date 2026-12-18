---
'@anansi/babel-preset': patch
---

`tsConfigPath` works with TypeScript 7.1+ (peer range now accepts `typescript@^7.1.0`), and no longer throws when tsconfig has `paths` but no `baseUrl`.
