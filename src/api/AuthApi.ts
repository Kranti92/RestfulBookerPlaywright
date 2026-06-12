import type { APIRequestContext } from '@playwright/test';
import type { TokenRequest, TokenResponse } from '../models/Booking';

export class AuthApi {
  constructor(private readonly request: APIRequestContext) {}

  async createToken(payload: TokenRequest) {
    const response = await this.request.post('/auth', { data: payload });
    const body: TokenResponse = await response.json();
    return { response, body };
  }

  async getValidToken(): Promise<string> {
    const username = process.env.AUTH_USERNAME;
    const password = process.env.AUTH_PASSWORD;

    if (!username || !password) {
      throw new Error('AUTH_USERNAME or AUTH_PASSWORD not set in environment');
    }

    const { response, body } = await this.createToken({ username, password });

    if (!response.ok()) {
      throw new Error(`Auth request failed with status ${response.status()}`);
    }

    if (!body.token) {
      throw new Error(`Token not returned. Reason: ${body.reason ?? 'unknown'}`);
    }

    return body.token;
  }
}
