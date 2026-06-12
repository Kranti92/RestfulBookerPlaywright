import { test, expect } from '../src/fixtures/apiFixtures';

test.describe('Auth — POST /auth', () => {
  test('valid credentials return a token', async ({ authApi }) => {
    const { response, body } = await authApi.createToken({
      username: 'admin',
      password: 'password123',
    });

    expect(response.status()).toBe(200);
    expect(body.token).toBeDefined();
    expect(typeof body.token).toBe('string');
    expect(body.token!.length).toBeGreaterThan(0);
  });

  test('invalid credentials return Bad credentials reason', async ({ authApi }) => {
    const { response, body } = await authApi.createToken({
      username: 'wrong_user',
      password: 'wrong_pass',
    });

    // API always responds 200 but with reason field on bad credentials
    expect(response.status()).toBe(200);
    expect(body.reason).toBe('Bad credentials');
    expect(body.token).toBeUndefined();
  });
});
