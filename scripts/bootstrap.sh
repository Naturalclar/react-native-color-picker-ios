#!/bin/sh
set -eu

cd "$(dirname "$0")/.."
node scripts/check-react-native-versions.cjs
yarn install --frozen-lockfile

# The root install runs Bob via prepare. Pack the same files npm would publish.
staging=$(mktemp -d)
trap 'rm -rf "$staging"' EXIT
npm pack --ignore-scripts --pack-destination "$staging" --silent
tar -xzf "$staging"/*.tgz -C "$staging"
node scripts/check-package.cjs "$staging/package"
rm -rf example/.local-package
mv "$staging/package" example/.local-package
yarn --cwd example install --frozen-lockfile
