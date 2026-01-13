/**
 * 統一AI客戶端 - 支持Claude和GLM雙模型
 *
 * 安全特性：
 * - 所有API密僅在後端使用
 * - 自動重試機制
 * - 超時處理
 * - 錯誤日誌記錄
 */

import Anthropic from '@anthropic-ai/sdk';
import { ZhipuAI } from 'zhipuai';

// ============================================
// 類型定義
// ============================================

export type AIProvider = 'claude' | 'glm';

export interface AIMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface AIResponse {
  content: string;
  model: string;
  provider: AIProvider;
  tokensUsed?: number;
}

export interface AIRequestOptions {
  maxTokens?: number;
  temperature?: number;
  timeout?: number; // 毫秒
  maxRetries?: number;
}

export interface AIClientConfig {
  claude?: {
    apiKey?: string;
    model?: string;
    defaultMaxTokens?: number;
  };
  glm?: {
    apiKey?: string;
    model?: string;
    defaultMaxTokens?: number;
  };
}

// ============================================
// AI客戶端類
// ============================================

export class AIClient {
  private claudeClient: Anthropic | null = null;
  private glmClient: ZhipuAI | null = null;
  private config: AIClientConfig;

  constructor(config?: AIClientConfig) {
    this.config = config || {};

    // 初始化Claude客戶端
    const claudeApiKey = this.config.claude?.apiKey || process.env.ANTHROPIC_API_KEY;
    if (claudeApiKey) {
      this.claudeClient = new Anthropic({
        apiKey: claudeApiKey,
        dangerouslyAllowBrowser: false, // 確保僅在後端使用
      });
    }

    // 初始化GLM客戶端
    const glmApiKey = this.config.glm?.apiKey || process.env.ZHIPU_API_KEY;
    if (glmApiKey) {
      this.glmClient = new ZhipuAI({
        apiKey: glmApiKey,
      });
    }

    // 檢查至少有一個客戶端可用
    if (!this.claudeClient && !this.glmClient) {
      throw new Error(
        '至少需要配置一個AI提供商。請設置 ANTHROPIC_API_KEY 或 ZHIPU_API_KEY 環境變量。'
      );
    }
  }

  // ============================================
  // 公開方法：Claude調用
  // ============================================

  /**
   * 使用Claude模型生成回應
   * @param messages 對話消息數組
   * @param options 可選配置
   * @returns AI回應
   */
  async claude(
    messages: AIMessage[],
    options: AIRequestOptions = {}
  ): Promise<AIResponse> {
    if (!this.claudeClient) {
      throw new Error('Claude客戶端未初始化。請檢查 ANTHROPIC_API_KEY 環境變量。');
    }

    const {
      maxTokens = this.config.claude?.defaultMaxTokens || 4096,
      temperature = 0.7,
      timeout = 60000, // 默認60秒超時
      maxRetries = 3,
    } = options;

    const model = this.config.claude?.model || 'claude-3-5-sonnet-20241022';

    let lastError: Error | null = null;

    for (let attempt = 0; attempt < maxRetries; attempt++) {
      try {
        const startTime = Date.now();

        // 創建超時Promise
        const timeoutPromise = new Promise<never>((_, reject) => {
          setTimeout(() => reject(new Error(`Claude請求超時（${timeout}ms）`)), timeout);
        });

        // 發起API請求
        const apiPromise = this.claudeClient.messages.create({
          model,
          max_tokens: maxTokens,
          temperature,
          messages: messages.map((m) => ({
            role: m.role as 'user' | 'assistant',
            content: m.content,
          })),
        });

        // 競速：API請求 vs 超時
        const response = await Promise.race([apiPromise, timeoutPromise]);

        const processingTime = Date.now() - startTime;

        // 提取文本內容
        let content = '';
        for (const block of response.content) {
          if (block.type === 'text') {
            content += block.text;
          }
        }

        return {
          content,
          model,
          provider: 'claude',
          tokensUsed: response.usage?.input_tokens + response.usage?.output_tokens,
        };
      } catch (error) {
        lastError = error as Error;
        console.error(`Claude調用失敗（嘗試 ${attempt + 1}/${maxRetries}）:`, error);

        // 如果是速率限制錯誤，等待後重試
        if (attempt < maxRetries - 1) {
          const waitTime = Math.pow(2, attempt) * 1000; // 指數退避：1s, 2s, 4s
          await new Promise((resolve) => setTimeout(resolve, waitTime));
        }
      }
    }

    throw new Error(`Claude調用失敗，已重試${maxRetries}次: ${lastError?.message}`);
  }

  // ============================================
  // 公開方法：GLM調用
  // ============================================

