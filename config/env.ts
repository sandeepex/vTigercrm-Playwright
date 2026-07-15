import 'dotenv/config';

export const ENV = {
  // Application URL
  BASE_URL: process.env.APP_BASE_URL || 'http://localhost:8888/',

  // Login Credentials
  USERNAME: process.env.APP_USERNAME || 'admin',
  PASSWORD: process.env.APP_PASSWORD || 'saroj',

  // Browser Configuration
  BROWSER: process.env.BROWSER || 'chromium',
  // String 'false' ko boolean false mein convert karne ke liye
  HEADLESS: process.env.HEADLESS === 'true',

  // Timeouts (String ko Number mein convert karna zaroori hai)
  ACTION_TIMEOUT: Number(process.env.ACTION_TIMEOUT) || 15000,
  NAVIGATION_TIMEOUT: Number(process.env.NAVIGATION_TIMEOUT) || 30000,
  EXPECT_TIMEOUT: Number(process.env.EXPECT_TIMEOUT) || 10000,
};