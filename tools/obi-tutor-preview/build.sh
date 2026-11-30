#!/usr/bin/env bash
set -euo pipefail

source_dir=$(realpath "$1")
output_dir=$(realpath -m "$2")
preview_dir=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)
runtime_version=0.29.4
runtime_dir=$(mktemp -d)
trap 'rm -rf "$runtime_dir"' EXIT

cd "$source_dir"
git apply "$preview_dir/frontend.patch"
cp "$preview_dir/browser-request.ts" "$preview_dir/tutor.worker.ts" frontend/src/
cp "$preview_dir/browser_api.py" .

cd frontend
npm ci
npm run build -- --base=/obi-tutor/ --outDir "$output_dir"

cd "$source_dir"
python3 -m zipfile -c "$output_dir/tutor.zip" obi_tutor browser_api.py
cp LICENSE "$output_dir/LICENSE.txt"

cd "$runtime_dir"
npm pack "pyodide@$runtime_version" --ignore-scripts --silent
tar -xzf "pyodide-$runtime_version.tgz"
install -d "$output_dir/python"
cp package/{pyodide.mjs,pyodide.asm.js,pyodide.asm.wasm,pyodide-lock.json,python_stdlib.zip} "$output_dir/python/"
curl --fail --silent --show-error --location --retry 3 \
  "https://raw.githubusercontent.com/pyodide/pyodide/$runtime_version/LICENSE" \
  -o "$output_dir/python/LICENSE.txt"
