import { DEFAULT_ENCODE_OPTIONS, type EncodeOptions } from '@/types/EncodeOptions';

/** Largest value representable by a 16-bit unsigned sample. */
const UINT16_MAX = 65_535;

/**
 * Validates that `pixels` matches the given dimensions.
 *
 * @throws {RangeError} If the dimensions are invalid or do not match the pixel count.
 */
export function assertPixelDimensions(pixels: Float32Array, width: number, height: number): void {
  if (!Number.isInteger(width) || !Number.isInteger(height) || width <= 0 || height <= 0) {
    throw new RangeError(`Invalid image size: ${String(width)}×${String(height)}`);
  }
  if (pixels.length !== width * height) {
    throw new RangeError(
      `Pixel count ${String(pixels.length)} does not match ${String(width)}×${String(height)}`
    );
  }
}

/**
 * Finds the pixel values that are mapped to black and white.
 *
 * Falls back to the full min/max range when both percentiles fall on the same value,
 * e.g. a few stars on a uniform background.
 */
function resolveRange(
  pixels: Float32Array,
  [low, high]: readonly [low: number, high: number]
): [black: number, white: number] {
  const sorted = pixels.filter(value => Number.isFinite(value)).toSorted();
  const last = sorted.length - 1;
  if (last < 0) {
    return [0, 0];
  }

  const black = sorted[Math.floor((low / 100) * last)];
  const white = sorted[Math.ceil((high / 100) * last)];
  return white > black ? [black, white] : [sorted[0], sorted[last]];
}

/**
 * Maps pixel values to `[0, 65535]`, clipping outliers and applying an optional gamma curve.
 *
 * Non-finite values (`NaN`, `±Infinity`, e.g. from `INVALID_CONSTANT`) are
 * excluded from the range calculation and written as `0`.
 * A constant image maps to all zeros.
 *
 * @param pixels - Row-major pixel values.
 * @param options - Tone mapping options.
 * @returns 16-bit samples in the same order.
 * @throws {RangeError} If an option is out of range.
 */
export function normalizeToUint16(pixels: Float32Array, options: EncodeOptions = {}): Uint16Array {
  const { percentile = DEFAULT_ENCODE_OPTIONS.percentile, gamma = DEFAULT_ENCODE_OPTIONS.gamma } =
    options;
  const [low, high] = percentile;

  if (!(low >= 0 && low < high && high <= 100)) {
    throw new RangeError(
      `Invalid percentile: expected 0 <= low < high <= 100 but got ${String(low)}, ${String(high)}`
    );
  }
  if (!(gamma > 0 && Number.isFinite(gamma))) {
    throw new RangeError(`Invalid gamma: expected a positive number but got ${String(gamma)}`);
  }

  const out = new Uint16Array(pixels.length);
  const [black, white] = resolveRange(pixels, percentile);

  // No finite samples, or a constant image: everything maps to zero.
  if (!(white > black)) {
    return out;
  }

  const range = white - black;
  const exponent = 1 / gamma;

  for (let index = 0; index < pixels.length; index++) {
    const value = pixels[index];
    if (Number.isFinite(value)) {
      const normalized = Math.min(1, Math.max(0, (value - black) / range));
      out[index] = Math.round(normalized ** exponent * UINT16_MAX);
    }
  }

  return out;
}
