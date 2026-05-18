# Security Decisions

- RS256 JWT access tokens with shorter patient expiry and longer staff expiry.
- Refresh token rotation will be Redis-backed and revocable per device/session.
- Audit log is append-only and intended for seven-year retention at storage policy level.
- Hosted checkout keeps card data outside application servers.
- Medical assets are stored in private object storage and exposed only via short-lived signed URLs.
- Response minimization is enforced through server-side field filters, not just frontend hiding.
- Login and sensitive actions are designed for IP, user-agent, and request ID capture.

