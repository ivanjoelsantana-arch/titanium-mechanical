#!/bin/zsh
# build-titanium.sh — builds the Titanium Mechanical site into dist/titanium/
# Photos live in work/titanium/ (real photos from titaniummechanical.ca). Copy edits: change site.config.mjs and re-run.
cd "$(dirname "$0")"
node stamp-titanium.mjs && echo "BUILD DONE -> dist/titanium/ (serve dist/ and open /titanium/)"
