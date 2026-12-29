import type { ProviderConfig } from "@earendil-works/pi-coding-agent";

export const PROVIDER_ID = "fortytwo";
const models = [
  {
    id: "fortytwo/laser-blue",
    name: "Laser Blue",
    maxTokens: 393216,
    cost: { input: 0.225, output: 0.9, cacheRead: 0.004, cacheWrite: 0 },
  },
  {
    id: "deepseek/deepseek-v4.1-flash-1214",
    name: "DeepSeek V4.1 Flash 1214",
    maxTokens: 393216,
    cost: { input: 0.15, output: 0.6, cacheRead: 0.003, cacheWrite: 0 },
  },
  {
    id: "qwen/qwen4-35b-a3b",
    name: "Qwen4 35B-A3B",
    maxTokens: 131072,
    cost: { input: 0.06, output: 0.36, cacheRead: 0.003, cacheWrite: 0 },
  },
];

export const DEFAULT_BASE_URL = "https://api.fortytwo.network/v1";
export const BASE_URL_ENV = "FORTYTWO_BASE_URL";

export function createProviderConfig(env: NodeJS.ProcessEnv = process.env) {
  return {
    name: "Fortytwo",
    baseUrl: env[BASE_URL_ENV] || DEFAULT_BASE_URL,
    api: "openai-completions",
    apiKey: "$FORTYTWO_API_KEY",
    models: models.map((model) => ({
      ...model,
      cost: { ...model.cost },
      reasoning: true,
      input: ["text", "image"],
      contextWindow: 1048576,
      thinkingLevelMap: {
        off: "none", minimal: "minimal", low: "low", medium: "medium",
        high: "high", xhigh: "xhigh", max: "max",
      },
      // Every field is set explicitly so request behaviour does not depend on
      // Pi's URL-based auto-detection for unknown OpenAI-compatible hosts.
      compat: {
        supportsReasoningEffort: true,
        supportsUsageInStreaming: true,
        supportsDeveloperRole: true,
        supportsStrictMode: true,
        maxTokensField: "max_completion_tokens",
        thinkingFormat: "openai",
        // Not documented for the Fortytwo API, so Pi does not send them:
        // `store`, and `prompt_cache_key` / `prompt_cache_retention: "24h"` under PI_CACHE_RETENTION=long.
        supportsStore: false,
        supportsLongCacheRetention: false,
      },
    })),
  } satisfies ProviderConfig;
}
