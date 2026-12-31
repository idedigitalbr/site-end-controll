# Docker deployment — EndControl

Authorized on 2026-11-25 for the `endcontrol` stack at
https://endcontrol.suporteide.digital. The separate `sistema-endcontrol` stack
must remain untouched. Earlier native/systemd runbooks are historical alternatives.

The operator keeps Compose and private `.env`, `.env.app`, `.env.db` files in
`/opt/endcontrol-site/cms`, mode 0600. Sources are immutable Git archives at
`/opt/endcontrol-site/releases/<full-commit>`. MySQL and uploads use the named
volumes `endcontrol_cms_db` and `endcontrol_cms_media`. No database port is published.

The private `.env` also contains `LOCAL_IMPORT_DATABASE_URL`, using the same CMS
database credentials but host `127.0.0.1`. The `media-import` tool shares the MySQL
network namespace to honor the original importer's localhost-only restriction.
It does not expose a database port or weaken the importer guard.

Before the initial switch, the original static image, inspect metadata and entire
project were backed up at `/var/backups/endcontrol/pre-next-20261125T163312Z`.
Both compressed archives passed integrity checks and SHA-256 verification.
The original static container had no mounted volumes and no database.

GitHub Actions runs CMS tests and builds the exact Git SHA on its hosted Linux amd64 runner. For production, it transfers the compressed image and source archives via verified SSH, checking disk capacity and SHA-256 manifests. PRs build only; no SSH is used.

Run `release.sh` on the host with `RELEASE_ID`, `BACKUP_DIR`, `IMAGE_ARCHIVE` and `EXPECTED_IMAGE_ID` provided in the environment. It serializes deploys, loads and verifies the prebuilt image (ID, labels and architecture; **never builds on the VPS**),
checks published content against the candidate in a read-only database transaction and read-only media mount, runs versioned migrations without running seeds/import/bootstrap, runs an isolated smoke container, switches
the existing service, and checks HTTPS health. Initial provisioning (seed, media import and admin bootstrap) is a separate explicit activity, never part of routine production releases. Never copy local development users into production.

Image retention runs in plan mode, preserving all releases; no automatic image,
volume or backup deletion is enabled. The project helper supports a reviewed
three-release policy after enough releases exist. Other project caches are untouched.

Rollback: preserve the CMS volumes and database. A compatible previous CMS image can be selected after validating its schema/template compatibility with the current published data. Do not automatically revert to the old static service, restore a full database, or remove media volumes. Back up live MySQL and uploaded media consistently before schema changes.

Do not run the initial bootstrap workflow against an existing production database.

Deploy credentials must be restricted to trusted production workflows. For repositories accepting untrusted same-repository contributors, move SSH credentials to a protected GitHub production environment restricted to main before admitting those contributors; step conditions alone are not an authorization boundary. Failed release transfers are removed from their unique staging directory; backup and release history remain intact. A network interruption during upload may require manual cleanup of that attempt's directory only.

## Permanent CMS content integrity rule

Client content, including uploaded media, deliberate removals, published versions and drafts, belongs to persistent MySQL and media volumes, not the release source tree. A code deployment must not overwrite or initialize any client content. A renamed route or editable field needs a backward-compatible alias or separately reviewed migration. For existing production, the deploy checks every published version with the candidate renderer and editor, referenced media records/files, and a fingerprint of published pointers/content before migration and before swap. Any incompatible template, missing media, or changed fingerprint blocks the release. An intentional data migration needs a separately reviewed backup and reconciliation plan. Never restore the full production database merely to roll back code; use current versions and granular recovery with audit evidence. During a renderer mismatch, editing is blocked instead of opening an editable default-filled document. Public rendering retains separately compatible fields without rewriting history.

Inline editor publish/restore must include the version ID loaded by the client; a stale or legacy tab gets HTTP 409, while the database transaction locks the page row. Do not update the editor's base revision from the revisions list. Reload older tabs after upgrades.
