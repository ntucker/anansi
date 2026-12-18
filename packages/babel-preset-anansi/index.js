var globToRegExp = require('glob-to-regexp');
const { createRequire } = require('module');
const path = require('path');

const nativeRequire = createRequire(__filename);

const LOOSE_ASSUMPTIONS = Object.freeze({
  mutableTemplateObject: true,
  noClassCalls: true,
  noDocumentAll: true,
  objectRestNoSymbols: true,
  privateFieldsAsProperties: true,
  pureGetters: true,
  setClassMethods: true,
  setComputedProperties: true,
  setPublicClassFields: true,
  setSpreadProperties: true,
});

function requireDefault(specifier) {
  const loaded = nativeRequire(specifier);
  return loaded?.default ?? loaded;
}

/*
options:
  targets,
  nodeTarget,
  modules,
  polyfillMethod,
  useBuiltIns,
  loose,
  tsConfigPath,
*/
function buildPreset(api, options = {}) {
  api.assertVersion('^7.12.0 || ^8.0.0-0');
  if (options.minify) {
    throw new Error(
      '@anansi/babel-preset: minify was removed; minify with your bundler instead',
    );
  }
  const env = api.env();
  const babelTargets = typeof api.targets === 'function' ? api.targets() : {};
  const supportsModules = api.caller(
    caller => caller && caller.supportsStaticESM,
  );

  // Next.js 16 detection and server/client mode detection
  const isNextJsTurbopack = api.caller(
    caller => caller && caller.name === 'next-babel-turbo-loader',
  );
  // In Next.js 16, isServer can be true, false, or undefined
  // Only enable hot reload when isServer is explicitly false (client build)
  const isClientBuild = api.caller(
    caller => caller && caller.isServer === false,
  );

  const babelNode = api.caller(
    caller => caller && caller.name === '@babel/node',
  );
  // WyW 1 (Linaria <8) evaluates styles through Babel; WyW 2 uses Oxc instead
  const isLinaria = api.caller(
    caller => caller && ['wyw-in-js', 'linaria'].includes(caller.name),
  );
  let library = api.caller(caller => caller && caller.library);
  if (library === undefined)
    library = api.caller(caller =>
      (
        caller &&
        ['rollup-plugin-babel', '@rollup/plugin-babel'].includes(caller.name)
      ) ?
        true
      : false,
    );
  // babel cli will have no caller information, so in this case we should be aware and
  // possibly default to different options
  // (no caller info: https://github.com/babel/babel/issues/8930)
  const babelCli = api.caller(caller => caller && caller.name === '@babel/cli');
  // webpack and jest sends on context about this specific build target
  const callerTarget = api.caller(caller => caller && caller.target);
  const nodeTarget =
    callerTarget === 'node' ?
      // default to current or use node config set
      (babelTargets && babelTargets.node) || 'current'
    : callerTarget === undefined ?
      // infer based on babel target if caller doesn't send anything
      babelTargets && babelTargets.node
      // if caller is not targetting node, we should ensure nodeTarget is not set
    : undefined;
  // explicit option, then what the caller (webpack-config, jest-preset) detected
  const hasJsxRuntime =
    (options.hasJsxRuntime ?? api.caller(caller => caller?.hasJsxRuntime)) !==
    false;
  const reactDevelopment =
    env === 'development' || (env !== 'production' && !hasJsxRuntime);
  // React 19.2 dropped jsxDEV's source/self params, so Babel 8 stopped emitting them.
  // Only dev transforms use it, so skip resolving react otherwise
  const developmentSourceSelf =
    reactDevelopment &&
    (options.developmentSourceSelf ??
      api.caller(caller => caller?.developmentSourceSelf) ??
      reactBefore192());

  const explicitNodeTarget = !!options.nodeTarget;

  options = {
    rootPathSuffix: './src',
    rootPathPrefix: '~/',
    reactRequire: !hasJsxRuntime,
    reactConstantElementsOptions: {},
    nodeTarget,
    resolver: { root: [], alias: {} },
    ...options,
  };
  if (process.env.BABEL_MODULES) {
    options.modules = process.env.BABEL_MODULES;
  }
  if (api.caller(caller => caller && caller.polyfillMethod) !== undefined) {
    options.polyfillMethod = api.caller(caller => caller.polyfillMethod);
  }
  if (process.env.BABEL_POLYFILL_METHOD !== undefined) {
    options.polyfillMethod = process.env.BABEL_POLYFILL_METHOD;
  }
  // For Next.js 16, we need to explicitly check isServer to avoid adding
  // react-refresh to server builds (which causes $RefreshReg$ errors)
  const shouldHotReload =
    !babelNode &&
    !options.nodeTarget &&
    !isLinaria &&
    // Skip hot reload for Next.js server builds
    (!isNextJsTurbopack || isClientBuild) &&
    callerCouldTargetWeb(callerTarget) &&
    // For Next.js, rely on env === 'development' instead of isDev caller field
    process.env.NO_HOT_RELOAD !== 'true' &&
    process.env.NO_HOT_RELOAD !== true &&
    api.caller(caller => !caller || !caller.noHotReload) &&
    !['commonjs', 'cjs'].includes(options.modules);

  const modules =
    options.modules !== undefined ? options.modules
      // cli won't say what it supports; but we assume if they are calling without a tool they are
      // trying to make ESM (false = preserve modules)
    : babelCli ? false
    : supportsModules ? false
    : 'auto';

  let absoluteRuntimePath = undefined;
  let runtimeVersion = undefined;
  let corejsVersion = undefined;
  let corejsVersionPure = undefined;

  try {
    corejsVersion = require('core-js/package.json')
      .version.split('.')
      .slice(0, 2)
      .join('.');
    // eslint-disable-next-line no-empty
  } catch (e) {}
  try {
    corejsVersionPure = require('core-js-pure/package.json')
      .version.split('.')
      .slice(0, 2)
      .join('.');
    // eslint-disable-next-line no-empty
  } catch (e) {}

  // 'auto' polyfillMethod (represented by undefined)
  // figure out what polyfillMethod we should use
  if (options.polyfillMethod === undefined) {
    options.polyfillMethod = getPolyfillMethodAuto(
      options,
      babelCli || library,
      corejsVersion,
      corejsVersionPure,
    );
  }

  let runtimePkg =
    options.runtimePkg ||
    (options.polyfillMethod === 'usage-pure' ?
      '@babel/runtime-corejs3'
    : '@babel/runtime');

  if (
    // we don't care about bundle size, so maximum compatibility is no runtime transform (runtimeVersion is undefined)
    !(babelNode || env === 'test')
  ) {
    // select possible runtime transform
    try {
      // TODO: investigate if using this is useful in @babel/plugin-transform-runtime
      absoluteRuntimePath = path.dirname(
        require.resolve(`${runtimePkg}/package.json`),
      );
      runtimeVersion = require(`${runtimePkg}/package.json`).version;
    } catch (e) {
      runtimePkg = '@babel/runtime';
      try {
        absoluteRuntimePath = path.dirname(
          require.resolve(`${runtimePkg}/package.json`),
        );
        runtimeVersion = require(`${runtimePkg}/package.json`).version;
        // eslint-disable-next-line no-empty
      } catch (e) {}
    }
  }

  if (process.env.TS_CONFIG_PATH) {
    options.tsConfigPath = process.env.TS_CONFIG_PATH;
  }
  if (options.tsConfigPath) {
    let readTsConfig;
    try {
      readTsConfig = require('@anansi/ts-utils').readTsConfig;
    } catch (e) {
      throw new Error('tsConfigPath set, but typescript module not found', {
        cause: e,
      });
    }
    const { dir, base } = path.parse(options.tsConfigPath);
    const tsconfig =
      base !== '.' && base !== '..' ?
        readTsConfig(dir, base)
      : readTsConfig(dir);
    if (tsconfig.options.paths) {
      Object.assign(
        options.resolver.alias,
        tsconfigPathAliases(tsconfig.options, dir, options.resolver.cwd),
      );
      options.resolver.root = [
        ...(tsconfig.options.baseUrl ? [tsconfig.options.baseUrl] : []),
        ...(tsconfig.options.rootDir ?
          [tsconfig.options.rootDir]
        : tsconfig.options.rootDirs || []),
        ...options.resolver.root,
      ];
    }
  }
  options.resolver.extensions = [
    '.ts',
    '.tsx',
    '.mts',
    '.mtsx',
    '.cts',
    '.ctsx',
    '.js',
    '.jsx',
    '.es',
    '.es6',
    '.mjs',
    '.cjs',
  ];
  options.resolver.alias = {
    ...options.resolver.alias,
    ...((process.env.RESOLVER_ALIAS &&
      JSON.parse(process.env.RESOLVER_ALIAS)) ||
      options.resolverAlias),
  };
  options.resolver.root = [
    ...options.resolver.root,
    ...(process.env.RESOLVER_ROOT ?
      [process.env.RESOLVER_ROOT]
    : options.resolverRoot || []),
  ];
  const envOptions = getEnvOptions(
    babelNode,
    env,
    explicitNodeTarget,
    callerTarget,
    options,
    modules,
    isLinaria,
  );
  const polyfillTargets =
    process.env.POLYFILL_TARGETS ||
    options.polyfillTargets ||
    envOptions.targets;
  const preset = {
    ...(options.loose ? { assumptions: LOOSE_ASSUMPTIONS } : {}),
    presets: [[requireDefault('@babel/preset-env'), envOptions]],
    plugins: [
      (Object.keys(options.resolver.alias).length ||
        options.resolver.root.length ||
        Object.keys(options.resolver).length > 3) && [
        requireDefault('babel-plugin-module-resolver'),
        options.resolver,
      ],
      [
        requireDefault('babel-plugin-root-import'),
        {
          root: process.env.ROOT_PATH_ROOT || options.rootPathRoot,
          rootPathSuffix:
            process.env.ROOT_PATH_SUFFIX || options.rootPathSuffix,
          rootPathPrefix:
            process.env.ROOT_PATH_PREFIX || options.rootPathPrefix,
        },
      ],
      absoluteRuntimePath &&
        runtimeVersion &&
        !isLinaria && [
          requireDefault('@babel/plugin-transform-runtime'),
          {
            moduleName: options.runtimePkg && runtimePkg,
            version: runtimeVersion,
          },
        ],
      options.polyfillMethod !== false &&
        !isLinaria && [
          requireDefault('babel-plugin-polyfill-corejs3'),
          {
            method: options.polyfillMethod,
            targets: polyfillTargets,
            exclude: ['es.array.push', 'es.array.unshift'],
            version:
              options.polyfillMethod === 'usage-pure' ?
                corejsVersionPure
              : corejsVersion,
          },
        ],
    ],
  };
  preset.plugins = preset.plugins.filter(v => v);
  // import.meta.url doesn't work in commonjs
  if (modules !== false && supportsModules === false) {
    preset.plugins.unshift(
      requireDefault('babel-plugin-transform-import-meta'),
    );
  }

  switch (env) {
    case 'production':
      // don't optimize for linaria
      if (isLinaria) {
        break;
      }
      if (!hasJsxRuntime) {
        // new jsx runtime obsoletes this optimization
        preset.plugins.unshift(
          requireDefault('@babel/plugin-transform-react-inline-elements'),
        );
      }
      if (typeof options.reactConstantElementsOptions === 'object') {
        preset.plugins.unshift([
          requireDefault('@babel/plugin-transform-react-constant-elements'),
          options.reactConstantElementsOptions,
        ]);
      }
      break;
    case 'development':
      if (!shouldHotReload || isLinaria) break;
      try {
        preset.plugins.push(require('react-refresh/babel'));
        // eslint-disable-next-line no-empty
      } catch (e) {}
      break;
  }

  /*  block is at the end so they are unshifted to the start of plugins  */
  preset.plugins.unshift(require('babel-plugin-macros'));

  if (
    typeof options.decoratorsOptions !== 'object' &&
    options.decoratorsOptions !== undefined
  ) {
    throw new Error('decoratorsOptions must be an Object');
  }
  const decoratorsOptions = options.decoratorsOptions || {
    version: '2023-11',
  };

  const classPlugins = [
    // stage 3, but must come before class-properties when legacy is used (see block below)
    [requireDefault('@babel/plugin-proposal-decorators'), decoratorsOptions],
  ];

  // compatibility (see: https://babeljs.io/docs/babel-plugin-proposal-decorators#note-compatibility-with-babelplugin-transform-class-properties)
  // `loose` reaches these through LOOSE_ASSUMPTIONS; Babel 8 deprecates their own `loose` option
  if (decoratorsOptions.version === 'legacy') {
    // this is included in preset-env, but must come before class-properties
    classPlugins.push(
      requireDefault('@babel/plugin-transform-class-static-block'),
    );
    // stage 3 but must come before flow
    classPlugins.push(
      requireDefault('@babel/plugin-transform-class-properties'),
    );
    // this is included in preset-env, but must come after typescript, and after other class transforms
    classPlugins.push(
      requireDefault('@babel/plugin-transform-private-methods'),
    );
  }

  preset.overrides = [
    {
      // using plugin so it can be placed before class transforms
      test: /\.(m|c)?tsx?$/,
      plugins: [
        [
          requireDefault('@babel/plugin-transform-typescript'),
          { optimizeConstEnums: true },
        ],
        ...classPlugins,
      ],
    },
    {
      test: /\.(m|c)?(js|jsx)$/,
      plugins: [
        // only js files, as typescript won't use react prop types
        env === 'production' &&
          !isLinaria &&
          requireDefault('babel-plugin-transform-react-remove-prop-types'),
        // stage 1
        // typescript currently doesn't support this, so we're only supporting it for js files
        requireDefault('@babel/plugin-proposal-export-default-from'),
        ...classPlugins,
      ].filter(Boolean),
    },
    {
      // Babel 8's TypeScript plugin no longer turns off JSX parsing in .ts files, so
      // `<T>(x: T) => x` and `<T>value` would parse as JSX there
      exclude: /\.(m|c)?ts$/,
      presets: [
        [
          requireDefault('@babel/preset-react'),
          {
            development: reactDevelopment,
            runtime: hasJsxRuntime ? 'automatic' : 'classic',
            developmentSourceSelf,
          },
        ],
      ],
    },
  ];

  if (options.reactCompiler && env === 'production' && !isLinaria) {
    preset.plugins.unshift([
      requireDefault('babel-plugin-react-compiler'),
      typeof options.reactCompiler === 'object' ? options.reactCompiler : {},
    ]);
  }

  /*         end block        */
  return preset;
}

