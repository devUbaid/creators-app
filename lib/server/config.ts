/**
 * The demo account that is created in an empty database, and the fixed verification code (no SMS is sent). Values come
 * from env vars (see .env.example) with demo defaults.
 */
export const demoConfig = {
  email: (process.env.DEMO_EMAIL ?? "aanya@example.com").toLowerCase(),
  password: process.env.DEMO_PASSWORD ?? "Creators@123",
  username: (process.env.DEMO_USERNAME ?? "aanya").toLowerCase(),
  otp: process.env.DEMO_OTP ?? "123456",
};
