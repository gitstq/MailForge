/**
 * MailForge - Editor Component
 * Web Component-based drag-and-drop email template editor
 */

import { TemplateEngine } from '../core/engine.js';
import type {
  Block,
  BlockType,
  EditorConfig,
  EmailTemplate,
  ExportOptions,
  EditorEvent,
} from '../core/types.js';
import { generateEmailHTML, exportToJSON, exportToMJML } from '../export/html-exporter.js';
import { presetTemplates, getPresetTemplate } from '../templates/presets.js';

// ============================================================
// Block Type Labels & Icons
// ============================================================

const BLOCK_LABELS: Record<BlockType, { label: string; icon: string }> = {
  text: { label: 'Text', icon: '📝' },
  image: { label: 'Image', icon: '🖼️' },
  button: { label: 'Button', icon: '🔘' },
  divider: { label: 'Divider', icon: '➖' },
  spacer: { label: 'Spacer', icon: '↕️' },
  columns: { label: 'Columns', icon: '📐' },
  social: { label: 'Social', icon: '🔗' },
  hero: { label: 'Hero', icon: '🎯' },
  header: { label: 'Header', icon: '📋' },
  footer: { label: 'Footer', icon: '📎' },
  video: { label: 'Video', icon: '🎬' },
  html: { label: 'HTML', icon: '💻' },
};

// ============================================================
// Editor Styles (CSS)
// ============================================================

