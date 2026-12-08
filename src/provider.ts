import type { ProviderConfig } from "@earendil-works/pi-coding-agent";

export const PROVIDER_ID = "fortytwo";
export const MODEL_ID = "qwen/qwen3.8-27b";
export const DEFAULT_BASE_URL = "https://api.fortytwo.network/v1";
export const BASE_URL_ENV = "FORTYTWO_BASE_URL";

// Catalogue from https://docs.fortytwo.network/docs/models and
// https://docs.fortytwo.network/docs/pricing. The same four models are in the
// Pi setup guide. Cache writes are free on every model.
const CATALOG = [
  { id: MODEL_ID, name: "Qwen3.8 27B", contextWindow: 262144, maxTokens: 235929, cost: { input: 0.425, output: 2.55, cacheRead: 0.085, cacheWrite: 0 } },
  { id: "deepseek/deepseek-v4.1-flash-1017", name: "DeepSeek V4.1 Flash 1017", contextWindow: 1048576, maxTokens: 262144, cost: { input: 0.3, output: 1.2, cacheRead: 0.014, cacheWrite: 0 } },
  { id: "deepseek/deepseek-v4.1-flash-1017:free", name: "DeepSeek V4.1 Flash 1017 Free", contextWindow: 1048576, maxTokens: 262144, cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 } },
  { id: "nvidia/nemotron-3.5-super-vl", name: "Nemotron 3.5 Super VL", contextWindow: 262144, maxTokens: 235929, cost: { input: 0.15, output: 0.45, cacheRead: 0.015, cacheWrite: 0 } },
] as const;

// Every field is set explicitly so request behaviour does not depend on
// Pi's URL-based auto-detection for unknown OpenAI-compatible hosts.
// Not documented for the Fortytwo API, so Pi does not send them:
// `store`, and `prompt_cache_key` / `prompt_cache_retention: "24h"` under PI_CACHE_RETENTION=long.
const compat = {
  supportsReasoningEffort: true,
  supportsUsageInStreaming: true,
  supportsDeveloperRole: true,
  supportsStrictMode: true,
  maxTokensField: "max_completion_tokens",
  thinkingFormat: "openai",
  supportsStore: false,
  supportsLongCacheRetention: false,
} as const;

const thinkingLevelMap = {
  off: "none", minimal: "minimal", low: "low", medium: "medium",
  high: "high", xhigh: "xhigh", max: "max",
} as const;

export function createProviderConfig(env: NodeJS.ProcessEnv = process.env) {
  return {
    name: "Fortytwo",
    baseUrl: env[BASE_URL_ENV] || DEFAULT_BASE_URL,
    api: "openai-completions",
    apiKey: "$FORTYTWO_API_KEY",
    models: CATALOG.map((entry) => ({
      ...entry,
      reasoning: true,
      input: ["text", "image"] as ["text", "image"],
      cost: { ...entry.cost },
      thinkingLevelMap: { ...thinkingLevelMap },
      compat: { ...compat },
    })),
  } satisfies ProviderConfig;
}
