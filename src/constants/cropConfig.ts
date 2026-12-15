export type CropSettings =
  | { mode: 'manual'; manualSize: '4x4' | '4x6' }
  | { mode: 'auto' }
  | { mode: 'none' };

/**
 * engine.py has no fixed-size crop concept at all — its only cropping is
 * content-anchor-based (see get_invoice_boundaries). The web app's original
 * DIM=600.36 constant (applied to every generated page) predates this
 * migration and has no documented derivation. 4x4 is preserved as-is to
 * avoid a visual regression for existing users; 4x6 is derived by scaling
 * height with the 4:6 aspect ratio. Validate against a real Meesho label
 * PDF before shipping and adjust only these two constants if needed.
 */
export const MANUAL_CROP_4X4 = { width: 600.36, height: 600.36 };
export const MANUAL_CROP_4X6 = { width: 600.36, height: 900.54 };

/** Ratio range treated as "square-ish" (4x4-like) for Auto Crop detection. */
const SQUARE_RATIO_MIN = 0.9;
const SQUARE_RATIO_MAX = 1.1;

export function resolveCropBox(
  pageWidth: number,
  pageHeight: number,
  crop: CropSettings
): { x: number; y: number; width: number; height: number } {
  if (crop.mode === 'none') {
    return { x: 0, y: 0, width: pageWidth, height: pageHeight };
  }

  let box: { width: number; height: number };

  if (crop.mode === 'auto') {
    const ratio = pageWidth / pageHeight;
    box = ratio >= SQUARE_RATIO_MIN && ratio <= SQUARE_RATIO_MAX ? MANUAL_CROP_4X4 : MANUAL_CROP_4X6;
  } else {
    box = crop.manualSize === '4x6' ? MANUAL_CROP_4X6 : MANUAL_CROP_4X4;
  }

  const width = Math.min(box.width, pageWidth);
  const height = Math.min(box.height, pageHeight);

  return { x: 0, y: pageHeight - height, width, height };
}
