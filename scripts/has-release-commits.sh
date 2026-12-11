#!/bin/sh
set -eu

last_tag=$(git describe --tags --match 'v[0-9]*' --abbrev=0 2>/dev/null || true)
range=HEAD
if [ -n "$last_tag" ]; then
  range="$last_tag..HEAD"
fi

# release-it falls back to a patch in CI when the preset has no recommendation.
# Match the conventionalcommits preset's bump types and breaking change markers.
commits=$(git rev-list "$range")
for commit in $commits; do
  subject=$(git show -s --format=%s "$commit")
  body=$(git show -s --format=%b "$commit")
  if printf '%s\n' "$subject" | grep -Eq '^[[:alnum:]_]+(\([^)]*\))?!: |^(feat|feature|fix|perf|revert)(\([^)]*\))?: ' ||
    printf '%s\n' "$body" | grep -Eq '^BREAKING[ -]CHANGE:'; then
    exit 0
  fi
done

exit 1
