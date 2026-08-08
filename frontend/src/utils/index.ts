import type { ClassValue } from 'clsx';
import { WHATSAPP_CONFIG } from '../constants';

import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Utility component that resets scroll position to the top of the page
 * whenever the browser route (pathname) changes.
 */
export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // Reset window scroll position
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth',
    });
  }, [pathname]);

  return null; // This component doesn't render any visible UI
}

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
 * Generate a WhatsApp Click-to-Chat URL with a pre-filled message
 */
export function getWhatsAppLink(message: string = WHATSAPP_CONFIG.defaultMessage): string {
  const cleanPhone = WHATSAPP_CONFIG.number.replace(/\D/g, '');
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