  /**
   * 使用GLM模型生成回應
   * @param messages 對話消息數組
   * @param options 可選配置
   * @returns AI回應
   */
  async glm(
    messages: AIMessage[],
    options: AIRequestOptions = {}
  ): Promise<AIResponse> {
    if (!this.glmClient) {
      throw new Error('GLM客戶端未初始化。請檢查 ZHIPU_API_KEY 環境變量。');
    }

    const {
      maxTokens = this.config.glm?.defaultMaxTokens || 4096,
      temperature = 0.7,
      timeout = 60000,
      maxRetries = 3,
    } = options;

    const model = this.config.glm?.model || 'glm-4-flash';

    let lastError: Error | null = null;

    for (let attempt = 0; attempt < maxRetries; attempt++) {
      try {
        const startTime = Date.now();

        // 創建超時Promise
        const timeoutPromise = new Promise<never>((_, reject) => {
          setTimeout(() => reject(new Error(`GLM請求超時（${timeout}ms）`)), timeout);
        });

        // 發起API請求
        const apiPromise = this.glmClient.chat.completions.create({
          model,
          max_tokens: maxTokens,
          temperature,
          messages: messages.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        });

        // 競速：API請求 vs 超時
        const response = await Promise.race([apiPromise, timeoutPromise]);

        const processingTime = Date.now() - startTime;

        const content = response.choices[0]?.message?.content || '';

        return {
          content,
          model,
          provider: 'glm',
          tokensUsed: response.usage?.total_tokens,
        };
      } catch (error) {
        lastError = error as Error;
        console.error(`GLM調用失敗（嘗試 ${attempt + 1}/${maxRetries}）:`, error);

        if (attempt < maxRetries - 1) {
          const waitTime = Math.pow(2, attempt) * 1000;
          await new Promise((resolve) => setTimeout(resolve, waitTime));
        }
      }
    }

    throw new Error(`GLM調用失敗，已重試${maxRetries}次: ${lastError?.message}`);
  }

  // ============================================
  // 公開方法：智能調用（自動故障轉移）
  // ============================================

  /**
   * 智能調用AI，優先使用Claude，失敗時自動切換到GLM
   * @param messages 對話消息數組
   * @param options 可選配置
   * @returns AI回應
   */
  async call(
    messages: AIMessage[],
    options: AIRequestOptions & { preferredProvider?: AIProvider } = {}
  ): Promise<AIResponse> {
    const { preferredProvider = 'claude' } = options;

    if (preferredProvider === 'claude' && this.claudeClient) {
      try {
        return await this.claude(messages, options);
      } catch (error) {
        console.warn('Claude調用失敗，嘗試使用GLM作為備份:', error);
        if (this.glmClient) {
          return await this.glm(messages, options);
        }
        throw error;
      }
    }

    if (preferredProvider === 'glm' && this.glmClient) {
      try {
        return await this.glm(messages, options);
      } catch (error) {
        console.warn('GLM調用失敗，嘗試使用Claude作為備份:', error);
        if (this.claudeClient) {
          return await this.claude(messages, options);
        }
        throw error;
      }
    }

    // 默認優先使用可用的客戶端
    if (this.claudeClient) {
      return await this.claude(messages, options);
    }

    if (this.glmClient) {
      return await this.glm(messages, options);
    }

    throw new Error('沒有可用的AI客戶端');
  }

  // ============================================
  // JSON響應解析工具
  // ============================================

  /**
   * 解析AI返回的JSON，提取純淨的JSON對象
   * @param content AI返回的文本
   * @returns 解析後的JSON對象
   */
  static parseJSONResponse<T = any>(content: string): T {
    // 移除可能的markdown代碼塊標記
    let cleaned = content.trim();

    // 移除 ```json 和 ``` 標記
    cleaned = cleaned.replace(/^```json\s*/i, '');
    cleaned = cleaned.replace(/^```\s*/i, '');
    cleaned = cleaned.replace(/```\s*$/i, '');

    // 嘗試找到第一個完整的JSON對象
    const firstBrace = cleaned.indexOf('{');
    const lastBrace = cleaned.lastIndexOf('}');

    if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
      cleaned = cleaned.substring(firstBrace, lastBrace + 1);
    }

    try {
      return JSON.parse(cleaned) as T;
    } catch (error) {
      console.error('JSON解析失敗，內容:', cleaned);
      throw new Error(`AI返回的不是有效的JSON格式: ${error}`);
    }
  }

  // ============================================
  // 健康檢查
  // ============================================

  /**
   * 檢查客戶端狀態
   */
  healthCheck() {
    return {
      claude: !!this.claudeClient,
      glm: !!this.glmClient,
      claudeModel: this.config.claude?.model || 'claude-3-5-sonnet-20241022',
      glmModel: this.config.glm?.model || 'glm-4-flash',
    };
  }
}

// ============================================
// 單例模式 - 全局共享一個客戶端實例
// ============================================

let globalClient: AIClient | null = null;

export function getAIClient(config?: AIClientConfig): AIClient {
  if (!globalClient) {
    globalClient = new AIClient(config);
  }
  return globalClient;
}

export function resetAIClient() {
  globalClient = null;
}
