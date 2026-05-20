/**
 * MailForge - Template Engine
 * Manages template state, block operations, and history
 */

import type {
  Block,
  BlockType,
  EmailTemplate,
  TemplateConfig,
  TemplateMetadata,
  HistoryEntry,
  DragData,
  DropTarget,
} from './types.js';

// ============================================================
// Unique ID Generator
// ============================================================

let idCounter = 0;

export function generateId(prefix = 'block'): string {
  idCounter++;
  return `${prefix}_${Date.now()}_${idCounter}_${Math.random().toString(36).substring(2, 7)}`;
}

// ============================================================
// Default Block Factory
// ============================================================

export function createDefaultBlock(type: BlockType): Block {
  const id = generateId(type);

  switch (type) {
    case 'text':
      return {
        id,
        type: 'text',
        content: 'Edit this text block. Click to change the content.',
        style: {
          fontSize: 16,
          textColor: '#333333',
          padding: { top: 10, right: 20, bottom: 10, left: 20 },
          lineHeight: 1.6,
        },
      };

    case 'image':
      return {
        id,
        type: 'image',
        src: 'https://placehold.co/600x300/e2e8f0/64748b?text=Your+Image+Here',
        alt: 'Image placeholder',
        width: '100%',
        alignment: 'center',
        style: {
          padding: { top: 10, right: 20, bottom: 10, left: 20 },
        },
      };

    case 'button':
      return {
        id,
        type: 'button',
        text: 'Click Here',
        url: 'https://example.com',
        variant: 'filled',
        size: 'medium',
        style: {
          padding: { top: 15, right: 20, bottom: 15, left: 20 },
          textAlign: 'center',
        },
      };

    case 'divider':
      return {
        id,
        type: 'divider',
        thickness: 1,
        color: '#e5e7eb',
        lineStyle: 'solid',
        style: {
          padding: { top: 10, right: 20, bottom: 10, left: 20 },
        },
      };

    case 'spacer':
      return {
        id,
        type: 'spacer',
        height: 20,
      };

    case 'columns':
      return {
        id,
        type: 'columns',
        columns: [
          { width: 50, blocks: [createDefaultBlock('text')] },
          { width: 50, blocks: [createDefaultBlock('text')] },
        ],
        gap: 20,
        style: {
          padding: { top: 10, right: 20, bottom: 10, left: 20 },
        },
      };

    case 'social':
      return {
        id,
        type: 'social',
        networks: [
          { name: 'facebook', url: 'https://facebook.com' },
          { name: 'twitter', url: 'https://twitter.com' },
          { name: 'linkedin', url: 'https://linkedin.com' },
        ],
        alignment: 'center',
        iconSize: 'medium',
        style: {
          padding: { top: 15, right: 20, bottom: 15, left: 20 },
        },
      };

    case 'hero':
      return {
        id,
        type: 'hero',
        title: 'Welcome to Our Newsletter',
        subtitle: 'Stay updated with the latest news and updates.',
        backgroundColor: '#6366f1',
        buttonText: 'Get Started',
        buttonUrl: 'https://example.com',
        minHeight: '250px',
        style: {
          padding: { top: 40, right: 40, bottom: 40, left: 40 },
          textAlign: 'center',
        },
      };

    case 'header':
      return {
        id,
        type: 'header',
        title: 'Company Name',
        subtitle: 'Tagline here',
        style: {
          backgroundColor: '#ffffff',
          padding: { top: 20, right: 20, bottom: 20, left: 20 },
          textAlign: 'center',
        },
      };

    case 'footer':
      return {
        id,
        type: 'footer',
        text: '© 2026 Company Name. All rights reserved.',
        address: '123 Street, City, Country',
        unsubscribeUrl: '{{unsubscribe_url}}',
        showDivider: true,
        style: {
          backgroundColor: '#f9fafb',
          padding: { top: 20, right: 20, bottom: 20, left: 20 },
          textAlign: 'center',
          fontSize: 13,
          textColor: '#6b7280',
        },
      };

    case 'video':
      return {
        id,
        type: 'video',
        url: 'https://www.youtube.com/watch?v=example',
        thumbnail: 'https://placehold.co/600x340/1e293b/ffffff?text=▶+Play+Video',
        title: 'Watch our video',
        style: {
          padding: { top: 10, right: 20, bottom: 10, left: 20 },
          textAlign: 'center',
        },
      };

    case 'html':
      return {
        id,
        type: 'html',
        content: '<div style="padding:20px;text-align:center;"><p>Custom HTML block</p></div>',
      };

    default:
      throw new Error(`Unknown block type: ${type}`);
  }
}

