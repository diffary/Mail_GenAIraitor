/** Превышен лимит запросов к провайдеру (HTTP 429). Триггерит fallback на mock. */
export class RateLimitError extends Error {
  constructor(message = "Превышен дневной лимит запросов к Gemini") {
    super(message);
    this.name = "RateLimitError";
  }
}

/** Любая другая ошибка провайдера AI (нет ключа, 5xx, пустой ответ и т.п.). */
export class AIProviderError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "AIProviderError";
  }
}
