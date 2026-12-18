const assert = require('node:assert/strict');
const Module = require('node:module');
const { join } = require('node:path');
const { describe, it } = require('node:test');

const fixtures = join(__dirname, 'fixtures');
const app = join(fixtures, 'app');

/** Runs `fn` with `readTsConfig` loaded fresh, rewriting `typescript` requests. */
function withTypescript(rewrite, fn) {
  const resolveFilename = Module._resolveFilename;
  Module._resolveFilename = function (request, ...args) {
    return resolveFilename.call(this, rewrite(request) ?? request, ...args);
  };
  try {
    return fn(require('..').readTsConfig, require('typescript'));
  } finally {
    Module._resolveFilename = resolveFilename;
    // Node reuses a parent's earlier resolution while its module is cached.
    for (const key of Object.keys(require.cache)) {
      if (/[\\/](ts-utils[\\/]dist|typescript|native)[\\/]/.test(key))
        delete require.cache[key];
    }
  }
}

const runtimes = {
  'TypeScript 6 JS API': {
    rewrite: () => undefined,
    version: /^6\./,
    hasJsApi: true,
  },
  'TypeScript 7.1 typescript/sync': {
    rewrite: request =>
      request === 'typescript' || request.startsWith('typescript/') ?
        `@typescript/native${request.slice('typescript'.length)}`
      : undefined,
    version: /^7\.1\./,
    hasJsApi: false,
  },
};

for (const [name, { rewrite, version, hasJsApi }] of Object.entries(runtimes)) {
  describe(`readTsConfig with ${name}`, () => {
    it('uses the expected TypeScript', () => {
      withTypescript(rewrite, (_, ts) => {
        assert.match(ts.version, version);
        assert.equal(!!ts.sys, hasJsApi);
      });
    });

    it('parses options, extends and fileNames', () => {
      const { options, fileNames, errors } = withTypescript(
        rewrite,
        readTsConfig => readTsConfig(app),
      );
      assert.equal(options.target, 9); // ES2022
      assert.equal(options.module, 199); // NodeNext
      assert.equal(options.jsx, 4); // ReactJSX
      assert.equal(options.strict, true);
      assert.equal(options.rootDir, join(app, 'src'));
      assert.deepEqual(options.paths, { '@/*': ['./src/*'] });
      assert.equal(options.pathsBasePath, fixtures);
      assert.deepEqual(fileNames, [join(app, 'src', 'index.ts')]);
      assert.deepEqual(
        errors.map(({ code, category, messageText }) => ({
          code,
          category,
          messageText,
        })),
        [
          {
            code: 5023,
            category: 1,
            messageText: "Unknown compiler option 'notAnOption'.",
          },
        ],
      );
    });

    it('searches parent directories for configName', () => {
      const { options } = withTypescript(rewrite, readTsConfig =>
        readTsConfig(join(app, 'src'), 'tsconfig.base.json'),
      );
      assert.equal(options.module, 199);
      assert.deepEqual(options.paths, { '@/*': ['./src/*'] });
    });

    it('returns read errors for malformed JSON', () => {
      const { options, errors } = withTypescript(rewrite, readTsConfig =>
        readTsConfig(join(fixtures, 'malformed')),
      );
      assert.equal(options.strict, true);
      // '}' expected, then no inputs found
      assert.deepEqual(
        errors.map(({ code }) => code),
        [1005, 18003],
      );
    });

    it('throws when no config file is found', () => {
      assert.throws(
        () =>
          withTypescript(rewrite, readTsConfig =>
            readTsConfig(fixtures, 'missing.json'),
          ),
        /File not found at path .*fixtures\. Configname: missing\.json/,
      );
    });
  });
}

it('explains how to fix TypeScript 7.0, which has no typescript/sync', () => {
  assert.throws(
    () =>
      withTypescript(
        request =>
          request === 'typescript' ? '@typescript/native'
          : request === 'typescript/sync' ? '@typescript/native/missing'
          : undefined,
        readTsConfig => readTsConfig(app),
      ),
    /has no JS API\. Upgrade to TypeScript 7\.1\+/,
  );
});

it('rethrows typescript/sync load errors other than it being absent', () => {
  assert.throws(
    () =>
      withTypescript(
        request =>
          request === 'typescript' ? '@typescript/native'
          : request === 'typescript/sync' ? join(fixtures, 'throwing-sync.js')
          : undefined,
        readTsConfig => readTsConfig(app),
      ),
    /^Error: sync API failed to load$/,
  );
});
