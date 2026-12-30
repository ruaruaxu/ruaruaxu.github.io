#!/bin/sh
# Rebuild index.html in the repository root. Run from anywhere. Needs python3 with pyyaml, pillow and numpy.
cd "$(dirname "$0")" || exit 1
SITE_REPO=.. SITE_OUT=.. SITE_IMG=../assets/pacific/img/ SITE_TH=../assets/pacific/th/ python3 src/next/build.py --site
