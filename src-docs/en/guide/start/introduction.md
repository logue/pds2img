---
title: Introduction
description: What pds2img is, which NASA PDS products it reads, and how the conversion works.
---

# Introduction

**pds2img** reads image products from the [NASA Planetary Data System (PDS)](https://pds.nasa.gov/) and exports them as **16-bit grayscale PNG or TIFF** files. It runs in browsers and in Node.js.

![Saturn photographed by Voyager 1 (C3592903_RAW), converted with pds2img](/saturn.png)

## What it supports

| Standard | Label                                       | Image data                                       | Typical missions                                   |
| -------- | ------------------------------------------- | ------------------------------------------------ | -------------------------------------------------- |
| **PDS3** | `.LBL` (detached) or attached to the `.IMG` | `IMAGE` object, 8/16/32-bit integer or IEEE real | Voyager, Galileo, Cassini, Mars Exploration Rovers |
| **PDS4** | `.xml`                                      | `Array_2D_Image`, integer or IEEE 754 samples    | Mars 2020 Perseverance, InSight, OSIRIS-REx        |

See [Supported formats](/guide/usage/formats) for the complete list of keywords and data types.

## How the conversion works

1. **Parse the label.** A PDS3 label is parsed into a plain object; a PDS4 label is parsed into an XML `Document`.
2. **Locate the pixels.** The library reads the image size, sample type, byte order, line prefix bytes and the byte offset of the image inside the data file.
3. **Calibrate.** Each raw sample is converted to a physical value with `raw × scale + offset`. In PDS3 products, samples equal to `INVALID_CONSTANT` or `MISSING_CONSTANT` become `NaN`.
4. **Encode.** The finite values are linearly mapped to `0…65535`, clipping the darkest and brightest 0.1% by default, and written as an uncompressed 16-bit grayscale PNG or TIFF. `NaN` pixels are written as `0`.

Clipping keeps a few outliers, such as cosmic ray hits, from darkening the whole image. To keep the full dynamic range of the source data, pass [`percentile: [0, 100]`](/api/encoders#encodeoptions).

## Design

The public API is a small facade:

- **Loaders** turn files, buffers or URLs into an image object: `loadPDS3Image`, `loadPDS4Image` and their `ByFile` / `ByUrl` variants.
- **Encoders** turn an image object into a file: `toPNG` and `toTIFF`.

Label parsing, binary decoding and byte-order handling are internal. The low-level classes (`PDS3Image`, `PDS4Image`) and parsers (`parseLBL`, `parseXML`) are still exported for advanced use.

## Next steps

- [Getting started](/guide/start/getting-started): install the package and convert your first image.
- [Playground](/playground): try it in the browser with your own files.
