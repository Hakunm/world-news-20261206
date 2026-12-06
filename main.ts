// World in One Day — Sunday, 6 December 2026 (Edition v3)
// Node 22 standard-library-only entrypoint for make.fun news-image-20261206.
// Copies the deterministically rendered archival editorial broadsheet (entry.png) to /output/entry.png
// and verifies image format, dimensions (<= 1024x1024), and byte cap (<= 1 MiB).

import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LIMITS = {
  maxBytes: 1_048_576,
  maxWidth: 1024,
  maxHeight: 1024,
} as const;

interface ImageProbe {
  kind: 'png' | 'jpeg';
  width: number;
  height: number;
}

function inspectImageBytes(buf: Uint8Array): ImageProbe | null {
  const u16 = (offset: number): number => (buf[offset]! << 8) | buf[offset + 1]!;
  const u32 = (offset: number): number =>
    ((buf[offset]! << 24) | (buf[offset + 1]! << 16) | (buf[offset + 2]! << 8) | buf[offset + 3]!) >>> 0;

  // Check PNG signature + IHDR chunk
  if (
    buf.length >= 24 &&
    buf[0] === 0x89 &&
    buf[1] === 0x50 &&
    buf[2] === 0x4e &&
    buf[3] === 0x47 &&
    buf[4] === 0x0d &&
    buf[5] === 0x0a &&
    buf[6] === 0x1a &&
    buf[7] === 0x0a &&
    buf[12] === 0x49 &&
    buf[13] === 0x48 &&
    buf[14] === 0x44 &&
    buf[15] === 0x52
  ) {
    return { kind: 'png', width: u32(16), height: u32(20) };
  }

  // Check JPEG SOI + SOF frame marker
  if (buf.length >= 4 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    let cursor = 2;
    while (cursor + 9 <= buf.length && buf[cursor] === 0xff) {
      const marker = buf[cursor + 1]!;
      if (marker === 0xff) {
        cursor += 1;
      } else if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd8)) {
        cursor += 2;
      } else if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
        return { kind: 'jpeg', width: u16(cursor + 7), height: u16(cursor + 5) };
      } else if (marker === 0xd9 || marker === 0xda) {
        return null;
      } else {
        cursor += 2 + u16(cursor + 2);
      }
    }
  }

  return null;
}

function run(): void {
  const sourceUrl = new URL('./entry.png', import.meta.url);
  const payload = readFileSync(sourceUrl);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  mkdirSync(outDir, { recursive: true });
  const destination = join(outDir, 'entry.png');
  writeFileSync(destination, payload);

  const probe = inspectImageBytes(payload);
  const issues: string[] = [];
  if (payload.byteLength > LIMITS.maxBytes) {
    issues.push(`size ${payload.byteLength} exceeds ${LIMITS.maxBytes} bytes`);
  }
  if (!probe) {
    issues.push('unrecognized PNG/JPEG header');
  } else if (
    probe.width < 1 ||
    probe.height < 1 ||
    probe.width > LIMITS.maxWidth ||
    probe.height > LIMITS.maxHeight
  ) {
    issues.push(`dimensions ${probe.width}x${probe.height} outside 1..1024`);
  }

  if (issues.length > 0) {
    console.error(`entry.png gate violation: ${issues.join('; ')}`);
    process.exitCode = 1;
    return;
  }

  const sha256 = createHash('sha256').update(payload).digest('hex');
  console.log(
    `wrote ${destination} (${probe!.kind.toUpperCase()} ${probe!.width}x${probe!.height}, ${payload.byteLength} bytes, sha256=${sha256.slice(0, 16)})`
  );
}

run();
