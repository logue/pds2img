import type { EncodeOptions } from '@/types/EncodeOptions';
import type { PDSImage } from '@/types/PDSImage';

import { encodeToPNG } from '@/encoder/pngEncoder';
import { encodeToTIFF } from '@/encoder/tiffEncoder';
import { Meta } from '@/types/Meta';

/** Library version (from `package.json`). */
export const version: string = Meta.version;
/** Library build date (ISO 8601). */
export const date: string = Meta.date;

// Image classes and low-level parsers
export { PDS3Image } from '@/pds3/core/pds3Image';
export { parseLBL } from '@/pds3/parser/lblParser';
export { PDS4Image } from '@/pds4/core/pds4Image';
export { parseXML } from '@/pds4/parser/xmlParser';

// Loaders
export { loadPDS3Image, loadPDS3ImageByFile, loadPDS3ImageByUrl } from '@/loader/pds3Loader';
export { loadPDS4Image, loadPDS4ImageByFile, loadPDS4ImageByUrl } from '@/loader/pds4Loader';
export {
  loadPDSImageArrayBufferFromDirectory,
  loadPDSImageFromDirectory
} from '@/loader/directoryLoader';

// Encoders

// Types
export type { EncodeOptions } from '@/types/EncodeOptions';
export type { PDSImage } from '@/types/PDSImage';
export type { BinarySource } from '@/types/BinarySource';
export type { PDSLabel, PDSQuantity, PDSValue } from '@/pds3/parser/types';
export type { PDS4DataType } from '@/pds4/parser/dataType';

/**
 * Encodes a parsed PDS image as a **16-bit grayscale PNG** file.
 * By default the 0.1–99.9 percentile range is mapped linearly to `[0, 65535]`;
 * invalid samples (`NaN`) become `0`.
 *
 * @param image - Any parsed PDS image ({@link PDS3Image} or {@link PDS4Image}).
 * @param options - Tone mapping options (outlier clipping and gamma).
 * @returns `ArrayBuffer` containing a valid PNG file.
 */
export function toPNG(image: PDSImage, options?: EncodeOptions): ArrayBuffer {
  return encodeToPNG(image.toFloat32Array(), image.width, image.height, options);
}

/**
 * Encodes a parsed PDS image as an **uncompressed 16-bit grayscale TIFF** file.
 * By default the 0.1–99.9 percentile range is mapped linearly to `[0, 65535]`;
 * invalid samples (`NaN`) become `0`.
 *
 * @param image - Any parsed PDS image ({@link PDS3Image} or {@link PDS4Image}).
 * @param options - Tone mapping options (outlier clipping and gamma).
 * @returns `ArrayBuffer` containing a valid TIFF file.
 */
export function toTIFF(image: PDSImage, options?: EncodeOptions): ArrayBuffer {
  return encodeToTIFF(image.toFloat32Array(), image.width, image.height, options);
}

export { encodeToPNG } from '@/encoder/pngEncoder';
export { encodeToTIFF } from '@/encoder/tiffEncoder';
