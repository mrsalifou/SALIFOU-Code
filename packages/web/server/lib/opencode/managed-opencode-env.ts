import { applyProviderEnvAliases } from './provider-env-aliases.js';
import { managedOpenCodeProxyEnv } from './managed-proxy-env.js';
import { applyHinoversDataIsolation } from '../hinovers-isolation.js';

const OPENCODE_CLIENT_NAME = 'salifou-code';

export const prepareManagedOpenCodeEnv = (env: NodeJS.ProcessEnv): NodeJS.ProcessEnv => {
  const isolated = { ...env };
  applyHinoversDataIsolation(isolated);
  return {
    ...applyProviderEnvAliases(isolated),
    OPENCODE_CLIENT: OPENCODE_CLIENT_NAME,
  };
};

export const withManagedOpenCodeProxy = (env: NodeJS.ProcessEnv): NodeJS.ProcessEnv => ({
  ...env,
  ...managedOpenCodeProxyEnv(env, { wrapperType: null }).env,
});