module.exports = buildPreset;

/** module-resolver aliases for tsconfig `paths`, pointing where TypeScript resolves them */
function tsconfigPathAliases(compilerOptions, configDir, resolverCwd) {
  // TypeScript resolves paths against baseUrl, else the config that set them
  const pathsBase =
    compilerOptions.baseUrl ?? compilerOptions.pathsBasePath ?? configDir;
  // module-resolver resolves relative targets from its cwd; 'babelrc' and
  // 'packagejson' vary per file, so those fall back to process.cwd()
  const aliasBase =
    resolverCwd && resolverCwd !== 'babelrc' && resolverCwd !== 'packagejson' ?
      path.resolve(resolverCwd)
    : process.cwd();
  const aliases = {};
  for (const k in compilerOptions.paths) {
    const key = globToRegExp(k).toString().replace('.*', '(.*)');
    const relative = path.relative(
      aliasBase,
      path.resolve(pathsBase, compilerOptions.paths[k][0]),
    );
    // module-resolver reads backslashes in targets as regex escapes
    const posix = relative.split(path.sep).join('/');
    // path.relative stays absolute across Windows drives
    const target =
      path.isAbsolute(relative) ? posix : toRelativeSpecifier(posix);
    aliases[key.substring(1, key.length - 1)] = target.replace('*', '\\1');
  }
  return aliases;
}

