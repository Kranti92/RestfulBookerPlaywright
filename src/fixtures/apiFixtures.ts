import { test as base } from '@playwright/test';
import { AuthApi }    from '../api/AuthApi';
import { BookingApi } from '../api/BookingApi';
import { PingApi }    from '../api/PingApi';

type ApiFixtures = {
  authApi:    AuthApi;
  bookingApi: BookingApi;
  pingApi:    PingApi;
  authToken:  string;
};

export const test = base.extend<ApiFixtures>({
  authApi: async ({ request }, use) => {
    await use(new AuthApi(request));
  },

  bookingApi: async ({ request }, use) => {
    await use(new BookingApi(request));
  },

  pingApi: async ({ request }, use) => {
    await use(new PingApi(request));
  },

  // Fetches a valid token once per test that needs it
  authToken: async ({ request }, use) => {
    const token = await new AuthApi(request).getValidToken();
    await use(token);
  },
});

export { expect } from '@playwright/test';