const EDITOR_STYLES = `
:host {
  --mf-primary: #6366f1;
  --mf-primary-hover: #4f46e5;
  --mf-bg: #f9fafb;
  --mf-surface: #ffffff;
  --mf-border: #e5e7eb;
  --mf-text: #1f2937;
  --mf-text-secondary: #6b7280;
  --mf-danger: #ef4444;
  --mf-success: #059669;
  --mf-warning: #f59e0b;
  --mf-radius: 8px;
  --mf-shadow: 0 1px 3px rgba(0,0,0,0.1);
  --mf-font: 'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif;
  display: block;
  font-family: var(--mf-font);
  color: var(--mf-text);
}

* { box-sizing: border-box; margin: 0; padding: 0; }

.mf-editor {
  display: flex;
  height: 100vh;
  overflow: hidden;
}

/* Sidebar */
.mf-sidebar {
  width: 260px;
  background: var(--mf-surface);
  border-right: 1px solid var(--mf-border);
  overflow-y: auto;
  flex-shrink: 0;
}

.mf-sidebar-section {
  padding: 16px;
  border-bottom: 1px solid var(--mf-border);
}

.mf-sidebar-title {
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--mf-text-secondary);
  margin-bottom: 10px;
}

.mf-block-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.mf-block-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 10px 6px;
  border: 1px solid var(--mf-border);
  border-radius: var(--mf-radius);
  cursor: grab;
  transition: all 0.15s ease;
  background: var(--mf-surface);
  font-size: 11px;
  color: var(--mf-text-secondary);
  user-select: none;
}

.mf-block-item:hover {
  border-color: var(--mf-primary);
  background: #f0f0ff;
  color: var(--mf-primary);
}

.mf-block-item:active { cursor: grabbing; opacity: 0.7; }

.mf-block-item .icon { font-size: 20px; }

.mf-preset-item {
  display: block;
  width: 100%;
  padding: 10px 12px;
  border: 1px solid var(--mf-border);
  border-radius: var(--mf-radius);
  cursor: pointer;
  transition: all 0.15s ease;
  background: var(--mf-surface);
  text-align: left;
  margin-bottom: 6px;
}

.mf-preset-item:hover {
  border-color: var(--mf-primary);
  background: #f0f0ff;
}

.mf-preset-name { font-size: 13px; font-weight: 600; color: var(--mf-text); }
.mf-preset-desc { font-size: 11px; color: var(--mf-text-secondary); margin-top: 2px; }

/* Canvas */
.mf-canvas-wrapper {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.mf-toolbar {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  background: var(--mf-surface);
  border-bottom: 1px solid var(--mf-border);
  flex-shrink: 0;
}

.mf-toolbar-btn {
  padding: 6px 12px;
  border: 1px solid var(--mf-border);
  border-radius: 6px;
  background: var(--mf-surface);
  cursor: pointer;
  font-size: 13px;
  color: var(--mf-text);
  transition: all 0.15s ease;
  display: flex;
  align-items: center;
  gap: 4px;
}

.mf-toolbar-btn:hover { border-color: var(--mf-primary); color: var(--mf-primary); }
.mf-toolbar-btn:disabled { opacity: 0.4; cursor: not-allowed; }
.mf-toolbar-btn.primary { background: var(--mf-primary); color: white; border-color: var(--mf-primary); }
.mf-toolbar-btn.primary:hover { background: var(--mf-primary-hover); }
.mf-toolbar-spacer { flex: 1; }

.mf-canvas {
  flex: 1;
  overflow-y: auto;
  padding: 24px;
  background: var(--mf-bg);
  display: flex;
  justify-content: center;
}

.mf-canvas-content {
  width: 100%;
  max-width: 600px;
  background: var(--mf-surface);
  border-radius: var(--mf-radius);
  box-shadow: var(--mf-shadow);
  min-height: 400px;
  position: relative;
}

.mf-empty-canvas {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 400px;
  color: var(--mf-text-secondary);
  gap: 12px;
}

.mf-empty-canvas .icon { font-size: 48px; opacity: 0.5; }
.mf-empty-canvas p { font-size: 14px; }

/* Block in Canvas */
.mf-canvas-block {
  position: relative;
  border: 2px solid transparent;
  transition: border-color 0.15s ease;
  cursor: pointer;
}

.mf-canvas-block:hover { border-color: #c7d2fe; }
.mf-canvas-block.selected { border-color: var(--mf-primary); }
.mf-canvas-block.drag-over { border-color: var(--mf-warning); border-style: dashed; }

.mf-block-actions {
  position: absolute;
  top: -32px;
  right: 4px;
  display: none;
  gap: 4px;
  z-index: 10;
}

.mf-canvas-block:hover .mf-block-actions,
.mf-canvas-block.selected .mf-block-actions { display: flex; }

.mf-block-action-btn {
  width: 24px;
  height: 24px;
  border: 1px solid var(--mf-border);
  border-radius: 4px;
  background: var(--mf-surface);
  cursor: pointer;
  font-size: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--mf-text-secondary);
  transition: all 0.15s;
}

.mf-block-action-btn:hover { background: var(--mf-primary); color: white; border-color: var(--mf-primary); }
.mf-block-action-btn.danger:hover { background: var(--mf-danger); border-color: var(--mf-danger); }

.mf-drop-indicator {
  height: 3px;
  background: var(--mf-primary);
  border-radius: 2px;
  margin: 0 16px;
  display: none;
}

.mf-drop-indicator.visible { display: block; }

/* Properties Panel */
.mf-properties {
  width: 300px;
  background: var(--mf-surface);
  border-left: 1px solid var(--mf-border);
  overflow-y: auto;
  flex-shrink: 0;
}

.mf-properties-header {
  padding: 16px;
  border-bottom: 1px solid var(--mf-border);
  font-size: 14px;
  font-weight: 600;
}

.mf-properties-content { padding: 16px; }

.mf-prop-group { margin-bottom: 16px; }
.mf-prop-label { font-size: 12px; font-weight: 600; color: var(--mf-text-secondary); margin-bottom: 6px; display: block; }

.mf-prop-input {
  width: 100%;
  padding: 8px 10px;
  border: 1px solid var(--mf-border);
  border-radius: 6px;
  font-size: 13px;
  color: var(--mf-text);
  outline: none;
  transition: border-color 0.15s;
}

.mf-prop-input:focus { border-color: var(--mf-primary); }

.mf-prop-textarea {
  width: 100%;
  padding: 8px 10px;
  border: 1px solid var(--mf-border);
  border-radius: 6px;
  font-size: 13px;
  color: var(--mf-text);
  outline: none;
  resize: vertical;
  min-height: 80px;
  font-family: inherit;
}

.mf-prop-textarea:focus { border-color: var(--mf-primary); }

.mf-prop-select {
  width: 100%;
  padding: 8px 10px;
  border: 1px solid var(--mf-border);
  border-radius: 6px;
  font-size: 13px;
  color: var(--mf-text);
  outline: none;
  background: var(--mf-surface);
}

.mf-prop-color {
  width: 100%;
  height: 36px;
  border: 1px solid var(--mf-border);
  border-radius: 6px;
  padding: 2px;
  cursor: pointer;
}

.mf-prop-row {
  display: flex;
  gap: 8px;
}

.mf-prop-row > * { flex: 1; }

/* Preview Modal */
.mf-preview-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0,0,0,0.5);
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
}

.mf-preview-modal {
  width: 90vw;
  max-width: 900px;
  height: 85vh;
  background: var(--mf-surface);
  border-radius: 12px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  box-shadow: 0 20px 60px rgba(0,0,0,0.3);
}

.mf-preview-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  border-bottom: 1px solid var(--mf-border);
}

.mf-preview-tabs { display: flex; gap: 4px; }

.mf-preview-tab {
  padding: 6px 12px;
  border: 1px solid var(--mf-border);
  border-radius: 6px;
  background: transparent;
  cursor: pointer;
  font-size: 12px;
  color: var(--mf-text-secondary);
  transition: all 0.15s;
}

.mf-preview-tab.active { background: var(--mf-primary); color: white; border-color: var(--mf-primary); }

.mf-preview-close {
  width: 32px;
  height: 32px;
  border: none;
  border-radius: 6px;
  background: transparent;
  cursor: pointer;
  font-size: 18px;
  color: var(--mf-text-secondary);
  display: flex;
  align-items: center;
  justify-content: center;
}

.mf-preview-close:hover { background: #fee2e2; color: var(--mf-danger); }

.mf-preview-body {
  flex: 1;
  overflow: auto;
  background: #f4f4f5;
}

.mf-preview-body iframe {
  width: 100%;
  height: 100%;
  border: none;
}

/* Source Code View */
.mf-source-view {
  flex: 1;
  overflow: auto;
  padding: 16px;
  background: #1e293b;
}

.mf-source-code {
  font-family: 'Fira Code', 'Consolas', monospace;
  font-size: 13px;
  line-height: 1.6;
  color: #e2e8f0;
  white-space: pre-wrap;
  word-break: break-all;
}

/* Responsive */
@media (max-width: 1024px) {
  .mf-properties { display: none; }
}

@media (max-width: 768px) {
  .mf-sidebar { width: 200px; }
  .mf-block-grid { grid-template-columns: 1fr; }
}
`;

