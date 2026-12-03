const wholeCurrency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

const decimalCurrency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const numberFormat = new Intl.NumberFormat("en-US");

const compactCurrency = new Intl.NumberFormat("en-US", {
  notation: "compact",
  maximumFractionDigits: 1,
});

const compactNumber = new Intl.NumberFormat("en-US", {
  notation: "compact",
  maximumFractionDigits: 1,
});

export function formatCurrency(value: number): string {
  return wholeCurrency.format(value);
}

export function formatOrderAmount(value: number): string {
  return decimalCurrency.format(value);
}

export function formatNumber(value: number): string {
  return numberFormat.format(value);
}

export function formatCompactCurrency(value: number): string {
  return `$${compactCurrency.format(value)}`;
}

export function formatCompactNumber(value: number): string {
  return compactNumber.format(value);
}
