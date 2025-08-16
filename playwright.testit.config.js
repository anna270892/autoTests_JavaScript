import { defineConfig } from '@playwright/test';
import testitConfig from './tms.config.json';

export default defineConfig({
  reporter: [
    ['testit-adapter-playwright', testitConfig],
    ['allure-playwright'],
  ],
  use: {
    baseURL: 'http://localhost:0002',
    headless: true,
  },
});