export function num(value: number, digits = 2): string {
  if (!Number.isFinite(value)) return "—";
  return value.toLocaleString("en-US", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

export function signed(value: number, digits = 2): string {
  if (!Number.isFinite(value)) return "—";
  const body = num(Math.abs(value), digits);
  if (value > 0.0005) return `+${body}`;
  if (value < -0.0005) return `−${body}`;
  return num(0, digits);
}
