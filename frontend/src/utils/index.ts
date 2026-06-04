import type { ClassValue } from 'clsx';
import { WHATSAPP_CONFIG } from '../constants';

/**
 * Conditionally joins class names (no external dep needed for simple use)
 */
export function cn(...classes: ClassValue[]): string {
  return classes
    .flat()
    .filter((c) => typeof c === 'string' && c.trim() !== '')
    .join(' ');
}

/**
 * Format price to INR currency string
 */
export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(price);
}

/**
 * Truncate text to a max length
 */
export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength)}...`;
}

/**
 * Scroll to top of page smoothly
 */
export function scrollToTop(): void {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/**
 * Generate a WhatsApp Click-to-Chat URL with a pre-filled message
 */
export function getWhatsAppLink(message: string = WHATSAPP_CONFIG.defaultMessage): string {
  const cleanPhone = WHATSAPP_CONFIG.number.replace(/\D/g, '');
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

