const formatter = new Intl.NumberFormat('en-NG', { maximumFractionDigits: 0 });

/** The symbol is written by hand so server and browser output always match. */
export function formatNaira(amount: number): string {
  return `₦${formatter.format(amount)}`;
}
