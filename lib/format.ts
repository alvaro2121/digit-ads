export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatNumber(num: number): string {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K';
  }
  return num.toLocaleString('es-MX');
}

export function formatPercentage(value: number): string {
  return new Intl.NumberFormat('es-MX', {
    style: 'percent',
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(value);
}

export function formatDecimal(value: number, decimals: number = 2): string {
  return new Intl.NumberFormat('es-MX', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

export function formatROAS(value: number): string {
  return `${value.toFixed(2)}×`;
}

export function formatROI(value: number): string {
  return formatPercentage(value);
}

export function formatCPM(value: number): string {
  return `${formatCurrency(value)}/1000 impresiones`;
}

export function formatCTR(value: number): string {
  return formatPercentage(value);
}

export function formatCVR(value: number): string {
  return formatPercentage(value);
}
