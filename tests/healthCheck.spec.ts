import { test, expect } from '../src/fixtures/apiFixtures';

test.describe('Health Check', () => {
  test('GET /ping returns 201 — API is up', async ({ pingApi }) => {
    const { response } = await pingApi.ping();
    expect(response.status()).toBe(201);
  });
});
