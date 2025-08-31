import { type ClassValue, clsx } from 'clsx';

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
  }).format(price);
}

export function generatePlaceholderImage(width: number, height: number, text?: string): string {
  const bgColor = Math.floor(Math.random() * 16777215).toString(16);
  const textColor = '000000';
  const displayText = text || `${width}x${height}`;
  
  return `https://via.placeholder.com/${width}x${height}/${bgColor}/${textColor}?text=${encodeURIComponent(displayText)}`;
}