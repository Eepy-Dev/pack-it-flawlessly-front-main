#!/bin/sh
set -eu

gateway_url=${API_GATEWAY_BASE_URL:-}
case "$gateway_url" in
  http://*|https://*|'') ;;
  *) echo "API_GATEWAY_BASE_URL debe ser una URL HTTP(S) absoluta" >&2; exit 1 ;;
esac

printf 'window.__PACKIT_RUNTIME_CONFIG__ = { apiGatewayBaseUrl: "%s" };\n' "$gateway_url" \
  > /usr/share/nginx/html/runtime-config.js
