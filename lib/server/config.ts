// demo account and otp, can be changed from env
export const demoConfig = {
  email: (process.env.DEMO_EMAIL ?? "aanya@example.com").toLowerCase(),
  password: process.env.DEMO_PASSWORD ?? "Creators@123",
  username: (process.env.DEMO_USERNAME ?? "aanya").toLowerCase(),
  otp: process.env.DEMO_OTP ?? "123456",
};
