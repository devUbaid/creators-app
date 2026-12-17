/** Mock-backend configuration. Values come from env vars (see .env.example) with demo defaults. */
export const demoConfig = {
  email: (process.env.DEMO_EMAIL ?? "aanya@example.com").toLowerCase(),
  password: process.env.DEMO_PASSWORD ?? "Creators@123",
  otp: process.env.DEMO_OTP ?? "123456",
  takenUsername: (process.env.DEMO_TAKEN_USERNAME ?? "aanya").toLowerCase(),
};
