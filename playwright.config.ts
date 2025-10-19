import { defineConfig, devices } from '@playwright/test';
import dotenv from "dotenv";
dotenv.config({ path: `env/${process.env.ENV || "staging"}.env` });
export default defineConfig({
  testDir: './src/tests',
  fullyParallel: true,
  use:{
    headless:false,
    viewport: { width: 1366, height: 768 },
    video: 'off',
    screenshot: 'off',
    trace: 'off'
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    }
  ],
  reporter: [
    ['list'], 
    ['allure-playwright'] 
  ]
});
