/** Tone mapping options shared by all encoders. */
export interface EncodeOptions {
  /**
   * Lower and upper percentiles (`0`–`100`) of the finite pixel values that are mapped to
   * black and white. Values outside this range are clipped, so a few outliers such as cosmic
   * ray hits do not darken the whole image. Use `[0, 100]` to map the full min/max range
   * without clipping.
   *
   * @defaultValue `[0.1, 99.9]`
   */
  percentile?: readonly [low: number, high: number];
  /**
   * Display gamma, applied as `value ^ (1 / gamma)` after normalization. Values above `1`
   * brighten the midtones (e.g. `2.2`); `1` keeps the output linear.
   *
   * @defaultValue `1`
   */
  gamma?: number;
}

/** Values used for omitted {@link EncodeOptions}. */
export const DEFAULT_ENCODE_OPTIONS: Required<EncodeOptions> = {
  percentile: [0.1, 99.9],
  gamma: 1
};
