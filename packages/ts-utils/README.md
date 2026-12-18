# @anansi/ts-utils

Helpers for reading TypeScript configuration with the TypeScript compiler API.

## Installation
```
yarn add --dev @anansi/ts-utils typescript
```

Works with TypeScript 3–6 through the `typescript` JS API, and with TypeScript 7.1+ through `typescript/sync` (loading it needs Node 20.19+ or 22.12+).

## Usage
```js
const { readTsConfig } = require('@anansi/ts-utils');

const { options, fileNames, errors } = readTsConfig('./', 'tsconfig.json');
```

### `readTsConfig(path = './', configName = 'tsconfig.json')`

Searches `path` and its parent directories for `configName`, then parses it, including `extends`, with `parseJsonConfigFileContent`. Returns a `ParsedTsConfig` (`options`, `fileNames`, `errors`, ...). Relative paths resolve against `path`.

Throws if no config file is found. Read errors (malformed JSON) and parse errors are returned in `errors`, not thrown.

`ParsedTsConfig` is declared by this package rather than imported from `typescript`, so its types also work where TypeScript 7 has no compiler types. On TypeScript 7.1+, `errors` carry `messageText`, `code` and `category` without a location, and enum options such as `target` have the same numeric values as in TypeScript 6.

### TypeScript 7.0

TypeScript 7.0 has neither the JS API nor the stable `typescript/sync`, so `readTsConfig` throws. Upgrade to 7.1+, or alias `typescript` to `npm:@typescript/typescript6` and install TypeScript 7 as `"@typescript/native": "npm:typescript@^7"`. Keep that alias on 7.1 too if other tools need the JS API, like `ts-jest` or `typescript-eslint`; `readTsConfig` then reads through TypeScript 6.
