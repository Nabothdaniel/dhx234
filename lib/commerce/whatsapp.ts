import { subtotal, type CartLine } from './cart';
import { formatNaira } from './money';

/**
 * Returns the digits wa.me expects (country code first, no "+"), or null if the number is unusable.
 * Local numbers that start with 0 are rejected because wa.me cannot route them.
 */
export function normalisePhone(input: string): string | null {
  const digits = input.replace(/[\s().-]/g, '').replace(/^\+/, '');
  return /^[1-9]\d{7,14}$/.test(digits) ? digits : null;
}

export function orderMessage(brand: string, lines: readonly CartLine[]): string {
  const rows = lines.map(
    (line, i) => `${i + 1}. ${line.title} (${line.colour}, ${line.size}) x${line.quantity} = ${formatNaira(line.total)}`,
  );
  return [
    `Hello ${brand}, I would like to order:`,
    '',
    ...rows,
    '',
    `Subtotal: ${formatNaira(subtotal(lines))}`,
    '',
    'Name:',
    'Delivery address:',
  ].join('\n');
}

export function whatsappUrl(phone: string, message: string): string | null {
  const digits = normalisePhone(phone);
  return digits ? `https://wa.me/${digits}?text=${encodeURIComponent(message)}` : null;
}
