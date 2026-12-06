#!/bin/sh
# Bump the ?v= cache-bust number on every CSS/JS link in all pages. Run from anywhere.
cd "$(dirname "$0")/.." && sed -i '' -E "s/\?v=[0-9]+/?v=$(date +%s)/g" *.html && echo "Bumped to $(grep -o '?v=[0-9]*' index.html | head -1)"
