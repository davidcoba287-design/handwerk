#!/usr/bin/env bash
set -euo pipefail
rm -rf dist
mkdir -p dist
cp index.html styles.css script.js logo.svg app.config.ts dist/
cp -r public/. dist/
cp public/manus-routes.json dist/manus-routes.json
