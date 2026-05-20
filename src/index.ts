/**
 * MailForge - Main Entry Point
 * Lightweight Open-Source Drag-and-Drop Email Template Editor Engine
 */

// Core
export { TemplateEngine, generateId, createDefaultBlock } from './core/engine.js';
export type {
  Block,
  BlockType,
  BlockStyle,
  BaseBlock,
  TextBlock,
  ImageBlock,
  ButtonBlock,
  DividerBlock,
  SpacerBlock,
  ColumnBlock,
  SocialBlock,
  HeroBlock,
  HeaderBlock,
  FooterBlock,
  VideoBlock,
  HTMLBlock,
  EmailTemplate,
  TemplateMetadata,
  TemplateConfig,
  ExportOptions,
  ExportFormat,
  EditorConfig,
  EditorEvent,
  EditorEventType,
  EmailClient,
  PresetTemplate,
  DragData,
  DropTarget,
  HistoryEntry,
} from './core/types.js';

// Export
export { generateEmailHTML, exportToJSON, exportToMJML } from './export/html-exporter.js';

// Templates
export { presetTemplates, getPresetTemplate, getPresetTemplatesByCategory, getAllPresetCategories } from './templates/presets.js';

// Components
export { MailForgeEditor } from './components/editor.js';

// Utils
export {
  deepClone,
  debounce,
  throttle,
  randomColor,
  hexToRgb,
  adjustColor,
  isValidUrl,
  isValidEmail,
  truncate,
  capitalize,
  camelToKebab,
  kebabToCamel,
  parseStyleString,
  styleObjectToString,
  mergeStyles,
  countWords,
  estimateReadingTime,
  sanitizeHtml,
  formatFileSize,
  getBlockTypeName,
  getBlockTypeIcon,
} from './utils/helpers.js';
