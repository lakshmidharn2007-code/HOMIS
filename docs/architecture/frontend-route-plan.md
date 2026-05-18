# Frontend Route and Layout Plan

## Route Groups

- `/auth/*`: public authentication flows
- `/patient/*`: self-service patient portal
- `/nurse/*`: vitals and result workflow portal
- `/doctor/*`: patient overview and consultation portal
- `/pharmacy/*`: fulfilment and inventory portal
- `/receptionist/*`: registration, appointments, room management portal
- `/unauthorized`: role mismatch handling

## Layout Strategy

- One shared shell component provides branding, navigation, and responsive spacing.
- Each role uses a role-specific nav set but the same layout primitives.
- High-frequency roles use denser dashboard information architecture.
- Patient UI prioritizes clarity, larger spacing, and payment/report discoverability.
- Future work: per-role feature flags and dynamic menu generation from claims.

