# Authentication and Authorization

The foundation defines generic authenticated-user and permission types. Login and dashboard routes exist, and Proxy redirects dashboard access when the configured session cookie is absent.

No role names or permissions are claimed from an unseen Laravel backend. Navigation permission filtering is data-driven but is not a security boundary.

The Laravel backend must enforce organization, ward, role and permission restrictions.
