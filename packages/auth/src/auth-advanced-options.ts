import type { BetterAuthOptions } from "better-auth";

export function authAdvancedOptions(
  ipAddressHeader: string,
  embeddedCookies?: boolean,
): NonNullable<BetterAuthOptions["advanced"]> {
  return {
    ipAddress: { ipAddressHeaders: [ipAddressHeader] },
    ...(embeddedCookies
      ? {
          cookies: {
            session_token: {
              attributes: { sameSite: "none", secure: true, partitioned: true },
            },
          },
        }
      : {}),
  };
}
