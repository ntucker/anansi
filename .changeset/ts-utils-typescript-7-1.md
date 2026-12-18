---
'@anansi/ts-utils': patch
---

Support TypeScript 7.1+: `readTsConfig` reads tsconfig through `typescript/sync` when `typescript` has no JS API, and still uses the JS API on TypeScript 3–6. The `typescript` peer range now accepts `^7.1.0`.

`readTsConfig` now returns `ParsedTsConfig`, declared by this package, instead of `ts.ParsedCommandLine`, so its declarations type-check on TypeScript 7. `errors` now also includes read errors for malformed JSON.