// ============================================================
// MailForge Editor Web Component
// ============================================================

export class MailForgeEditor extends HTMLElement {
  private engine: TemplateEngine;
  private config: EditorConfig;
  private selectedBlockId: string | null = null;
  private dragType: BlockType | null = null;

  // Shadows
  private shadow: ShadowRoot;
  private container!: HTMLDivElement;

  constructor(config: EditorConfig = {}) {
    super();
    this.config = {
      locale: 'en',
      theme: 'light',
      showSourceCode: true,
      showPreview: true,
      previewClients: ['outlook', 'gmail', 'apple-mail'],
      ...config,
    };
    this.engine = new TemplateEngine();
    this.shadow = this.attachShadow({ mode: 'open' });
  }

  connectedCallback(): void {
    this.render();
    this.attachEvents();
  }

  disconnectedCallback(): void {
    // Cleanup
  }

  // ----------------------------------------------------------
  // Public API
  // ----------------------------------------------------------

  getEngine(): TemplateEngine {
    return this.engine;
  }

  getTemplate(): EmailTemplate {
    return this.engine.getTemplate();
  }

  loadTemplate(template: EmailTemplate): void {
    this.engine.loadTemplate(template);
    this.selectedBlockId = null;
    this.render();
  }

  loadPreset(presetId: string): void {
    const preset = getPresetTemplate(presetId);
    if (preset) {
      this.engine.loadTemplate(preset.template);
      this.selectedBlockId = null;
      this.render();
    }
  }

  exportHTML(): string {
    return generateEmailHTML(this.engine.getTemplate(), { format: 'html', pretty: true });
  }

  exportJSON(): string {
    return exportToJSON(this.engine.getTemplate(), { format: 'json', pretty: true });
  }

  exportMJML(): string {
    return exportToMJML(this.engine.getTemplate());
  }

  export(options: ExportOptions): string {
    switch (options.format) {
      case 'html': return this.exportHTML();
      case 'json': return this.exportJSON();
      case 'mjml': return this.exportMJML();
      default: return this.exportHTML();
    }
  }

  on(event: string, callback: (e: EditorEvent) => void): () => void {
    return this.engine.on(event, callback);
  }

  // ----------------------------------------------------------
  // Render
  // ----------------------------------------------------------

  private render(): void {
    const template = this.engine.getTemplate();

    this.shadow.innerHTML = `
      <style>${EDITOR_STYLES}</style>
      <div class="mf-editor">
        ${this.renderSidebar()}
        ${this.renderCanvas(template)}
        ${this.renderProperties()}
      </div>
    `;

    this.container = this.shadow.querySelector('.mf-editor') as HTMLDivElement;
    this.attachEvents();
  }

