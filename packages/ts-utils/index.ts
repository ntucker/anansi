import { existsSync } from 'fs';
import { dirname, join, resolve } from 'path';
import * as ts from 'typescript';

export function readTsConfig(
  path = './',
  configName = 'tsconfig.json',
): ts.ParsedCommandLine {
  return ts.sys ?
      readWithJsApi(path, configName)
    : readWithSyncApi(path, configName);
}

function readWithJsApi(path: string, configName: string) {
  const parseConfigHost = {
    fileExists: ts.sys.fileExists,
    readFile: ts.sys.readFile,
    readDirectory: ts.sys.readDirectory,
    useCaseSensitiveFileNames: true,
  };

  const configFileName = ts.findConfigFile(path, ts.sys.fileExists, configName);
  if (!configFileName) throw notFound(path, configName);
  const configFile = ts.readConfigFile(configFileName, ts.sys.readFile);
  const compilerOptions = ts.parseJsonConfigFileContent(
    configFile.config,
    parseConfigHost,
    path,
  );
  return compilerOptions;
}

/** Subset of TypeScript 7.1+ `typescript/sync` that we use. */
interface SyncAPI {
  readConfigFile(file: string): { config: unknown };
  parseJsonConfigFileContent(
    json: unknown,
    options: { configDirectory: string },
  ): Omit<ts.ParsedCommandLine, 'errors'> & { errors: SyncDiagnostic[] };
  close(): void;
}
interface SyncDiagnostic {
  code: number;
  category: ts.DiagnosticCategory;
  text: string;
}

function readWithSyncApi(path: string, configName: string) {
  let API: new () => SyncAPI;
  try {
    ({ API } = require('typescript/sync'));
  } catch (e) {
    throw new Error(
      `typescript@${ts.version} has no JS API. Upgrade to TypeScript 7.1+ (needs Node 20.19+ or 22.12+), or alias "typescript" to "npm:@typescript/typescript6" and install TypeScript 7 as "@typescript/native": "npm:typescript@^7".`,
      { cause: e },
    );
  }
  const configDirectory = resolve(path);
  const configFileName = findConfigFile(configDirectory, configName);
  if (!configFileName) throw notFound(path, configName);
  const api = new API();
  try {
    const { config } = api.readConfigFile(configFileName);
    const parsed = api.parseJsonConfigFileContent(config, { configDirectory });
    return {
      ...parsed,
      errors: parsed.errors.map(({ code, category, text }): ts.Diagnostic => ({
        file: undefined,
        start: undefined,
        length: undefined,
        code,
        category,
        messageText: text,
      })),
    };
  } finally {
    api.close();
  }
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
