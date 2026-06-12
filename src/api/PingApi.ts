import type { APIRequestContext } from '@playwright/test';

export class PingApi {
  constructor(private readonly request: APIRequestContext) {}

  async ping() {
    const response = await this.request.get('/ping');
    return { response };
  }
}
