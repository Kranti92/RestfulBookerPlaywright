import { defineConfig } from '@playwright/test';
import * as dotenv from 'dotenv';

dotenv.config();

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,        // API tests run sequentially to avoid data conflicts
  retries: 1,                  // retry once on flake
  timeout: 30_000,
  expect: { timeout: 10_000 },

  reporter: [
    ['list'],                  // console output while running
    ['html', {
      outputFolder: 'reports/html',
      open: 'never'
    }]
  ],

  use: {
    baseURL: process.env.BASE_URL ?? 'https://restful-booker.herokuapp.com',
    ignoreHTTPSErrors: true,   // corporate proxy intercepts SSL
    extraHTTPHeaders: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    },
  },
});
