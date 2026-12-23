export type HttpMethod = "GET" | "POST" | "PUT" | "DELETE";

export interface HttpRequest {
  readonly method: HttpMethod;
  readonly url: string;
  readonly headers: Readonly<Record<string, string>>;
  readonly query: Readonly<Record<string, string>>;
  readonly body?: unknown;
  readonly timeoutMs: number;
}

export class HttpRequestBuilder {
  private method: HttpMethod = "GET";
  private url = "";
  private headers: Record<string, string> = {};
  private query: Record<string, string> = {};
  private body?: unknown;
  private timeoutMs = 5_000;

  setMethod(method: HttpMethod): this {
    this.method = method;
    return this;
  }

  setUrl(url: string): this {
    this.url = url;
    return this;
  }

  addHeader(key: string, value: string): this {
    this.headers[key] = value;
    return this;
  }

  addQueryParam(key: string, value: string): this {
    this.query[key] = value;
    return this;
  }

  setBody(body: unknown): this {
    this.body = body;
    return this;
  }

  setTimeoutMs(timeoutMs: number): this {
    if (timeoutMs <= 0) {
      throw new Error("Timeout must be greater than 0");
    }
    this.timeoutMs = timeoutMs;
    return this;
  }

  build(): HttpRequest {
    if (!this.url.trim()) {
      throw new Error("Request URL is required");
    }
    if ((this.method === "GET" || this.method === "DELETE") && this.body !== undefined) {
      throw new Error(`${this.method} requests cannot include a body`);
    }

    const request: HttpRequest = Object.freeze({
      method: this.method,
      url: this.url,
      headers: Object.freeze({ ...this.headers }),
      query: Object.freeze({ ...this.query }),
      ...(this.body !== undefined ? { body: this.body } : {}),
      timeoutMs: this.timeoutMs,
    });

    return request;
  }
}