  private renderSidebar(): string {
    const allBlockTypes: BlockType[] = ['text', 'image', 'button', 'divider', 'spacer', 'columns', 'social', 'hero', 'header', 'footer', 'video', 'html'];

    const blocks = (this.config.blocks || allBlockTypes).map(type => {
      const info = BLOCK_LABELS[type];
      return `<div class="mf-block-item" draggable="true" data-block-type="${type}">
        <span class="icon">${info.icon}</span>
        <span>${info.label}</span>
      </div>`;
    }).join('');

    const presets = presetTemplates.map(p =>
      `<div class="mf-preset-item" data-preset-id="${p.id}">
        <div class="mf-preset-name">${p.thumbnail} ${p.name}</div>
        <div class="mf-preset-desc">${p.description}</div>
      </div>`
    ).join('');

    return `
      <div class="mf-sidebar">
        <div class="mf-sidebar-section">
          <div class="mf-sidebar-title">📦 Blocks</div>
          <div class="mf-block-grid">${blocks}</div>
        </div>
        <div class="mf-sidebar-section">
          <div class="mf-sidebar-title">📋 Templates</div>
          ${presets}
        </div>
      </div>
    `;
  }

  private renderCanvas(template: EmailTemplate): string {
    const blocks = template.blocks;

    const blocksHtml = blocks.length > 0
      ? blocks.map((block, index) => this.renderCanvasBlock(block, index)).join('\n')
      : `<div class="mf-empty-canvas">
          <span class="icon">✉️</span>
          <p>Drag blocks from the sidebar or click a template to get started</p>
        </div>`;

    return `
      <div class="mf-canvas-wrapper">
        <div class="mf-toolbar">
          <button class="mf-toolbar-btn" id="mf-undo" title="Undo" ${!this.engine.canUndo() ? 'disabled' : ''}>↩️ Undo</button>
          <button class="mf-toolbar-btn" id="mf-redo" title="Redo" ${!this.engine.canRedo() ? 'disabled' : ''}>↪️ Redo</button>
          <div class="mf-toolbar-spacer"></div>
          ${this.config.showSourceCode !== false ? '<button class="mf-toolbar-btn" id="mf-source">💻 Source</button>' : ''}
          ${this.config.showPreview !== false ? '<button class="mf-toolbar-btn" id="mf-preview">👁️ Preview</button>' : ''}
          <button class="mf-toolbar-btn primary" id="mf-export-html">📤 Export HTML</button>
        </div>
        <div class="mf-canvas">
          <div class="mf-canvas-content" id="mf-canvas-content">
            ${blocksHtml}
          </div>
        </div>
      </div>
    `;
  }

  private renderCanvasBlock(block: Block, index: number): string {
    const isSelected = block.id === this.selectedBlockId;
    const preview = this.renderBlockPreview(block);

    return `
      <div class="mf-canvas-block ${isSelected ? 'selected' : ''}" data-block-id="${block.id}" data-block-index="${index}" draggable="true">
        <div class="mf-block-actions">
          <button class="mf-block-action-btn" data-action="move-up" title="Move Up">⬆️</button>
          <button class="mf-block-action-btn" data-action="move-down" title="Move Down">⬇️</button>
          <button class="mf-block-action-btn" data-action="duplicate" title="Duplicate">📋</button>
          <button class="mf-block-action-btn danger" data-action="delete" title="Delete">🗑️</button>
        </div>
        ${preview}
      </div>
      <div class="mf-drop-indicator" data-drop-index="${index + 1}"></div>
    `;
  }

