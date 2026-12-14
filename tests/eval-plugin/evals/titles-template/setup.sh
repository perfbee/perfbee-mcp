#!/usr/bin/env bash
# Copies the case's site code into the run's working folder, where the agent may edit it.
set -euo pipefail
cp -R "$(dirname "$0")/shop-app" ./shop-app
