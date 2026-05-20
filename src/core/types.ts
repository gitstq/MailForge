/**
 * MailForge - Core Type Definitions
 * Lightweight Open-Source Drag-and-Drop Email Template Editor Engine
 */

// ============================================================
// Block Types - All available content block types
// ============================================================

export type BlockType =
  | 'text'
  | 'image'
  | 'button'
  | 'divider'
  | 'spacer'
  | 'columns'
  | 'social'
  | 'hero'
  | 'header'
  | 'footer'
  | 'video'
  | 'html';

// ============================================================
// Block Properties - Common properties for all blocks
// ============================================================

export interface BlockStyle {
  backgroundColor?: string;
  textColor?: string;
  fontSize?: number;
  fontFamily?: string;
  fontWeight?: 'normal' | 'bold' | 'lighter' | 'bolder';
  textAlign?: 'left' | 'center' | 'right';
  padding?: { top?: number; right?: number; bottom?: number; left?: number };
  margin?: { top?: number; right?: number; bottom?: number; left?: number };
  borderRadius?: number;
  border?: { width?: number; color?: string; style?: 'solid' | 'dashed' | 'dotted' };
  width?: string;
  maxWidth?: string;
  lineHeight?: number;
  letterSpacing?: number;
}

export interface BaseBlock {
  id: string;
  type: BlockType;
  style?: BlockStyle;
}

// ============================================================
// Specific Block Definitions
// ============================================================

export interface TextBlock extends BaseBlock {
  type: 'text';
  content: string;
  inlineStyle?: {
    bold?: boolean;
    italic?: boolean;
    underline?: boolean;
    strikethrough?: boolean;
    link?: string;
    color?: string;
  };
}

export interface ImageBlock extends BaseBlock {
  type: 'image';
  src: string;
  alt: string;
  link?: string;
  width?: string;
  alignment?: 'left' | 'center' | 'right';
}

export interface ButtonBlock extends BaseBlock {
  type: 'button';
  text: string;
  url: string;
  variant?: 'filled' | 'outlined' | 'rounded';
  size?: 'small' | 'medium' | 'large';
  fullWidth?: boolean;
}

export interface DividerBlock extends BaseBlock {
  type: 'divider';
  thickness?: number;
  color?: string;
  lineStyle?: 'solid' | 'dashed' | 'dotted';
}

export interface SpacerBlock extends BaseBlock {
  type: 'spacer';
  height: number;
}

export interface ColumnBlock extends BaseBlock {
  type: 'columns';
  columns: {
    width: number; // percentage
    blocks: Block[];
  }[];
  gap?: number;
}

export interface SocialBlock extends BaseBlock {
  type: 'social';
  networks: {
    name: 'facebook' | 'twitter' | 'linkedin' | 'instagram' | 'youtube' | 'github' | 'custom';
    url: string;
    icon?: string;
    label?: string;
  }[];
  alignment?: 'left' | 'center' | 'right';
  iconSize?: 'small' | 'medium' | 'large';
  iconColor?: string;
}

export interface HeroBlock extends BaseBlock {
  type: 'hero';
  title: string;
  subtitle?: string;
  backgroundImage?: string;
  backgroundColor?: string;
  buttonText?: string;
  buttonUrl?: string;
  minHeight?: string;
}

export interface HeaderBlock extends BaseBlock {
  type: 'header';
  logo?: string;
  logoWidth?: string;
  title?: string;
  subtitle?: string;
  navigation?: { label: string; url: string }[];
}

export interface FooterBlock extends BaseBlock {
  type: 'footer';
  text?: string;
  address?: string;
  unsubscribeUrl?: string;
  socialLinks?: SocialBlock['networks'];
  showDivider?: boolean;
}

export interface VideoBlock extends BaseBlock {
  type: 'video';
  url: string;
  thumbnail?: string;
  title?: string;
  playButtonStyle?: 'default' | 'minimal' | 'custom';
}

export interface HTMLBlock extends BaseBlock {
  type: 'html';
  content: string;
}

// ============================================================
// Union Block Type
// ============================================================

export type Block =
  | TextBlock
  | ImageBlock
  | ButtonBlock
  | DividerBlock
  | SpacerBlock
  | ColumnBlock
  | SocialBlock
  | HeroBlock
  | HeaderBlock
  | FooterBlock
  | VideoBlock
  | HTMLBlock;

// ============================================================
// Template Definition
// ============================================================

export interface TemplateMetadata {
  name: string;
  description?: string;
  category?: 'marketing' | 'notification' | 'transactional' | 'newsletter' | 'auth' | 'custom';
  version?: string;
  author?: string;
  tags?: string[];
  thumbnail?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface TemplateConfig {
  body: {
    backgroundColor?: string;
    maxWidth?: string;
    fontFamily?: string;
    contentBackgroundColor?: string;
    contentPadding?: { top?: number; right?: number; bottom?: number; left?: number };
  };
  head?: {
    preheader?: string;
    meta?: Record<string, string>;
  };
}

export interface EmailTemplate {
  id?: string;
  metadata: TemplateMetadata;
  config: TemplateConfig;
  blocks: Block[];
}

// ============================================================
// Export Options
// ============================================================

export type ExportFormat = 'html' | 'json' | 'mjml';

export interface ExportOptions {
  format: ExportFormat;
  inlineStyles?: boolean;
  minify?: boolean;
  pretty?: boolean;
  includeMetadata?: boolean;
  baseUrl?: string;
}

// ============================================================
// Editor Configuration
// ============================================================

export interface EditorConfig {
  locale?: 'en' | 'zh-CN' | 'zh-TW' | 'ja' | 'ko' | 'es';
  theme?: 'light' | 'dark';
  blocks?: BlockType[];
  showSourceCode?: boolean;
  showPreview?: boolean;
  previewClients?: EmailClient[];
  maxBlockWidth?: string;
  customFonts?: string[];
  mergeTags?: { name: string; value: string; description?: string }[];
}

export type EmailClient = 'outlook' | 'gmail' | 'apple-mail' | 'yahoo' | 'thunderbird';

// ============================================================
// Editor Events
// ============================================================

export type EditorEventType =
  | 'block:add'
  | 'block:remove'
  | 'block:update'
  | 'block:move'
  | 'block:select'
  | 'block:duplicate'
  | 'template:load'
  | 'template:change'
  | 'export'
  | 'undo'
  | 'redo'
  | 'error';

export interface EditorEvent {
  type: EditorEventType;
  blockId?: string;
  block?: Block;
  template?: EmailTemplate;
  data?: unknown;
  timestamp: number;
}

// ============================================================
// Preset Template Category
// ============================================================

export interface PresetTemplate {
  id: string;
  name: string;
  description: string;
  category: TemplateMetadata['category'];
  thumbnail: string;
  template: EmailTemplate;
}

// ============================================================
// Drag and Drop Types
// ============================================================

export interface DragData {
  type: 'new-block' | 'move-block';
  blockType?: BlockType;
  blockId?: string;
  sourceIndex?: number;
}

export interface DropTarget {
  index: number;
  position: 'before' | 'after' | 'inside';
  columnId?: string;
}

// ============================================================
// History (Undo/Redo)
// ============================================================

export interface HistoryEntry {
  blocks: Block[];
  timestamp: number;
  description?: string;
}