  private renderBlockPreview(block: Block): string {
    switch (block.type) {
      case 'text':
        return `<div style="padding:12px 20px;font-size:${block.style?.fontSize || 16}px;color:${block.style?.textColor || '#333'};line-height:${block.style?.lineHeight || 1.6};text-align:${block.style?.textAlign || 'left'}">${(block as any).content || 'Empty text block'}</div>`;
      case 'image':
        return `<div style="padding:10px 20px;text-align:${(block as any).alignment || 'center'}"><img src="${(block as any).src}" alt="${(block as any).alt || ''}" style="max-width:100%;border-radius:4px;" /></div>`;
      case 'button':
        return `<div style="padding:15px 20px;text-align:center"><span style="display:inline-block;padding:10px 28px;background:#6366f1;color:white;border-radius:4px;font-weight:600;font-size:${(block as any).size === 'large' ? '17' : (block as any).size === 'small' ? '13' : '15'}px;">${(block as any).text || 'Button'}</span></div>`;
      case 'divider':
        return `<div style="padding:10px 20px"><hr style="border:none;border-top:${(block as any).thickness || 1}px ${(block as any).style || 'solid'} ${(block as any).color || '#e5e7eb'}" /></div>`;
      case 'spacer':
        return `<div style="height:${(block as any).height || 20}px;background:repeating-linear-gradient(45deg,transparent,transparent 5px,#f0f0f0 5px,#f0f0f0 10px);opacity:0.5;display:flex;align-items:center;justify-content:center;font-size:11px;color:#999;">↕ ${(block as any).height || 20}px</div>`;
      case 'hero':
        return `<div style="background:${(block as any).backgroundColor || '#6366f1'};padding:30px 20px;text-align:center;min-height:120px;display:flex;flex-direction:column;align-items:center;justify-content:center;"><h2 style="color:white;margin:0 0 8px;font-size:22px;">${(block as any).title || 'Hero'}</h2>${(block as any).subtitle ? `<p style="color:rgba(255,255,255,0.8);margin:0;font-size:14px;">${(block as any).subtitle}</p>` : ''}</div>`;
      case 'header':
        return `<div style="padding:16px 20px;text-align:center;border-bottom:1px solid #e5e7eb;"><h3 style="margin:0;font-size:18px;">${(block as any).title || 'Header'}</h3>${(block as any).subtitle ? `<p style="margin:4px 0 0;font-size:13px;color:#6b7280;">${(block as any).subtitle}</p>` : ''}</div>`;
      case 'footer':
        return `<div style="padding:16px 20px;text-align:center;background:#f9fafb;border-top:1px solid #e5e7eb;"><p style="font-size:12px;color:#6b7280;">${(block as any).text || 'Footer'}</p></div>`;
      case 'social':
        return `<div style="padding:12px 20px;text-align:center;display:flex;gap:12px;justify-content:center;">${(block as any).networks?.map((n: any) => `<span style="font-size:20px;" title="${n.name}">${n.name === 'twitter' ? '🐦' : n.name === 'facebook' ? '📘' : n.name === 'linkedin' ? '💼' : n.name === 'github' ? '🐙' : n.name === 'instagram' ? '📷' : n.name === 'youtube' ? '📺' : '🔗'}</span>`).join('') || 'Social links'}</div>`;
      case 'columns':
        return `<div style="padding:10px 20px;display:flex;gap:10px;">${(block as any).columns?.map((c: any) => `<div style="flex:${c.width};background:#f9fafb;border:1px dashed #d1d5db;border-radius:4px;padding:10px;text-align:center;font-size:12px;color:#6b7280;">${c.width}%</div>`).join('') || 'Columns'}</div>`;
      case 'video':
        return `<div style="padding:10px 20px;text-align:center;background:#1e293b;border-radius:8px;margin:10px 20px;"><span style="font-size:32px;">▶</span><p style="color:#94a3b8;font-size:13px;margin-top:8px;">${(block as any).title || 'Video'}</p></div>`;
      case 'html':
        return `<div style="padding:10px 20px;background:#f0fdf4;border:1px solid #bbf7d0;border-radius:4px;margin:10px 20px;font-size:12px;color:#166534;">💻 Custom HTML Block</div>`;
      default:
        return `<div style="padding:10px 20px;color:#999;">Unknown block</div>`;
    }
  }