// module-resolver only rewrites '.'-prefixed targets relative to each file
function toRelativeSpecifier(posixPath) {
  return /^\.\.?(\/|$)/.test(posixPath) ? posixPath : `./${posixPath}`;
}

function getEnvOptions(
  babelNode,
  env,
  explicitNodeTarget,
  callerTarget,
  options,
  modules,
  isLinaria,
) {
  let envOptions;
  // For Linaria builds, keep transforms minimal and preserve modules.
  // Linaria runs evaluation in Node, so target current Node and avoid extra transforms.
  if (isLinaria) {
    envOptions = {
      targets: {
        node: options.nodeTarget || 'current',
      },
      modules: false,
      shippedProposals: true,
      // Keep same slow transform exclusion
      exclude: ['transform-typeof-symbol'],
    };
    return envOptions;
  }
  if (
    babelNode ||
    env === 'test' ||
    explicitNodeTarget ||
    callerTarget === 'node'
  ) {
    envOptions = {
      targets: {
        node: options.nodeTarget || 'current',
      },
    };
  } else {
    envOptions = {
      targets: options.targets,
    };
  }
  envOptions = {
    modules,
    shippedProposals: true,
    // Exclude transforms that make all code slower
    exclude: ['transform-typeof-symbol'],
    ...envOptions,
  };
  return envOptions;
}

