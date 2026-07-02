import * as XLSX from 'xlsx';

/**
 * Direct port of engine.py's priority-excel reading (pd.read_excel(header=None)
 * on a single-column sheet listing SKUs in a custom priority order).
 */
export async function parsePriorityExcelFile(file: File): Promise<string[]> {
  const buffer = await file.arrayBuffer();
  const wb = XLSX.read(buffer, { type: 'array' });
  const firstSheetName = wb.SheetNames[0];
  if (!firstSheetName) return [];

  const sheet = wb.Sheets[firstSheetName];
  const rows = XLSX.utils.sheet_to_json<unknown[]>(sheet, { header: 1 });

  const skus: string[] = [];
  for (const row of rows) {
    const cell = Array.isArray(row) ? row[0] : undefined;
    if (cell === undefined || cell === null) continue;
    const value = String(cell).trim();
    if (value) skus.push(value);
  }
  return skus;
}
