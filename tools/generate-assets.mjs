import { mkdir, writeFile } from 'node:fs/promises';
import { deflateSync } from 'node:zlib';

const WIDTH = 1400;
const HEIGHT = 900;

const palette = {
  deep: [15, 19, 27, 255],
  ink: [26, 31, 42, 255],
  panel: [238, 244, 246, 255],
  panelDark: [39, 48, 61, 255],
  teal: [15, 139, 141, 255],
  coral: [228, 87, 46, 255],
  gold: [244, 211, 94, 255],
  white: [255, 255, 255, 255],
  soft: [166, 186, 199, 255],
};

function mix(a, b, amount) {
  return a.map((value, index) => {
    if (index === 3) return 255;
    return Math.round(value * (1 - amount) + b[index] * amount);
  });
}

function createCanvas(width, height, base) {
  const pixels = new Uint8Array(width * height * 4);
  for (let i = 0; i < pixels.length; i += 4) {
    pixels.set(base, i);
  }
  return { width, height, pixels };
}

function setPixel(canvas, x, y, color) {
  if (x < 0 || y < 0 || x >= canvas.width || y >= canvas.height) return;
  const index = (Math.floor(y) * canvas.width + Math.floor(x)) * 4;
  canvas.pixels.set(color, index);
}

function rect(canvas, x, y, width, height, color) {
  const xEnd = Math.min(canvas.width, x + width);
  const yEnd = Math.min(canvas.height, y + height);
  for (let yy = Math.max(0, y); yy < yEnd; yy += 1) {
    for (let xx = Math.max(0, x); xx < xEnd; xx += 1) {
      setPixel(canvas, xx, yy, color);
    }
  }
}

function line(canvas, x0, y0, x1, y1, color, thickness = 2) {
  const dx = Math.abs(x1 - x0);
  const dy = Math.abs(y1 - y0);
  const steps = Math.max(dx, dy);
  for (let i = 0; i <= steps; i += 1) {
    const t = steps === 0 ? 0 : i / steps;
    const x = Math.round(x0 + (x1 - x0) * t);
    const y = Math.round(y0 + (y1 - y0) * t);
    rect(canvas, x - Math.floor(thickness / 2), y - Math.floor(thickness / 2), thickness, thickness, color);
  }
}

function circle(canvas, cx, cy, radius, color) {
  const r2 = radius * radius;
  for (let y = cy - radius; y <= cy + radius; y += 1) {
    for (let x = cx - radius; x <= cx + radius; x += 1) {
      const dx = x - cx;
      const dy = y - cy;
      if (dx * dx + dy * dy <= r2) setPixel(canvas, x, y, color);
    }
  }
}

function addBackground(canvas) {
  for (let y = 0; y < canvas.height; y += 1) {
    const amount = y / canvas.height;
    const color = mix(palette.deep, palette.ink, amount * 0.7);
    for (let x = 0; x < canvas.width; x += 1) {
      const vignette = Math.min(0.4, Math.hypot(x - canvas.width * 0.68, y - canvas.height * 0.4) / 2000);
      const final = mix(color, [0, 0, 0, 255], vignette);
      setPixel(canvas, x, y, final);
    }
  }

  for (let x = 0; x < canvas.width; x += 70) {
    line(canvas, x, 0, x, canvas.height, [255, 255, 255, 18], 1);
  }
  for (let y = 0; y < canvas.height; y += 70) {
    line(canvas, 0, y, canvas.width, y, [255, 255, 255, 18], 1);
  }
}

function addPanels(canvas) {
  rect(canvas, 745, 170, 470, 285, [236, 244, 245, 230]);
  rect(canvas, 770, 205, 420, 38, palette.teal);
  rect(canvas, 790, 275, 110, 118, [255, 255, 255, 240]);
  rect(canvas, 930, 275, 110, 118, [255, 255, 255, 240]);
  rect(canvas, 1070, 275, 90, 118, [255, 255, 255, 240]);
  rect(canvas, 790, 415, 370, 12, palette.gold);

  rect(canvas, 850, 520, 360, 190, [39, 48, 61, 232]);
  rect(canvas, 875, 548, 95, 98, palette.teal);
  rect(canvas, 995, 548, 95, 98, palette.gold);
  rect(canvas, 1115, 548, 65, 98, palette.coral);
  rect(canvas, 875, 668, 305, 12, [255, 255, 255, 160]);

  rect(canvas, 1040, 90, 135, 50, palette.gold);
  rect(canvas, 1095, 92, 85, 46, palette.coral);
}

function addSystemMap(canvas) {
  const nodes = [
    [390, 250, palette.gold],
    [545, 190, palette.teal],
    [660, 320, palette.coral],
    [520, 470, palette.panel],
    [680, 585, palette.teal],
    [820, 470, palette.gold],
    [980, 590, palette.coral],
  ];

  const connections = [
    [0, 1],
    [1, 2],
    [2, 3],
    [3, 4],
    [4, 5],
    [5, 6],
    [2, 5],
    [1, 4],
  ];

  connections.forEach(([a, b]) => {
    line(canvas, nodes[a][0], nodes[a][1], nodes[b][0], nodes[b][1], [255, 255, 255, 95], 4);
  });

  nodes.forEach(([x, y, color], index) => {
    circle(canvas, x, y, 34, [255, 255, 255, 42]);
    circle(canvas, x, y, 22, color);
    rect(canvas, x - 42, y + 42, 84 + index * 3, 10, [255, 255, 255, 110]);
  });
}

function addDeviceLayer(canvas) {
  rect(canvas, 300, 645, 360, 80, [255, 255, 255, 32]);
  for (let i = 0; i < 8; i += 1) {
    const x = 326 + i * 38;
    rect(canvas, x, 668, 24, 36, i % 3 === 0 ? palette.coral : palette.teal);
    rect(canvas, x + 7, 654, 10, 14, palette.gold);
  }
  line(canvas, 300, 745, 1190, 745, [255, 255, 255, 95], 5);
}

function crc32(buffer) {
  let crc = -1;
  for (let i = 0; i < buffer.length; i += 1) {
    crc ^= buffer[i];
    for (let j = 0; j < 8; j += 1) {
      crc = (crc >>> 1) ^ (0xedb88320 & -(crc & 1));
    }
  }
  return (crc ^ -1) >>> 0;
}

function chunk(type, data) {
  const typeBuffer = Buffer.from(type);
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length, 0);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(Buffer.concat([typeBuffer, data])), 0);
  return Buffer.concat([length, typeBuffer, data, crc]);
}

function encodePng(canvas) {
  const header = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(canvas.width, 0);
  ihdr.writeUInt32BE(canvas.height, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const scanlines = Buffer.alloc((canvas.width * 4 + 1) * canvas.height);
  for (let y = 0; y < canvas.height; y += 1) {
    const rowStart = y * (canvas.width * 4 + 1);
    scanlines[rowStart] = 0;
    const sourceStart = y * canvas.width * 4;
    Buffer.from(canvas.pixels.buffer, sourceStart, canvas.width * 4).copy(scanlines, rowStart + 1);
  }

  return Buffer.concat([
    header,
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(scanlines, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

async function main() {
  const canvas = createCanvas(WIDTH, HEIGHT, palette.deep);
  addBackground(canvas);
  addSystemMap(canvas);
  addPanels(canvas);
  addDeviceLayer(canvas);

  await mkdir('public', { recursive: true });
  const png = encodePng(canvas);
  await writeFile('public/systems-workbench.png', png);
  await writeFile('public/og-image.png', png);
}

await main();
