export const FEATURES = {
  CROP: 'crop_pdf',
  CROP_WITHOUT_LOGIN: 'crop_without_login',
  AUTO_CROP: 'auto_crop',

  SORT_COURIER: 'sort_couriers',
  SORT_SKU: 'sort_sku',
  PRIORITY_SKU_EXCEL: 'priority_excel',
  SORT_ADVANCED: 'sort_advanced',

  INVOICE_LABEL_ONLY: 'invoice_label_only',
  INVOICE_TEXT_ONLY: 'invoice_text_only',

  EXCEL: 'excel_report',
  SELLER_EXCEL: 'seller_wise_excel',
  ORDER_SUMMARY: 'order_summary',
  PDF: 'separated_pdf',
  HIGH_QTY: 'high_qty',

  BARCODE: 'barcode_extract',
  DUPLICATE_CHECK: 'duplicate_check',
  REMOVE_DUPLICATE: 'remove_duplicate',

  MERGE: 'merge_pdf',
  IMAGE_RENAME: 'image_rename',
} as const;

export type FeatureKey = typeof FEATURES[keyof typeof FEATURES];
