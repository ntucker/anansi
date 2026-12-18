import { existsSync } from 'fs';
import { dirname, join, resolve } from 'path';
import * as ts from 'typescript';

/** Parsed tsconfig, typed without `typescript` since TypeScript 7 exports no compiler types. */
export interface ParsedTsConfig {
  options: Record<string, any>;
  fileNames: string[];
  /** Read and parse errors */
  errors: TsConfigDiagnostic[];
  raw?: unknown;
}
export interface TsConfigDiagnostic {
  messageText: string | DiagnosticMessageChain;
  category: number;
  code: number;
}
export interface DiagnosticMessageChain {
  messageText: string;
  category: number;
  code: number;
  next?: DiagnosticMessageChain[];
}

export function readTsConfig(
  path = './',
  configName = 'tsconfig.json',
): ParsedTsConfig {
  return ts.sys ?
      readWithJsApi(path, configName)
    : readWithSyncApi(path, configName);
}

function readWithJsApi(path: string, configName: string): ParsedTsConfig {
  const parseConfigHost = {
    fileExists: ts.sys.fileExists,
    readFile: ts.sys.readFile,
    readDirectory: ts.sys.readDirectory,
    useCaseSensitiveFileNames: true,
  };

  const configFileName = ts.findConfigFile(path, ts.sys.fileExists, configName);
  if (!configFileName) throw notFound(path, configName);
  const { config, error } = ts.readConfigFile(configFileName, ts.sys.readFile);
  const parsed = ts.parseJsonConfigFileContent(config, parseConfigHost, path);
  return error ? { ...parsed, errors: [error, ...parsed.errors] } : parsed;
}

/** Subset of TypeScript 7.1+ `typescript/sync` that we use. */
interface SyncAPI {
  readConfigFile(file: string): { config: unknown; error?: SyncDiagnostic };
  parseJsonConfigFileContent(
    json: unknown,
    options: { configDirectory: string },
  ): Omit<ParsedTsConfig, 'errors'> & { errors: SyncDiagnostic[] };
  close(): void;
}
interface SyncDiagnostic {
  code: number;
  category: number;
  text: string;
}

function readWithSyncApi(path: string, configName: string): ParsedTsConfig {
  const API = loadSyncAPI();
  const configDirectory = resolve(path);
  const configFileName = findConfigFile(configDirectory, configName);
  if (!configFileName) throw notFound(path, configName);
  const api = new API();
  try {
    const { config, error } = api.readConfigFile(configFileName);
    const parsed = api.parseJsonConfigFileContent(config, { configDirectory });
    return {
      ...parsed,
      errors: [...(error ? [error] : []), ...parsed.errors].map(
        ({ code, category, text }) => ({ code, category, messageText: text }),
      ),
    };
  } finally {
    api.close();
  }
}

/** Errors meaning `typescript/sync` is absent (TS 3–7.0) or unloadable from CommonJS (older Node). */
const UNAVAILABLE_CODES = [
  'MODULE_NOT_FOUND',
  'ERR_PACKAGE_PATH_NOT_EXPORTED',
  'ERR_REQUIRE_ESM',
];

function loadSyncAPI(): new () => SyncAPI {
  try {
    return require('typescript/sync').API;
  } catch (e: unknown) {
    if (!isUnavailable(e)) throw e;
    throw new Error(
      `typescript@${ts.version} has no JS API. Upgrade to TypeScript 7.1+ (needs Node 20.19+ or 22.12+), or alias "typescript" to "npm:@typescript/typescript6" and install TypeScript 7 as "@typescript/native": "npm:typescript@^7".`,
      { cause: e },
    );
  }
}

function isUnavailable(e: unknown) {
  return (
    e instanceof Error &&
    'code' in e &&
    typeof e.code === 'string' &&
    UNAVAILABLE_CODES.includes(e.code)
  );
}

function findConfigFile(dir: string, configName: string) {
  for (;;) {
    const file = join(dir, configName);
    if (existsSync(file)) return file;
    const parent = dirname(dir);
    if (parent === dir) return undefined;
    dir = parent;
  }
}

function notFound(path: string, configName: string) {
  return new Error(`File not found at path ${path}. Configname: ${configName}`);
}
