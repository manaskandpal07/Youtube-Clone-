import fs from 'node:fs';
import path from 'node:path';

const source = path.resolve('backend/uploads');
const target = path.resolve('frontend/dist/uploads');

if (!fs.existsSync(source)) process.exit(0);

fs.mkdirSync(target, { recursive: true });

for (const entry of fs.readdirSync(source, { withFileTypes: true })) {
    if (entry.isFile()) {
        fs.copyFileSync(path.join(source, entry.name), path.join(target, entry.name));
    }
}
