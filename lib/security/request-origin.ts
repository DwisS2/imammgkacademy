function firstForwardedValue(value: string | null) {
  return value?.split(",", 1)[0]?.trim() || null;
}

function asOrigin(value: string | null) {
  if (!value) return null;
  try {
    return new URL(value).origin;
  } catch {
    return null;
  }
}

/**
 * Check browser same-origin requests while remaining compatible with a
 * trusted reverse proxy. APP_ORIGIN should be set to the public canonical
 * origin in production (for example, https://app.example.com).
 */
export function isSameRequestOrigin(request: Request) {
  const origin = asOrigin(request.headers.get("origin"));
  if (!origin) return true;

  const configuredOrigin = asOrigin(
    process.env.APP_ORIGIN ?? process.env.NEXT_PUBLIC_APP_URL ?? null,
  );
  if (configuredOrigin) return origin === configuredOrigin;

  const forwardedProto = firstForwardedValue(
    request.headers.get("x-forwarded-proto"),
  );
  const forwardedHost = firstForwardedValue(
    request.headers.get("x-forwarded-host"),
  );
  const forwardedOrigin =
    forwardedProto && forwardedHost
      ? asOrigin(`${forwardedProto}://${forwardedHost}`)
      : null;

  return origin === (forwardedOrigin ?? new URL(request.url).origin);
}
