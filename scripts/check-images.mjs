import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const ROOT = process.cwd();
const IMAGES_DIR = path.join(ROOT, "images");
const IMAGE_EXT_RE = /\.(jpg|jpeg|png|webp|gif)$/i;
const FIX_MODE = process.argv.includes("--fix");

const SPECS = {
  hero: { label: "Hero Slideshow", targetWidth: 1200, targetHeight: 675, minWidth: 800, minHeight: 450, minRatio: 1.25, maxRatio: 2.2 },
  "home-about-main": { label: "Home Story Main", targetWidth: 1200, targetHeight: 900, minWidth: 600, minHeight: 450, minRatio: 0.7, maxRatio: 1.65 },
  "home-about-secondary": { label: "Home Story Square", targetWidth: 900, targetHeight: 900, minWidth: 500, minHeight: 500, minRatio: 0.8, maxRatio: 1.25 },
  "about-banner": { label: "Page Banner", targetWidth: 1200, targetHeight: 675, minWidth: 800, minHeight: 450, minRatio: 1.3, maxRatio: 2.3 },
  about: { label: "About Photo", targetWidth: 800, targetHeight: 600, minWidth: 600, minHeight: 400, minRatio: 1.1, maxRatio: 1.85 },
  programs: { label: "Program Photo", targetWidth: 1200, targetHeight: 800, minWidth: 700, minHeight: 450, minRatio: 1.1, maxRatio: 2.0 },
  testimonials: { label: "Testimonial Avatar", targetWidth: 500, targetHeight: 500, minWidth: 300, minHeight: 300, minRatio: 0.75, maxRatio: 1.35 },
  contact: { label: "Contact Region", targetWidth: 1200, targetHeight: 600, minWidth: 700, minHeight: 350, minRatio: 1.4, maxRatio: 2.5 },
  gallery: { label: "Gallery Photo", targetWidth: 1200, targetHeight: 900, minWidth: 500, minHeight: 400, minRatio: 0.65, maxRatio: 2.0 },
};

function readPngSize(buf) {
  if (buf.length < 24 || buf.toString("ascii", 1, 4) !== "PNG") return null;
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}

function readGifSize(buf) {
  if (buf.length < 10 || buf.toString("ascii", 0, 3) !== "GIF") return null;
  return { width: buf.readUInt16LE(6), height: buf.readUInt16LE(8) };
}

function readJpegSize(buf) {
  if (buf.length < 4 || buf[0] !== 0xff || buf[1] !== 0xd8) return null;
  let offset = 2;
  while (offset + 4 < buf.length) {
    if (buf[offset] !== 0xff) {
      offset += 1;
      continue;
    }
    const marker = buf[offset + 1];
    if (marker === 0xd8 || marker === 0xd9 || (marker >= 0xd0 && marker <= 0xd7)) {
      offset += 2;
      continue;
    }
    if (offset + 4 > buf.length) break;
    const len = buf.readUInt16BE(offset + 2);
    const isSof =
      (marker >= 0xc0 && marker <= 0xc3) ||
      (marker >= 0xc5 && marker <= 0xc7) ||
      (marker >= 0xc9 && marker <= 0xcb) ||
      (marker >= 0xcd && marker <= 0xcf);
    if (isSof && offset + 9 <= buf.length) {
      return {
        height: buf.readUInt16BE(offset + 5),
        width: buf.readUInt16BE(offset + 7),
      };
    }
    offset += 2 + len;
  }
  return null;
}

function readWebpSize(buf) {
  if (buf.length < 30 || buf.toString("ascii", 0, 4) !== "RIFF" || buf.toString("ascii", 8, 12) !== "WEBP") {
    return null;
  }
  const chunk = buf.toString("ascii", 12, 16);
  if (chunk === "VP8X") {
    const width = 1 + buf.readUIntLE(24, 3);
    const height = 1 + buf.readUIntLE(27, 3);
    return { width, height };
  }
  if (chunk === "VP8 " && buf.length >= 30) {
    const width = buf.readUInt16LE(26) & 0x3fff;
    const height = buf.readUInt16LE(28) & 0x3fff;
    return { width, height };
  }
  if (chunk === "VP8L" && buf.length >= 25) {
    const bits = buf.readUInt32LE(21);
    const width = (bits & 0x3fff) + 1;
    const height = ((bits >> 14) & 0x3fff) + 1;
    return { width, height };
  }
  return null;
}

function getImageSize(filePath) {
  const buf = fs.readFileSync(filePath);
  return readPngSize(buf) || readJpegSize(buf) || readGifSize(buf) || readWebpSize(buf);
}

function walkImages(dir) {
  if (!fs.existsSync(dir)) return [];
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkImages(full));
    } else if (entry.isFile() && IMAGE_EXT_RE.test(entry.name)) {
      results.push(full);
    }
  }
  return results.sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" }));
}