  private renderProperties(): string {
    if (!this.selectedBlockId) {
      return `
        <div class="mf-properties">
          <div class="mf-properties-header">⚙️ Properties</div>
          <div class="mf-properties-content">
            <p style="color:var(--mf-text-secondary);font-size:13px;">Select a block to edit its properties</p>
          </div>
        </div>
      `;
    }

    const block = this.engine.getBlock(this.selectedBlockId);
    if (!block) return '';

    const info = BLOCK_LABELS[block.type];
    let fields = '';

    switch (block.type) {
      case 'text':
        fields = `
          <div class="mf-prop-group">
            <label class="mf-prop-label">Content</label>
            <textarea class="mf-prop-textarea" data-prop="content" rows="4">${(block as any).content || ''}</textarea>
          </div>
          <div class="mf-prop-group">
            <label class="mf-prop-label">Font Size</label>
            <input type="number" class="mf-prop-input" data-prop="style.fontSize" value="${block.style?.fontSize || 16}" min="10" max="72" />
          </div>
          <div class="mf-prop-group">
            <label class="mf-prop-label">Text Color</label>
            <input type="color" class="mf-prop-color" data-prop="style.textColor" value="${block.style?.textColor || '#333333'}" />
          </div>
          <div class="mf-prop-group">
            <label class="mf-prop-label">Alignment</label>
            <select class="mf-prop-select" data-prop="style.textAlign">
              <option value="left" ${block.style?.textAlign === 'left' ? 'selected' : ''}>Left</option>
              <option value="center" ${block.style?.textAlign === 'center' ? 'selected' : ''}>Center</option>
              <option value="right" ${block.style?.textAlign === 'right' ? 'selected' : ''}>Right</option>
            </select>
          </div>
        `;
        break;
      case 'image':
        fields = `
          <div class="mf-prop-group">
            <label class="mf-prop-label">Image URL</label>
            <input type="text" class="mf-prop-input" data-prop="src" value="${(block as any).src || ''}" />
          </div>
          <div class="mf-prop-group">
            <label class="mf-prop-label">Alt Text</label>
            <input type="text" class="mf-prop-input" data-prop="alt" value="${(block as any).alt || ''}" />
          </div>
          <div class="mf-prop-group">
            <label class="mf-prop-label">Link URL</label>
            <input type="text" class="mf-prop-input" data-prop="link" value="${(block as any).link || ''}" />
          </div>
          <div class="mf-prop-group">
            <label class="mf-prop-label">Alignment</label>
            <select class="mf-prop-select" data-prop="alignment">
              <option value="left" ${(block as any).alignment === 'left' ? 'selected' : ''}>Left</option>
              <option value="center" ${(block as any).alignment === 'center' ? 'selected' : ''}>Center</option>
              <option value="right" ${(block as any).alignment === 'right' ? 'selected' : ''}>Right</option>
            </select>
          </div>
        `;
        break;
      case 'button':
        fields = `
          <div class="mf-prop-group">
            <label class="mf-prop-label">Button Text</label>
            <input type="text" class="mf-prop-input" data-prop="text" value="${(block as any).text || ''}" />
          </div>
          <div class="mf-prop-group">
            <label class="mf-prop-label">URL</label>
            <input type="text" class="mf-prop-input" data-prop="url" value="${(block as any).url || ''}" />
          </div>
          <div class="mf-prop-group">
            <label class="mf-prop-label">Variant</label>
            <select class="mf-prop-select" data-prop="variant">
              <option value="filled" ${(block as any).variant === 'filled' ? 'selected' : ''}>Filled</option>
              <option value="outlined" ${(block as any).variant === 'outlined' ? 'selected' : ''}>Outlined</option>
              <option value="rounded" ${(block as any).variant === 'rounded' ? 'selected' : ''}>Rounded</option>
            </select>
          </div>
          <div class="mf-prop-group">
            <label class="mf-prop-label">Size</label>
            <select class="mf-prop-select" data-prop="size">
              <option value="small" ${(block as any).size === 'small' ? 'selected' : ''}>Small</option>
              <option value="medium" ${(block as any).size === 'medium' ? 'selected' : ''}>Medium</option>
              <option value="large" ${(block as any).size === 'large' ? 'selected' : ''}>Large</option>
            </select>
          </div>
        `;
        break;
      case 'hero':
        fields = `
          <div class="mf-prop-group">
            <label class="mf-prop-label">Title</label>
            <input type="text" class="mf-prop-input" data-prop="title" value="${(block as any).title || ''}" />
          </div>
          <div class="mf-prop-group">
            <label class="mf-prop-label">Subtitle</label>
            <input type="text" class="mf-prop-input" data-prop="subtitle" value="${(block as any).subtitle || ''}" />
          </div>
          <div class="mf-prop-group">
            <label class="mf-prop-label">Background Color</label>
            <input type="color" class="mf-prop-color" data-prop="backgroundColor" value="${(block as any).backgroundColor || '#6366f1'}" />
          </div>
          <div class="mf-prop-group">
            <label class="mf-prop-label">Button Text</label>
            <input type="text" class="mf-prop-input" data-prop="buttonText" value="${(block as any).buttonText || ''}" />
          </div>
          <div class="mf-prop-group">
            <label class="mf-prop-label">Button URL</label>
            <input type="text" class="mf-prop-input" data-prop="buttonUrl" value="${(block as any).buttonUrl || ''}" />
          </div>
        `;
        break;
      case 'spacer':
        fields = `
          <div class="mf-prop-group">
            <label class="mf-prop-label">Height (px)</label>
            <input type="number" class="mf-prop-input" data-prop="height" value="${(block as any).height || 20}" min="5" max="200" />
          </div>
        `;
        break;
      case 'divider':
        fields = `
          <div class="mf-prop-group">
            <label class="mf-prop-label">Color</label>
            <input type="color" class="mf-prop-color" data-prop="color" value="${(block as any).color || '#e5e7eb'}" />
          </div>
          <div class="mf-prop-group">
            <label class="mf-prop-label">Thickness</label>
            <input type="number" class="mf-prop-input" data-prop="thickness" value="${(block as any).thickness || 1}" min="1" max="10" />
          </div>
          <div class="mf-prop-group">
            <label class="mf-prop-label">Style</label>
            <select class="mf-prop-select" data-prop="style">
              <option value="solid" ${(block as any).style === 'solid' ? 'selected' : ''}>Solid</option>
              <option value="dashed" ${(block as any).style === 'dashed' ? 'selected' : ''}>Dashed</option>
              <option value="dotted" ${(block as any).style === 'dotted' ? 'selected' : ''}>Dotted</option>
            </select>
          </div>
        `;
        break;
      default:
        fields = `<p style="color:var(--mf-text-secondary);font-size:13px;">Properties for ${info.label} block</p>`;
    }

    return `
      <div class="mf-properties">
        <div class="mf-properties-header">${info.icon} ${info.label} Properties</div>
        <div class="mf-properties-content">
          ${fields}
        </div>
      </div>
    `;
  }

