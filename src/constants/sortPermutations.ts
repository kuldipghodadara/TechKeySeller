export type SortFactor = 'Courier' | 'SKU' | 'Size' | 'Color';

export const SORT_FACTORS: readonly SortFactor[] = ['Courier', 'SKU', 'Size', 'Color'];

const ARROW = ' → ';

function permute<T>(items: T[]): T[][] {
  if (items.length <= 1) return [items];
  const result: T[][] = [];
  for (let i = 0; i < items.length; i++) {
    const rest = [...items.slice(0, i), ...items.slice(i + 1)];
    for (const perm of permute(rest)) {
      result.push([items[i], ...perm]);
    }
  }
  return result;
}

/** The 6 full 4-key orderings starting with `primary`. */
export function generateFactorPermutations(primary: SortFactor): string[] {
  const remaining = SORT_FACTORS.filter(f => f !== primary);
  return permute(remaining).map(rest => [primary, ...rest].join(ARROW));
}

/** All 24 permutations across all 4 primary-factor groups. */
export const ALL_SORT_PERMUTATIONS: string[] = SORT_FACTORS.flatMap(generateFactorPermutations);

/** Level-2 dropdown options for a chosen level-1 primary factor. */
export function permutationsForPrimary(primary: SortFactor | ''): string[] {
  if (!primary) return [];
  return generateFactorPermutations(primary);
}

/** "Courier → SKU → Color → Size" -> ["Courier","SKU","Color","Size"] */
export function parseSortOrder(order: string): [string, string, string, string] {
  const parts = order.split(ARROW);
  return [parts[0], parts[1], parts[2], parts[3]];
}

/** Filesystem/zip-entry-safe name for a permutation string. */
export function sanitizePermName(order: string): string {
  return order.replace(new RegExp(ARROW, 'g'), '_to_');
}
