#!/bin/sh
# يبني arcade/run3d.js من المصدر. G3 = مجلد فيه node_modules (three@0.188.0 و esbuild)
D=$(cd "$(dirname "$0")/.." && pwd); cd "$G3" && npx esbuild "$D/run3d/run.js" --bundle --format=esm --minify --alias:three=$G3/node_modules/three/build/three.module.js --alias:three/addons=$G3/node_modules/three/examples/jsm --outfile="$D/arcade/run3d.js"
