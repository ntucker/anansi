---
'@anansi/babel-preset': patch
---

`tsConfigPath` works with TypeScript 7.1+ (peer range now accepts `typescript@^7.1.0`), and no longer throws when tsconfig has `paths` but no `baseUrl`. `paths` now resolve the way TypeScript resolves them: against `baseUrl`, else the config that defines them (including an extended config), rather than Babel's cwd.