  // ----------------------------------------------------------
  // Event Handling
  // ----------------------------------------------------------

  private attachEvents(): void {
    if (!this.container) return;

    // Block drag from sidebar
    this.container.querySelectorAll('.mf-block-item[draggable]').forEach(el => {
      el.addEventListener('dragstart', (e) => {
        this.dragType = (el as HTMLElement).dataset.blockType as BlockType;
        (e as DragEvent).dataTransfer!.setData('text/plain', 'new-block');
      });
      el.addEventListener('dragend', () => { this.dragType = null; });
      // Also support click to add
      el.addEventListener('click', () => {
        const type = (el as HTMLElement).dataset.blockType as BlockType;
        if (type) {
          this.engine.addBlock(type);
          this.render();
        }
      });
    });

    // Preset click
    this.container.querySelectorAll('.mf-preset-item').forEach(el => {
      el.addEventListener('click', () => {
        const presetId = (el as HTMLElement).dataset.presetId;
        if (presetId) this.loadPreset(presetId);
      });
    });

    // Canvas block events
    this.container.querySelectorAll('.mf-canvas-block').forEach(el => {
      const blockEl = el as HTMLElement;
      const blockId = blockEl.dataset.blockId!;

      // Select block
      blockEl.addEventListener('click', (e) => {
        e.stopPropagation();
        this.selectedBlockId = blockId;
        this.render();
      });

      // Block actions
      blockEl.querySelectorAll('.mf-block-action-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const action = (btn as HTMLElement).dataset.action;
          const index = parseInt(blockEl.dataset.blockIndex || '0');

          switch (action) {
            case 'delete':
              this.engine.removeBlock(blockId);
              this.selectedBlockId = null;
              break;
            case 'duplicate':
              this.engine.duplicateBlock(blockId);
              break;
            case 'move-up':
              if (index > 0) this.engine.moveBlock(blockId, index, index - 1);
              break;
            case 'move-down':
              this.engine.moveBlock(blockId, index, index + 1);
              break;
          }
          this.render();
        });
      });

