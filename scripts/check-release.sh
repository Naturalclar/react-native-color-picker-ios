#!/bin/sh
set -eu

cd "$(dirname "$0")/.."
yarn bootstrap
yarn example build:ios

cd example
pod install --project-directory=ios

build_dir=$(mktemp -d)
trap 'rm -rf "$build_dir"' EXIT
xcodebuild build \
  -workspace ios/Example.xcworkspace \
  -scheme Example \
  -configuration Debug \
  -destination 'generic/platform=iOS Simulator' \
  -derivedDataPath "$build_dir" \
  -quiet \
  CODE_SIGNING_ALLOWED=NO COMPILER_INDEX_STORE_ENABLE=NO
