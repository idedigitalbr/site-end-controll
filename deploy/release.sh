#!/usr/bin/env bash
set -euo pipefail
umask 077
cd /opt/endcontrol-site/cms
exec 9>/opt/endcontrol-site/cms/deploy.lock
flock -n 9 || { echo 'Another EndControl deploy is active'; exit 1; }
: "${RELEASE_ID:?release required}"
: "${BACKUP_DIR:?verified backup required}"
sha256sum -c "$BACKUP_DIR/SHA256SUMS"
source_dir="/opt/endcontrol-site/releases/$RELEASE_ID"
test -f "$source_dir/package-lock.json"
compose=(docker compose --env-file .env -f compose.yml)
: "${IMAGE_ARCHIVE:?prebuilt image archive required}"
: "${EXPECTED_IMAGE_ID:?expected image ID required}"
[[ "$EXPECTED_IMAGE_ID" =~ ^sha256:[0-9a-f]{64}$ ]]
test -f "$IMAGE_ARCHIVE"
docker load --input "$IMAGE_ARCHIVE"
image="endcontrol-next:$RELEASE_ID"
test "$(docker image inspect -f '{{.Id}}' "$image")" = "$EXPECTED_IMAGE_ID"
test "$(docker image inspect -f '{{index .Config.Labels "io.idedigital.deploy.project"}}' "$image")" = endcontrol
test "$(docker image inspect -f '{{index .Config.Labels "io.idedigital.deploy.release"}}' "$image")" = "$RELEASE_ID"
test "$(docker image inspect -f '{{.Os}}/{{.Architecture}}' "$image")" = linux/amd64
"${compose[@]}" up -d db
for i in $(seq 1 90); do
  state=$(docker inspect -f '{{.State.Health.Status}}' endcontrol-cms-db)
  [ "$state" != healthy ] || break
  sleep 2
done
test "$state" = healthy
# Production already owns persisted data. Routine releases never initialize or reimport it.
# Validate candidate templates and real uploaded assets in a read-only transaction.
check_published_content() {
  docker run --rm --network endcontrol_default --env-file .env.app --memory 768m \
    -e CMS_VERIFY_PUBLIC="${CMS_VERIFY_PUBLIC:-0}" \
    --mount type=volume,source=endcontrol_cms_media,target=/app/storage/media,readonly \
    "endcontrol-next:$RELEASE_ID" node --import tsx scripts/check-published-content.ts
}
CMS_BEFORE=$(check_published_content)
echo "$CMS_BEFORE"
# Schema migrations remain explicit/versioned. No seed, media import or bootstrap on routine deploys.
"${compose[@]}" run --rm --no-deps web npm run db:migrate
CMS_AFTER=$(check_published_content)
echo "$CMS_AFTER"
test "$CMS_BEFORE" = "$CMS_AFTER" || { echo 'Published content changed during migration; refusing release swap'; exit 1; }
docker run -d --name endcontrol-next-smoke --network endcontrol_default --env-file .env.app --memory 768m "endcontrol-next:$RELEASE_ID"
trap 'docker rm -f endcontrol-next-smoke >/dev/null 2>&1 || true' EXIT
for i in $(seq 1 60); do
  if docker exec endcontrol-next-smoke node -e "fetch('http://127.0.0.1:3000/api/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"; then ready=1; break; fi
  sleep 2
done
test "${ready:-0}" = 1
docker rm -f endcontrol-next-smoke
trap - EXIT
CMS_READY=$(check_published_content)
echo "$CMS_READY"
test "$CMS_AFTER" = "$CMS_READY" || { echo 'Published content changed during preparation; refusing release swap'; exit 1; }
"${compose[@]}" up -d web
for i in $(seq 1 60); do
  state=$(docker inspect -f '{{.State.Health.Status}}' endcontrol-web)
  [ "$state" != healthy ] || break
  sleep 2
done
if [ "$state" != healthy ]; then
  echo 'Healthcheck failed; do not switch to legacy static service or restore database automatically. Preserve CMS volumes and assess compatible application rollback.'
  exit 1
fi
health_ok=0
for i in $(seq 1 30); do
  if curl --fail --silent --show-error https://endcontrol.suporteide.digital/api/health; then health_ok=1; break; fi
  echo "Health publico ainda nao respondeu 200 (tentativa $i), aguardando..."
  sleep 5
done
test "$health_ok" = 1
test "$(docker inspect -f '{{.Image}}' endcontrol-web)" = "$EXPECTED_IMAGE_ID"
CMS_LIVE=$(CMS_VERIFY_PUBLIC=1 check_published_content)
echo "$CMS_LIVE"
python3 "$source_dir/deploy/docker_retention.py" --project endcontrol --repository endcontrol-next --active-tag "$RELEASE_ID" --keep-releases 3 --health-container endcontrol-web || echo 'Retention plan unavailable; images preserved'
echo 'RELEASE_HEALTHY'