      // Block drag reorder
      blockEl.addEventListener('dragstart', (e) => {
        (e as DragEvent).dataTransfer!.setData('text/plain', 'move-block');
        (e as DragEvent).dataTransfer!.setData('block-id', blockId);
        (e as DragEvent).dataTransfer!.setData('block-index', blockEl.dataset.blockIndex || '0');
      });
    });

    // Canvas drop zone
    const canvasContent = this.container.querySelector('#mf-canvas-content');
    if (canvasContent) {
      canvasContent.addEventListener('dragover', (e) => {
        e.preventDefault();
        (e as DragEvent).dataTransfer!.dropEffect = 'copy';
      });

      canvasContent.addEventListener('drop', (e) => {
        e.preventDefault();
        const data = (e as DragEvent).dataTransfer!;
        const type = data.getData('text/plain');

        if (type === 'new-block' && this.dragType) {
          this.engine.addBlock(this.dragType);
          this.render();
        }
      });
    }

    // Deselect on canvas click
    const canvas = this.container.querySelector('.mf-canvas');
    if (canvas) {
      canvas.addEventListener('click', () => {
        this.selectedBlockId = null;
        this.render();
      });
    }

    // Toolbar buttons
    const undoBtn = this.container.querySelector('#mf-undo');
    const redoBtn = this.container.querySelector('#mf-redo');
    const previewBtn = this.container.querySelector('#mf-preview');
    const sourceBtn = this.container.querySelector('#mf-source');
    const exportBtn = this.container.querySelector('#mf-export-html');

    undoBtn?.addEventListener('click', () => { this.engine.undo(); this.render(); });
    redoBtn?.addEventListener('click', () => { this.engine.redo(); this.render(); });

    previewBtn?.addEventListener('click', () => this.showPreview());
    sourceBtn?.addEventListener('click', () => this.showSourceCode());
    exportBtn?.addEventListener('click', () => {
      const html = this.exportHTML();
      const blob = new Blob([html], { type: 'text/html' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${this.engine.getTemplate().metadata.name || 'email'}.html`;
      a.click();
      URL.revokeObjectURL(url);
    });

    // Property inputs
    this.container.querySelectorAll('.mf-prop-input, .mf-prop-textarea, .mf-prop-select, .mf-prop-color').forEach(input => {
      const handler = () => {
        if (!this.selectedBlockId) return;
        const prop = (input as HTMLElement).dataset.prop!;
        let value: any = (input as HTMLInputElement).value;

        // Handle nested properties
        if (prop.includes('.')) {
          const [parent, child] = prop.split('.');
          const updates: any = {};
          if (!updates[parent]) updates[parent] = {};
          if (child === 'fontSize' || child === 'lineHeight' || child === 'letterSpacing' || child === 'borderRadius') {
            value = parseFloat(value);
          }
          updates[parent] = { ...((this.engine.getBlock(this.selectedBlockId) as any)?.[parent] || {}), [child]: value };
          this.engine.updateBlock(this.selectedBlockId, updates);
        } else {
          this.engine.updateBlock(this.selectedBlockId, { [prop]: value });
        }
        this.render();
      };

      input.addEventListener('input', handler);
      input.addEventListener('change', handler);
    });
  }

  // ----------------------------------------------------------
  // Preview & Source Code
  // ----------------------------------------------------------

  private showPreview(): void {
    const html = this.exportHTML();
    const overlay = document.createElement('div');
    overlay.className = 'mf-preview-overlay';
    overlay.innerHTML = `
      <div class="mf-preview-modal">
        <div class="mf-preview-header">
          <div class="mf-preview-tabs">
            <button class="mf-preview-tab active">Desktop</button>
            <button class="mf-preview-tab">Mobile</button>
          </div>
          <button class="mf-preview-close">✕</button>
        </div>
        <div class="mf-preview-body">
          <iframe id="mf-preview-iframe" sandbox="allow-same-origin"></iframe>
        </div>
      </div>
    `;

    this.shadow.appendChild(overlay);

    const iframe = overlay.querySelector('#mf-preview-iframe') as HTMLIFrameElement;
    iframe.srcdoc = html;

    // Close button
    overlay.querySelector('.mf-preview-close')?.addEventListener('click', () => overlay.remove());
    overlay.addEventListener('click', (e) => {
      if ((e.target as HTMLElement).classList.contains('mf-preview-overlay')) overlay.remove();
    });

    // Mobile preview toggle
    const tabs = overlay.querySelectorAll('.mf-preview-tab');
    tabs[1]?.addEventListener('click', () => {
      iframe.style.maxWidth = '375px';
      iframe.style.margin = '0 auto';
      iframe.style.display = 'block';
      tabs[0].classList.remove('active');
      tabs[1].classList.add('active');
    });
    tabs[0]?.addEventListener('click', () => {
      iframe.style.maxWidth = '';
      iframe.style.margin = '';
      tabs[0].classList.add('active');
      tabs[1].classList.remove('active');
    });
  }

  private showSourceCode(): void {
    const html = this.exportHTML();
    const overlay = document.createElement('div');
    overlay.className = 'mf-preview-overlay';
    overlay.innerHTML = `
      <div class="mf-preview-modal">
        <div class="mf-preview-header">
          <span style="font-size:14px;font-weight:600;">💻 HTML Source Code</span>
          <div style="display:flex;gap:8px;">
            <button class="mf-toolbar-btn" id="mf-copy-source">📋 Copy</button>
            <button class="mf-preview-close">✕</button>
          </div>
        </div>
        <div class="mf-source-view">
          <pre class="mf-source-code">${this.escapeHtml(html)}</pre>
        </div>
      </div>
    `;

    this.shadow.appendChild(overlay);

    overlay.querySelector('.mf-preview-close')?.addEventListener('click', () => overlay.remove());
    overlay.addEventListener('click', (e) => {
      if ((e.target as HTMLElement).classList.contains('mf-preview-overlay')) overlay.remove();
    });

    overlay.querySelector('#mf-copy-source')?.addEventListener('click', () => {
      navigator.clipboard.writeText(html).catch(() => {});
    });
  }

  private escapeHtml(str: string): string {
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
}

// Register the custom element
if (typeof customElements !== 'undefined') {
  customElements.define('mailforge-editor', MailForgeEditor);
}