function getPolyfillMethodAuto(
  options,
  isLibrary,
  corejsVersion,
  corejsVersionPure,
) {
  // support legacy option
  if (options.useBuiltIns !== undefined) {
    return {
      usage: 'usage-global',
      entry: 'entry-global',
      [false]: false,
    }[options.useBuiltIns];
  } else {
    if (corejsVersion !== undefined && !isLibrary) {
      if (corejsVersionPure !== undefined) {
        const cwd = process.cwd();
        try {
          const pkg = require(`${cwd}/package.json`);
          // when explicitly marked as dep, make pure a priority
          // (per field: core-js in a different field doesn't count)
          if (
            ['dependencies', 'peerDependencies', 'devDependencies'].some(
              field => {
                const deps = pkg[field] ?? {};
                return 'core-js-pure' in deps && !('core-js' in deps);
              },
            )
          ) {
            return 'usage-pure';
          }
          // eslint-disable-next-line no-empty
        } catch (e) {}
      }
      try {
        require.resolve('@babel/runtime/package.json');
        return 'usage-global';
      } catch (e) {
        return 'entry-global';
      }
    } else if (corejsVersionPure !== undefined) {
      try {
        require.resolve('@babel/runtime-corejs3/package.json');
        return 'usage-pure';
      } catch (e) {
        return false;
      }
    }
  }
  return false;
}

function reactBefore192() {
  try {
    const [major, minor] = nativeRequire(
      nativeRequire.resolve('react/package.json', { paths: [process.cwd()] }),
    )
      .version.split('.')
      .map(Number);
    return major < 19 || (major === 19 && minor < 2);
  } catch {
    return false;
  }
}

function callerCouldTargetWeb(target) {
  // without a target set, we don't explicitly know what its attempting
  if (target === undefined) return true;
  if (Array.isArray(target)) {
    return target.some(callerCouldTargetWeb);
  }
  // based on https://webpack.js.org/configuration/target/
  return (
    ['web', 'webworker', 'browserslist'].includes(target) ||
    target.startsWith('es')
  );
}
