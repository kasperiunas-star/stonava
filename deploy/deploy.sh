#!/usr/bin/env bash
# STONAVA production deploy (static Vite build → Hostinger). Run from the repo root in Git Bash:
#   bash deploy/deploy.sh            # build + upload
#   FORCE_CANONICAL=true bash deploy/deploy.sh   # once SSL covers stonava.lt + www.stonava.lt
# Uploads ONLY dist/. Previous public_html is archived to private/backups/releases/ first.
set -euo pipefail

KEY="${STONAVA_SSH_KEY:-$HOME/.ssh/stonava_hostinger}"
REMOTE="u589880835@92.112.182.80"
PORT=65002
SITE="domains/stonava.lt"
SSH=(ssh -i "$KEY" -o IdentitiesOnly=yes -o BatchMode=yes -p "$PORT" "$REMOTE")

[ -z "$(git status --porcelain)" ] || { echo "Working tree not clean — commit first."; exit 1; }
COMMIT=$(git rev-parse --short HEAD)
VERSION=$(node -p "require('./package.json').version")
STAMP=$(date -u +%Y%m%d-%H%M%S)

# Enquiry form: server endpoint only when the SMTP config exists on the server (deploy/inquiry/setup-mail.sh);
# otherwise the form keeps the mailto hand-off. The handler itself lives outside the web root.
if "${SSH[@]}" "test -f $SITE/private/inquiry/config.php"; then FORM_ENDPOINT=/api/inquiry.php; else FORM_ENDPOINT=; fi
# Git Bash (MSYS) would rewrite "/api/..." into a Windows path for node — exclude the VITE_ variables
export MSYS_NO_PATHCONV=1 MSYS2_ENV_CONV_EXCL="VITE_"
export VITE_FORM_ENDPOINT="$FORM_ENDPOINT"
export VITE_SITE_URL=https://www.stonava.lt VITE_ALLOW_INDEXING=true VITE_FORCE_CANONICAL="${FORCE_CANONICAL:-false}"
npm run build
grep -rlq "localhost\|example\.com" dist && { echo "dev URL found in dist"; exit 1; }
printf '{"version":"%s","commit":"%s","built":"%s","canonicalRedirect":%s}\n' "$VERSION" "$COMMIT" "$STAMP" "$VITE_FORCE_CANONICAL" > dist/version.json

"${SSH[@]}" "set -e; umask 077; mkdir -p $SITE/private/inquiry; cat > $SITE/private/inquiry/handler.php.new && mv $SITE/private/inquiry/handler.php.new $SITE/private/inquiry/handler.php && php -l $SITE/private/inquiry/handler.php >/dev/null" < deploy/inquiry/handler.php
"${SSH[@]}" "set -e; umask 077; mkdir -p $SITE/private/backups/releases; \
  tar -czf $SITE/private/backups/releases/public_html-$STAMP.tgz -C $SITE public_html; \
  ls -1t $SITE/private/backups/releases/*.tgz | tail -n +6 | xargs -r rm -f"
tar -czf - -C dist . | "${SSH[@]}" "set -e; T=\$(mktemp -d $SITE/private/upload.XXXX); tar -xzf - -C \$T; \
  find \$T -type d -exec chmod 755 {} +; find \$T -type f -exec chmod 644 {} +; \
  rm -rf $SITE/public_html.old; mv $SITE/public_html $SITE/public_html.old; mv \$T $SITE/public_html; chmod 755 $SITE/public_html; \
  rm -rf $SITE/public_html.old"
echo "deployed v$VERSION ($COMMIT) at $STAMP, canonical redirect: $VITE_FORCE_CANONICAL, form endpoint: ${FORM_ENDPOINT:-mailto}"