function inferSpec(relPath, indexInFolder) {
  const parts = relPath.split(path.sep);
  const filename = parts[parts.length - 1];
  const stem = filename.replace(/\.[^.]+$/, "").toLowerCase();
  const isBanner = stem === "banner" || stem === "hero" || stem === "cover";

  if (parts.length >= 2) {
    const top = parts[0].toLowerCase();
    if (top === "hero" || top === "slides") return SPECS.hero;
    if (top === "home-about" || top === "home_about" || top === "story") {
      return indexInFolder === 1 ? SPECS["home-about-secondary"] : SPECS["home-about-main"];
    }
    if (top === "about") return isBanner ? SPECS["about-banner"] : SPECS.about;
    if (top === "programs" || top === "program") return isBanner && parts.length === 2 ? SPECS["about-banner"] : SPECS.programs;
    if (top === "testimonials" || top === "testimonial") return SPECS.testimonials;
    if (top === "contact") return isBanner ? SPECS["about-banner"] : SPECS.contact;
    if (top === "gallery") return isBanner && parts.length === 2 ? SPECS["about-banner"] : SPECS.gallery;
    return SPECS.gallery;
  }

  if (/^(?:hero|slide)(?:[-_]?[1-4])?$/.test(stem)) return SPECS.hero;
  if (stem === "home-about-1" || stem === "home-about") return SPECS["home-about-main"];
  if (stem === "home-about-2") return SPECS["home-about-secondary"];
  if (/(?:about|programs|gallery|contact)-(?:hero|banner)$/.test(stem)) return SPECS["about-banner"];
  if (stem === "about-1" || stem === "about-2") return SPECS.about;
  if (stem.startsWith("program-")) return SPECS.programs;
  if (/^testimonial[-_]?[1-3]$/.test(stem)) return SPECS.testimonials;
  if (stem === "contact-region" || stem === "contact-map") return SPECS.contact;
  return SPECS.gallery;
}

function autoCropImage(filePath, targetW, targetH) {
  if (process.platform === "win32") {
    const psScript = `
Add-Type -AssemblyName System.Drawing
$srcPath = '${filePath.replace(/'/g, "''")}'
$tmpPath = "$srcPath.tmp"
$img = [System.Drawing.Image]::FromFile($srcPath)
try {
  $srcRatio = $img.Width / $img.Height
  $dstRatio = ${targetW} / ${targetH}
  $sx = 0; $sy = 0; $sw = $img.Width; $sh = $img.Height
  if ($srcRatio -gt $dstRatio) {
    $sw = [int][Math]::Round($img.Height * $dstRatio)
    $sx = [int][Math]::Floor(($img.Width - $sw) / 2)
  } elseif ($srcRatio -lt $dstRatio) {
    $sh = [int][Math]::Round($img.Width / $dstRatio)
    $sy = [int][Math]::Floor(($img.Height - $sh) / 2)
  }
  $bmp = New-Object System.Drawing.Bitmap(${targetW}, ${targetH})
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $g.DrawImage($img, (New-Object System.Drawing.Rectangle(0, 0, ${targetW}, ${targetH})), (New-Object System.Drawing.Rectangle($sx, $sy, $sw, $sh)), [System.Drawing.GraphicsUnit]::Pixel)
  $g.Dispose()
  $ext = [System.IO.Path]::GetExtension($srcPath).ToLower()
  $fmt = switch ($ext) {
    '.png' { [System.Drawing.Imaging.ImageFormat]::Png }
    '.gif' { [System.Drawing.Imaging.ImageFormat]::Gif }
    default { [System.Drawing.Imaging.ImageFormat]::Jpeg }
  }
  $bmp.Save($tmpPath, $fmt)
  $bmp.Dispose()
} finally {
  $img.Dispose()
}
Move-Item -Force $tmpPath $srcPath
`;
    execFileSync("powershell", ["-NoProfile", "-Command", psScript], { stdio: "pipe" });
    return true;
  }

  const pyScript = `
from PIL import Image, ImageOps
p = ${JSON.stringify(filePath)}
with Image.open(p) as im:
    fitted = ImageOps.fit(im.convert("RGB") if p.lower().endswith((".jpg", ".jpeg")) else im, (${targetW}, ${targetH}), method=Image.Resampling.LANCZOS)
    fitted.save(p, quality=90)
`;
  execFileSync("python3", ["-c", pyScript], { stdio: "pipe" });
  return true;
}

const files = walkImages(IMAGES_DIR);
if (files.length === 0) {
  console.log("No images in images/ yet — nothing to check.");
  process.exit(0);
}

const folderCounts = new Map();
let hasErrors = false;
let fixedCount = 0;

for (const filePath of files) {
  const rel = path.relative(IMAGES_DIR, filePath);
  const folder = path.dirname(rel);
  const idx = folderCounts.get(folder) || 0;
  folderCounts.set(folder, idx + 1);

  const spec = inferSpec(rel, idx);
  const size = getImageSize(filePath);
  if (!size) {
    console.error(`DENIED  ${rel}: unreadable or unsupported image format.`);
    hasErrors = true;
    continue;
  }

  const ratio = size.width / size.height;
  if (size.width < spec.minWidth || size.height < spec.minHeight) {
    console.error(
      `DENIED  ${rel} (${size.width}x${size.height}): too small for ${spec.label} (min ${spec.minWidth}x${spec.minHeight}).`,
    );
    hasErrors = true;
    continue;
  }

  if (ratio < spec.minRatio || ratio > spec.maxRatio) {
    if (FIX_MODE) {
      try {
        autoCropImage(filePath, spec.targetWidth, spec.targetHeight);
        console.log(
          `FIXED   ${rel}: cropped ${size.width}x${size.height} -> ${spec.targetWidth}x${spec.targetHeight} (${spec.label})`,
        );
        fixedCount += 1;
      } catch (err) {
        console.error(`DENIED  ${rel}: auto-fix failed (${err instanceof Error ? err.message : String(err)})`);
        hasErrors = true;
      }
    } else {
      console.error(
        `DENIED  ${rel} (${size.width}x${size.height}, ratio ${ratio.toFixed(2)}): wrong proportion for ${spec.label} (expected ${spec.minRatio.toFixed(2)}-${spec.maxRatio.toFixed(2)}). Run "npm run fix:images" to auto-crop.`,
      );
      hasErrors = true;
    }
    continue;
  }

  console.log(`OK      ${rel} (${size.width}x${size.height}) -> ${spec.label}`);
}

if (hasErrors) {
  process.exit(1);
}
if (fixedCount > 0) {
  console.log(`\nAuto-fixed ${fixedCount} image(s) to match site proportions.`);
}
