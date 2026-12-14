# Routing Strategy

Routes are locale-prefixed with `/{locale}` for Nepali and English.

Current routes:
- `/[locale]`: public localized home.
- `/[locale]/login`: authentication layout.
- `/[locale]/unauthorized`: authorization result page.
- `/[locale]/dashboard`: protected dashboard shell.
- `/[locale]/verify`: public verification shell.

The Next.js Proxy handles locale routing and redirects unauthenticated dashboard requests to login. Authentication is UI protection only.
