#!/usr/bin/env bash
# Owner-run: configures SMTP for the enquiry form on Hostinger. The password is typed here (hidden),
# sent over SSH straight into domains/stonava.lt/private/inquiry/config.php (0600) and never stored locally or in Git.
#   bash deploy/inquiry/setup-mail.sh [hostinger|iv]   (default hostinger: mail moved 2026-11-28)
# Sends as info@stonava.lt; every enquiry goes to all addresses in TO_LIST.
set -euo pipefail
PROVIDER="${1:-hostinger}"
case "$PROVIDER" in
  hostinger) HOST=smtp.hostinger.com ;;   # current mailboxes (since 2026-11-28)
  iv) HOST=anona.serveriai.lt ;;          # old Interneto Vizija mailbox (rollback only)
  *) echo "usage: $0 [iv|hostinger]"; exit 1 ;;
esac
KEY="${STONAVA_SSH_KEY:-$HOME/.ssh/stonava_hostinger}"
SSH=(ssh -i "$KEY" -o IdentitiesOnly=yes -p 65002 u589880835@92.112.182.80)
USER_ADDR=info@stonava.lt
TO_LIST="'info@stonava.lt', 'rokas@stonava.lt'"
read -r -s -p "Slaptažodis pašto dėžutei $USER_ADDR ($HOST): " PASS; echo
[ -n "$PASS" ] || { echo "Tuščias slaptažodis"; exit 1; }
SALT=$(head -c 32 /dev/urandom | base64 | tr -d '/+=' | head -c 40)
"${SSH[@]}" "set -e; umask 077; mkdir -p domains/stonava.lt/private/inquiry; cat > domains/stonava.lt/private/inquiry/config.php.new" <<CFG
<?php return [
  'smtp_host' => '$HOST', 'smtp_port' => 465,
  'smtp_user' => '$USER_ADDR', 'smtp_pass' => base64_decode('$(printf '%s' "$PASS" | base64 | tr -d '\n')'),
  'from' => '$USER_ADDR', 'to' => [$TO_LIST], 'salt' => '$SALT',
];
CFG
unset PASS
"${SSH[@]}" "set -e; cd domains/stonava.lt/private/inquiry; [ -f config.php ] && cp config.php config.php.bak-\$(date +%Y%m%d-%H%M%S); mv config.php.new config.php; chmod 600 config.php; php handler.php check && php handler.php test"
