export const testAmount = 50000;

export function testConfig(requestOrigin?: string) {
  const key = process.env.PAYSTACK_TEST_SECRET_KEY?.trim();
  if (process.env.VERCEL_ENV === "preview" && key?.startsWith("sk_test_") &&
      requestOrigin === "https://test.vemarsconsultancy.co.ke") {
    return {key, origin: requestOrigin};
  }
  const origin = process.env.VERCEL_ENV === "preview"
    ? (process.env.VERCEL_URL ? "https://" + process.env.VERCEL_URL : undefined)
    : process.env.PAYSTACK_TEST_ORIGIN;
  if (!key?.startsWith("sk_test_") || !origin || process.env.VERCEL_ENV === "production") return null;
  const local = /^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(origin);
  const preview = process.env.VERCEL_ENV === "preview" && origin === "https://" + process.env.VERCEL_URL;
  return local || preview ? {key,origin} : null;
}
