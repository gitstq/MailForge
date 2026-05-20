/**
 * MailForge - Utility Functions
 */

import type { BlockType, BlockStyle } from '../core/types.js';

/**
 * Deep clone an object
 */
export function deepClone<T>(obj: T): T {
  return JSON.parse(JSON.stringify(obj));
}

/**
 * Debounce function
 */
export function debounce<T extends (...args: any[]) => any>(fn: T, delay: number): T {
  let timer: ReturnType<typeof setTimeout>;
  return ((...args: any[]) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  }) as T;
}

/**
 * Throttle function
 */
export function throttle<T extends (...args: any[]) => any>(fn: T, limit: number): T {
  let inThrottle = false;
  return ((...args: any[]) => {
    if (!inThrottle) {
      fn(...args);
      inThrottle = true;
      setTimeout(() => { inThrottle = false; }, limit);
    }
  }) as T;
}

/**
 * Generate a random color
 */
export function randomColor(): string {
  return '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
}

/**
 * Convert hex color to RGB
 */
export function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16),
  } : null;
}

/**
 * Lighten or darken a hex color
 */
export function adjustColor(hex: string, amount: number): string {
  const rgb = hexToRgb(hex);
  if (!rgb) return hex;
  const r = Math.min(255, Math.max(0, rgb.r + amount));
  const g = Math.min(255, Math.max(0, rgb.g + amount));
  const b = Math.min(255, Math.max(0, rgb.b + amount));
  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
}

/**
 * Check if a string is a valid URL
 */
export function isValidUrl(str: string): boolean {
  try {
    new URL(str);
    return true;
  } catch {
    return false;
  }
}

/**
 * Check if a string is a valid email
 */
export function isValidEmail(str: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(str);
}

/**
 * Truncate text to a maximum length
 */
export function truncate(str: string, maxLength: number, suffix = '...'): string {
  if (str.length <= maxLength) return str;
  return str.substring(0, maxLength - suffix.length) + suffix;
}

/**
 * Capitalize first letter
 */
export function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/**
 * Convert camelCase to kebab-case
 */
export function camelToKebab(str: string): string {
  return str.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
}

/**
 * Convert kebab-case to camelCase
 */
export function kebabToCamel(str: string): string {
  return str.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
}

/**
 * Simple CSS style string parser
 */
export function parseStyleString(styleStr: string): Record<string, string> {
  const result: Record<string, string> = {};
  styleStr.split(';').forEach(rule => {
    const [key, value] = rule.split(':').map(s => s.trim());
    if (key && value) {
      result[key] = value;
    }
  });
  return result;
}

/**
 * Convert style object to CSS string
 */
export function styleObjectToString(style: Record<string, string>): string {
  return Object.entries(style)
    .map(([key, value]) => `${camelToKebab(key)}:${value}`)
    .join(';');
}

/**
 * Merge two style objects
 */
export function mergeStyles(base: BlockStyle = {}, override: BlockStyle = {}): BlockStyle {
  return {
    ...base,
    ...override,
    padding: { ...base.padding, ...override.padding },
    margin: { ...base.margin, ...override.margin },
    border: { ...base.border, ...override.border },
  };
}

/**
 * Count words in a string
 */
export function countWords(str: string): number {
  return str.trim().split(/\s+/).filter(Boolean).length;
}

/**
 * Estimate reading time for text
 */
export function estimateReadingTime(text: string, wordsPerMinute = 200): string {
  const words = countWords(text);
  const minutes = Math.ceil(words / wordsPerMinute);
  return minutes <= 1 ? '< 1 min read' : `~${minutes} min read`;
}

/**
 * Sanitize HTML (basic XSS prevention)
 */
export function sanitizeHtml(html: string): string {
  return html
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/on\w+="[^"]*"/gi, '')
    .replace(/on\w+='[^']*'/gi, '')
    .replace(/javascript:/gi, '');
}

/**
 * Format file size
 */
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
}

/**
 * Get block type display name
 */
export function getBlockTypeName(type: BlockType): string {
  const names: Record<BlockType, string> = {
    text: 'Text',
    image: 'Image',
    button: 'Button',
    divider: 'Divider',
    spacer: 'Spacer',
    columns: 'Columns',
    social: 'Social Links',
    hero: 'Hero Banner',
    header: 'Header',
    footer: 'Footer',
    video: 'Video',
    html: 'Custom HTML',
  };
  return names[type] || type;
}

/**
 * Get block type icon
 */
export function getBlockTypeIcon(type: BlockType): string {
  const icons: Record<BlockType, string> = {
    text: '📝',
    image: '🖼️',
    button: '🔘',
    divider: '➖',
    spacer: '↕️',
    columns: '📐',
    social: '🔗',
    hero: '🎯',
    header: '📋',
    footer: '📎',
    video: '🎬',
    html: '💻',
  };
  return icons[type] || '📦';
}
