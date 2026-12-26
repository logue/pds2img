---
title: Encoders
description: Reference for the pds2img PNG and TIFF encoders.
---

# Encoders

All encoders write **16-bit grayscale** files. By default, the 0.1–99.9 percentile range of the finite pixels is mapped linearly to `0…65535`, and values outside it are clipped. `NaN` and `±Infinity` pixels are written as `0`, and a constant image is written as all zeros. Use [`EncodeOptions`](#encodeoptions) to change the mapping.

The encoders are synchronous and return an `ArrayBuffer` containing the whole file.

## EncodeOptions

```ts
interface EncodeOptions {
  percentile?: readonly [low: number, high: number];
  gamma?: number;
}
```

| Option       | Default       | Description                                                                                                  |
| ------------ | ------------- | ------------------------------------------------------------------------------------------------------------ |
| `percentile` | `[0.1, 99.9]` | Percentiles mapped to black and white. Values outside are clipped, so a few outliers do not darken the image |
| `gamma`      | `1`           | Display gamma, applied as `value ^ (1 / gamma)`. Values above `1` brighten the midtones                      |

```ts
toPNG(image, { gamma: 2.2 }); // brighter midtones
toPNG(image, { percentile: [0, 100] }); // full min/max range, no clipping
```

If both percentiles fall on the same value, the full min/max range is used. All encoders throw a `RangeError` unless `0 ≤ low < high ≤ 100` and `gamma` is a positive finite number.

## toPNG

```ts
function toPNG(image: PDSImage, options?: EncodeOptions): ArrayBuffer;
```

Encodes an image as a PNG with stored (uncompressed) DEFLATE blocks. The file is valid but about `width × height × 2` bytes in size. Re-compress it with an image tool if size matters.

## toTIFF

```ts
function toTIFF(image: PDSImage, options?: EncodeOptions): ArrayBuffer;
```

Encodes an image as an uncompressed little-endian (`II`) baseline TIFF with a single strip.

## encodeToPNG

```ts
function encodeToPNG(
  pixels: Float32Array,
  width: number,
  height: number,
  options?: EncodeOptions
): ArrayBuffer;
```

Low-level form of `toPNG` for pixel data that does not come from a PDS image. For example, you can encode a processed copy:

```ts
const pixels = image.toFloat32Array().map(value => Math.log1p(Math.max(0, value)));
const png = encodeToPNG(pixels, image.width, image.height);
```

**Throws** `RangeError` if `width × height` does not equal `pixels.length`.

## encodeToTIFF

```ts
function encodeToTIFF(
  pixels: Float32Array,
  width: number,
  height: number,
  options?: EncodeOptions
): ArrayBuffer;
```

Low-level form of `toTIFF`. **Throws** `RangeError` if `width × height` does not equal `pixels.length`.
