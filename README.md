# 🛰️PDS2img

[![npm version](https://img.shields.io/npm/v/pds2img.svg)](https://www.npmjs.com/package/pds2img)
[![NPM Downloads](https://img.shields.io/npm/dm/pds2img.svg?style=flat)](https://www.npmjs.com/package/pds2img)
[![jsdelivr CDN](https://data.jsdelivr.com/v1/package/npm/pds2img/badge)](https://www.jsdelivr.com/package/npm/pds2img)
[![Open in unpkg](https://img.shields.io/badge/Open%20in-unpkg-blue)](https://uiwjs.github.io/npm-unpkg/#/pkg/pds2img/file/README.md)
[![Open in Gitpod](https://shields.io/badge/Open%20in-Gitpod-green?logo=Gitpod)](https://gitpod.io/#https://github.com/logue/pds2img)
[![X Follow](https://img.shields.io/twitter/follow/logue256?style=plastic)](https://twitter.com/logue256)
[![GitHub Sponsors](https://img.shields.io/github/sponsors/logue?label=Sponsor&logo=github&color=ea4aaa)](https://github.com/sponsors/logue)

Documentation: <https://logue.dev/pds2img>

<figure style="margin: 0 auto; text-align: center">

![C3592903_RAW](C3592903_RAW.png)

</figure>

[NASA Planetary Data System (PDS)](https://pds.nasa.gov/) to PNG/TIFF conversion library.

## Motivation

This tool was originally built to generate visual assets from raw NASA Voyager 1 PDS data for the music video **[voyagerwave ~1980 Nov.12-13~ (feat. Kasane Teto)](https://youtu.be/dfwbMESwyh4)**, created to commemorate Voyager 1 reaching 1 light-day from Earth.

- Read the making-of article (Japanese): [note.com](https://note.com/logue256/n/na72eed4db00c)
- Listen on streaming platforms(Spotify etc.): [linkco.re](https://linkco.re/Q2yFtgrV)

## Usage

PDS3 (Voyager, Galileo, Cassini, etc.)

```ts
import { loadPDS3ImageByUrl, toPNG, toTIFF } from 'pds2img';

const imgUrl = '/data/C3593229_RAW.IMG';

// Load and parse PDS3 product
const image = await loadPDS3ImageByUrl(imgUrl);

// Convert to PNG / TIFF ArrayBuffer
const pngBuffer = toPNG(image);
const tiffBuffer = toTIFF(image);
```

By default, the darkest and brightest 0.1% of pixels are clipped so that a few outliers do not darken the image. You can change the range or apply a display gamma:

```ts
toPNG(image, { gamma: 2.2 }); // brighter midtones
toPNG(image, { percentile: [0, 100] }); // full min/max range, no clipping
```

PDS4 (Modern spacecraft image)

```ts
import { loadPDS4ImageByUrl, toPNG, toTIFF } from 'pds2img';

const xmlUrl = '/data/FLG_1739_0821318674_675RAS_N0830000FHAZ00505_0A01I4J01.xml';
const imgUrl = '/data/FLG_1739_0821318674_675RAS_N0830000FHAZ00505_0A01I4J01.IMG';

// Load and parse PDS4 product
const image = await loadPDS4ImageByUrl(xmlUrl, imgUrl);

// Convert to PNG / TIFF ArrayBuffer
const pngBuffer = toPNG(image);
const tiffBuffer = toTIFF(image);
```

PDS4 (File System Access API)

```ts
import { loadPDSImageArrayBufferFromDirectory } from 'pds2img';

// Browser only: user picks a directory that contains .xml + referenced .IMG
const directoryHandle = await window.showDirectoryPicker();
const float32Buffer = await loadPDSImageArrayBufferFromDirectory(directoryHandle);

console.log(float32Buffer.byteLength);
```

Save PNG / TIFF in browser

```ts
function saveArrayBuffer(buffer: ArrayBuffer, mimeType: string, filename: string): void {
  const blob = new Blob([buffer], { type: mimeType });
  const url = URL.createObjectURL(blob);

  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  anchor.click();

  URL.revokeObjectURL(url);
}

// Example usage with previous PDS4 sample variables
saveArrayBuffer(pngBuffer, 'image/png', 'pds4-output.png');
saveArrayBuffer(tiffBuffer, 'image/tiff', 'pds4-output.tiff');
```

Save PNG / TIFF with user-selected location (File System Access API)

```ts
async function saveArrayBufferWithPicker(
  buffer: ArrayBuffer,
  mimeType: string,
  suggestedName: string
): Promise<void> {
  // Fallback for browsers that do not support File System Access API
  if (!('showSaveFilePicker' in window)) {
    const blob = new Blob([buffer], { type: mimeType });
    const url = URL.createObjectURL(blob);

    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = suggestedName;
    anchor.click();

    URL.revokeObjectURL(url);
    return;
  }

  const handle = await window.showSaveFilePicker({
    suggestedName,
    types: [
      {
        description: mimeType,
        accept: {
          [mimeType]: [suggestedName.endsWith('.tiff') ? '.tiff' : '.png']
        }
      }
    ]
  });

  const writable = await handle.createWritable();
  await writable.write(buffer);
  await writable.close();
}

// Example usage with previous PDS4 sample variables
await saveArrayBufferWithPicker(pngBuffer, 'image/png', 'pds4-output.png');
await saveArrayBufferWithPicker(tiffBuffer, 'image/tiff', 'pds4-output.tiff');
```

CLI

```bash
# Build library first (CLI reads from dist/)
pnpm run build

# PDS3 example (creates C3592903_RAW.png)
bin/pds2img -i C3592903_RAW -type png

# Explicit input path and output path
bin/pds2img -i ./tests/data/C3592903_RAW -type tiff -o ./tests/data/out.tiff

# Directory mode: convert all supported datasets in a directory
bin/pds2img -d ./tests/data -type png

# Directory mode with explicit output directory
bin/pds2img -d ./tests/data -type tiff -o ./tests/out
```

Notes:

- `-i` accepts a base path (`C3592903_RAW`), `.IMG` path, or `.xml` path.
- `-d` converts all datasets in a directory: PDS3 (`.IMG + .LBL`) and PDS4 (`.xml`).
- Detection order for base path input is PDS3 (`.IMG + .LBL`) then PDS4 (`.xml`).
- In directory mode, `-o` is treated as an output directory.
- `-p <low,high>` sets the clipping percentiles and `-g <number>` the display gamma.
- On Windows PowerShell, run `./bin/pds2img.cmd ...`.

## Setup

Install the dependencies:

```bash
pnpm install
```

## Get started

Build the app for production:

```bash
pnpm run build
```

## License

©2026 by Logue.
Licensed under the [MIT License](LICENSE).
