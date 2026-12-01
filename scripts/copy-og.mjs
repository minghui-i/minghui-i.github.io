import { copyFileSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Static hosts serve this file by extension. The exported route has no
// extension, so social sites would not treat it as a PNG.
const out = join(import.meta.dirname, "..", "out");
copyFileSync(join(out, "opengraph-image"), join(out, "opengraph-image.png"));

const imageUrl = /\/opengraph-image\?[A-Za-z0-9]+/g;

function rewrite(directory) {
  for (const name of readdirSync(directory)) {
    const file = join(directory, name);
    if (statSync(file).isDirectory()) {
      rewrite(file);
      continue;
    }
    if (!name.endsWith(".html") && !name.endsWith(".txt")) continue;
    const text = readFileSync(file, "utf8");
    const next = text.replace(imageUrl, "/opengraph-image.png");
    if (next !== text) writeFileSync(file, next);
  }
}

rewrite(out);