// ============================================================
// Template Engine Class
// ============================================================

export class TemplateEngine {
  private template: EmailTemplate;
  private history: HistoryEntry[] = [];
  private historyIndex = -1;
  private maxHistory = 50;
  private listeners: Map<string, Set<Function>> = new Map();

  constructor(template?: EmailTemplate) {
    if (template) {
      this.template = JSON.parse(JSON.stringify(template));
    } else {
      this.template = this.createEmptyTemplate();
    }
    this.saveHistory('Initial state');
  }

  // ----------------------------------------------------------
  // Template CRUD
  // ----------------------------------------------------------

  private createEmptyTemplate(): EmailTemplate {
    return {
      id: generateId('template'),
      metadata: {
        name: 'Untitled Template',
        category: 'custom',
        version: '1.0.0',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      config: {
        body: {
          backgroundColor: '#f4f4f5',
          maxWidth: '600px',
          fontFamily: "'Segoe UI', 'Helvetica Neue', Arial, sans-serif",
          contentBackgroundColor: '#ffffff',
          contentPadding: { top: 0, right: 0, bottom: 0, left: 0 },
        },
        head: {
          preheader: '',
        },
      },
      blocks: [],
    };
  }

  getTemplate(): EmailTemplate {
    return JSON.parse(JSON.stringify(this.template));
  }

  getBlocks(): Block[] {
    return [...this.template.blocks];
  }

  getBlock(id: string): Block | undefined {
    return this.findBlock(this.template.blocks, id);
  }

  private findBlock(blocks: Block[], id: string): Block | undefined {
    for (const block of blocks) {
      if (block.id === id) return block;
      if (block.type === 'columns') {
        for (const col of block.columns) {
          const found = this.findBlock(col.blocks, id);
          if (found) return found;
        }
      }
    }
    return undefined;
  }

  loadTemplate(template: EmailTemplate): void {
    this.template = JSON.parse(JSON.stringify(template));
    this.template.metadata.updatedAt = new Date().toISOString();
    this.history = [];
    this.historyIndex = -1;
    this.saveHistory('Template loaded');
    this.emit('template:load', { template: this.getTemplate() });
  }

  updateMetadata(metadata: Partial<TemplateMetadata>): void {
    Object.assign(this.template.metadata, metadata);
    this.template.metadata.updatedAt = new Date().toISOString();
    this.emit('template:change', { template: this.getTemplate() });
  }

  updateConfig(config: Partial<TemplateConfig>): void {
    Object.assign(this.template.config, config);
    this.emit('template:change', { template: this.getTemplate() });
  }

  // ----------------------------------------------------------
  // Block Operations
  // ----------------------------------------------------------

  addBlock(type: BlockType, index?: number): Block {
    const block = createDefaultBlock(type);
    const insertIndex = index !== undefined ? index : this.template.blocks.length;
    this.template.blocks.splice(insertIndex, 0, block);
    this.template.metadata.updatedAt = new Date().toISOString();
    this.saveHistory(`Add ${type} block`);
    this.emit('block:add', { block, blockId: block.id });
    return block;
  }

  removeBlock(blockId: string): boolean {
    const index = this.template.blocks.findIndex(b => b.id === blockId);
    if (index === -1) {
      // Check inside columns
      return this.removeBlockFromColumns(blockId);
    }
    this.template.blocks.splice(index, 1);
    this.template.metadata.updatedAt = new Date().toISOString();
    this.saveHistory(`Remove block ${blockId}`);
    this.emit('block:remove', { blockId });
    return true;
  }

  private removeBlockFromColumns(blockId: string): boolean {
    for (const block of this.template.blocks) {
      if (block.type === 'columns') {
        for (const col of block.columns) {
          const idx = col.blocks.findIndex(b => b.id === blockId);
          if (idx !== -1) {
            col.blocks.splice(idx, 1);
            this.template.metadata.updatedAt = new Date().toISOString();
            this.saveHistory(`Remove block ${blockId}`);
            this.emit('block:remove', { blockId });
            return true;
          }
        }
      }
    }
    return false;
  }

  updateBlock(blockId: string, updates: Partial<Block>): Block | undefined {
    const block = this.findBlock(this.template.blocks, blockId);
    if (!block) return undefined;
    Object.assign(block, updates);
    this.template.metadata.updatedAt = new Date().toISOString();
    this.saveHistory(`Update block ${blockId}`);
    this.emit('block:update', { block, blockId });
    return { ...block };
  }

  moveBlock(blockId: string, fromIndex: number, toIndex: number): boolean {
    if (fromIndex === toIndex) return false;
    if (fromIndex < 0 || fromIndex >= this.template.blocks.length) return false;
    if (toIndex < 0 || toIndex > this.template.blocks.length) return false;

    const [block] = this.template.blocks.splice(fromIndex, 1);
    this.template.blocks.splice(toIndex, 0, block);
    this.template.metadata.updatedAt = new Date().toISOString();
    this.saveHistory(`Move block ${blockId}`);
    this.emit('block:move', { blockId, data: { fromIndex, toIndex } });
    return true;
  }

  duplicateBlock(blockId: string): Block | undefined {
    const block = this.findBlock(this.template.blocks, blockId);
    if (!block) return undefined;

    const newBlock = JSON.parse(JSON.stringify(block));
    newBlock.id = generateId(newBlock.type);

    const index = this.template.blocks.findIndex(b => b.id === blockId);
    if (index !== -1) {
      this.template.blocks.splice(index + 1, 0, newBlock);
    } else {
      this.template.blocks.push(newBlock);
    }

    this.template.metadata.updatedAt = new Date().toISOString();
    this.saveHistory(`Duplicate block ${blockId}`);
    this.emit('block:duplicate', { block: newBlock, blockId: newBlock.id });
    return newBlock;
  }

  // ----------------------------------------------------------
  // Drag & Drop
  // ----------------------------------------------------------

  handleDrop(dragData: DragData, target: DropTarget): Block | undefined {
    if (dragData.type === 'new-block' && dragData.blockType) {
      const block = createDefaultBlock(dragData.blockType);
      this.template.blocks.splice(target.index, 0, block);
      this.template.metadata.updatedAt = new Date().toISOString();
      this.saveHistory(`Drop new ${dragData.blockType} block`);
      this.emit('block:add', { block, blockId: block.id });
      return block;
    }

    if (dragData.type === 'move-block' && dragData.blockId && dragData.sourceIndex !== undefined) {
      return this.moveBlock(dragData.blockId, dragData.sourceIndex, target.index) ? this.findBlock(this.template.blocks, dragData.blockId) : undefined;
    }

    return undefined;
  }

  // ----------------------------------------------------------
  // History (Undo/Redo)
  // ----------------------------------------------------------

  private saveHistory(description?: string): void {
    // Remove any future entries if we're not at the end
    if (this.historyIndex < this.history.length - 1) {
      this.history = this.history.slice(0, this.historyIndex + 1);
    }

    this.history.push({
      blocks: JSON.parse(JSON.stringify(this.template.blocks)),
      timestamp: Date.now(),
      description,
    });

    // Limit history size
    if (this.history.length > this.maxHistory) {
      this.history.shift();
    }

    this.historyIndex = this.history.length - 1;
  }

  undo(): boolean {
    if (this.historyIndex <= 0) return false;
    this.historyIndex--;
    this.template.blocks = JSON.parse(JSON.stringify(this.history[this.historyIndex].blocks));
    this.template.metadata.updatedAt = new Date().toISOString();
    this.emit('undo', { data: this.history[this.historyIndex] });
    return true;
  }

  redo(): boolean {
    if (this.historyIndex >= this.history.length - 1) return false;
    this.historyIndex++;
    this.template.blocks = JSON.parse(JSON.stringify(this.history[this.historyIndex].blocks));
    this.template.metadata.updatedAt = new Date().toISOString();
    this.emit('redo', { data: this.history[this.historyIndex] });
    return true;
  }

  canUndo(): boolean {
    return this.historyIndex > 0;
  }

  canRedo(): boolean {
    return this.historyIndex < this.history.length - 1;
  }

  // ----------------------------------------------------------
  // Template Validation
  // ----------------------------------------------------------

  validate(): { valid: boolean; errors: string[] } {
    const errors: string[] = [];

    if (!this.template.metadata.name) {
      errors.push('Template name is required');
    }

    if (this.template.blocks.length === 0) {
      errors.push('Template must have at least one block');
    }

    for (const block of this.template.blocks) {
      const blockErrors = this.validateBlock(block);
      errors.push(...blockErrors);
    }

    return { valid: errors.length === 0, errors };
  }

  private validateBlock(block: Block): string[] {
    const errors: string[] = [];

    if (!block.id) {
      errors.push(`Block of type "${block.type}" is missing an ID`);
    }

    switch (block.type) {
      case 'text':
        if (!(block as any).content) {
          errors.push(`Text block "${block.id}" has empty content`);
        }
        break;
      case 'image':
        if (!(block as any).src) {
          errors.push(`Image block "${block.id}" is missing a source URL`);
        }
        break;
      case 'button':
        if (!(block as any).url) {
          errors.push(`Button block "${block.id}" is missing a URL`);
        }
        break;
      case 'video':
        if (!(block as any).url) {
          errors.push(`Video block "${block.id}" is missing a URL`);
        }
        break;
      case 'columns': {
        const colBlock = block as any;
        if (!colBlock.columns || colBlock.columns.length === 0) {
          errors.push(`Column block "${block.id}" has no columns`);
        }
        const totalWidth = colBlock.columns?.reduce((sum: number, col: any) => sum + col.width, 0) || 0;
        if (Math.abs(totalWidth - 100) > 1) {
          errors.push(`Column block "${block.id}" column widths must sum to 100% (current: ${totalWidth}%)`);
        }
        break;
      }
    }

    return errors;
  }

  // ----------------------------------------------------------
  // Merge Tags
  // ----------------------------------------------------------

  processMergeTags(html: string, data?: Record<string, string>): string {
    let result = html;
    const defaultData: Record<string, string> = {
      unsubscribe_url: '#',
      preview_text: '',
      ...data,
    };

    for (const [key, value] of Object.entries(defaultData)) {
      result = result.replace(new RegExp(`\\{\\{${key}\\}\\}`, 'g'), value);
    }

    return result;
  }

  // ----------------------------------------------------------
  // Event System
  // ----------------------------------------------------------

  on(event: string, callback: Function): () => void {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, new Set());
    }
    this.listeners.get(event)!.add(callback);
    return () => this.off(event, callback);
  }

  off(event: string, callback: Function): void {
    this.listeners.get(event)?.delete(callback);
  }

  private emit(event: string, data: Record<string, unknown>): void {
    const listeners = this.listeners.get(event);
    if (listeners) {
      for (const cb of listeners) {
        try {
          cb({ type: event, ...data, timestamp: Date.now() });
        } catch (err) {
          this.emit('error', { data: err });
        }
      }
    }
  }

  // ----------------------------------------------------------
  // Serialization
  // ----------------------------------------------------------

  toJSON(): string {
    return JSON.stringify(this.getTemplate(), null, 2);
  }

  static fromJSON(json: string): TemplateEngine {
    const template = JSON.parse(json) as EmailTemplate;
    return new TemplateEngine(template);
  }
}
