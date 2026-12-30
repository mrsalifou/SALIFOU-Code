import os from 'node:os';
import path from 'node:path';

export const HINOVERS_APP_DATA_DIR_NAME = 'salifou-code';

const isSet = (value: unknown): value is string => typeof value === 'string' && value.trim().length > 0;

export const resolveHinoversDataDir = (env: NodeJS.ProcessEnv = process.env): string =>
  isSet(env.OPENCHAMBER_DATA_DIR)
    ? path.resolve(env.OPENCHAMBER_DATA_DIR.trim())
    : path.join(os.homedir(), '.config', HINOVERS_APP_DATA_DIR_NAME);

export const applyHinoversDataIsolation = (env: NodeJS.ProcessEnv = process.env): string => {
  const dataDir = resolveHinoversDataDir(env);
  if (!isSet(env.OPENCODE_CONFIG_DIR)) {
    env.OPENCODE_CONFIG_DIR = path.join(dataDir, 'opencode', 'config');
  }
  if (!isSet(env.XDG_DATA_HOME)) {
    env.XDG_DATA_HOME = path.join(dataDir, 'xdg-data');
  }
  return dataDir;
};