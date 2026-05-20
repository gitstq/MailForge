/**
 * MailForge - Unit Tests
 */

import { describe, it, expect, beforeEach } from 'vitest';
import { TemplateEngine, generateId, createDefaultBlock } from '../src/core/engine.js';
import { generateEmailHTML, exportToJSON, exportToMJML } from '../src/export/html-exporter.js';
import { presetTemplates, getPresetTemplate, getPresetTemplatesByCategory, getAllPresetCategories } from '../src/templates/presets.js';
import type { BlockType, EmailTemplate } from '../src/core/types.js';

describe('TemplateEngine', () => {
  let engine: TemplateEngine;

  beforeEach(() => {
    engine = new TemplateEngine();
  });

  describe('generateId', () => {
    it('should generate unique IDs', () => {
      const id1 = generateId('block');
      const id2 = generateId('block');
      expect(id1).not.toBe(id2);
    });

    it('should include the prefix', () => {
      const id = generateId('test');
      expect(id.startsWith('test_')).toBe(true);
    });
  });

  describe('createDefaultBlock', () => {
    const blockTypes: BlockType[] = ['text', 'image', 'button', 'divider', 'spacer', 'columns', 'social', 'hero', 'header', 'footer', 'video', 'html'];

    blockTypes.forEach(type => {
      it(`should create a valid ${type} block`, () => {
        const block = createDefaultBlock(type);
        expect(block).toBeDefined();
        expect(block.id).toBeDefined();
        expect(block.type).toBe(type);
      });
    });
  });

  describe('addBlock', () => {
    it('should add a block to the template', () => {
      engine.addBlock('text');
      expect(engine.getBlocks().length).toBe(1);
      expect(engine.getBlocks()[0].type).toBe('text');
    });

    it('should add a block at a specific index', () => {
      engine.addBlock('text');
      engine.addBlock('divider');
      engine.addBlock('button', 1);
      const blocks = engine.getBlocks();
      expect(blocks[0].type).toBe('text');
      expect(blocks[1].type).toBe('button');
      expect(blocks[2].type).toBe('divider');
    });
  });

  describe('removeBlock', () => {
    it('should remove a block from the template', () => {
      const block = engine.addBlock('text');
      expect(engine.getBlocks().length).toBe(1);
      engine.removeBlock(block.id);
      expect(engine.getBlocks().length).toBe(0);
    });

    it('should return false for non-existent block', () => {
      expect(engine.removeBlock('non-existent')).toBe(false);
    });
  });

  describe('updateBlock', () => {
    it('should update block properties', () => {
      const block = engine.addBlock('text');
      const updated = engine.updateBlock(block.id, { type: 'text', content: 'Updated text' } as any);
      expect(updated).toBeDefined();
      expect((updated as any).content).toBe('Updated text');
    });

    it('should return undefined for non-existent block', () => {
      expect(engine.updateBlock('non-existent', {})).toBeUndefined();
    });
  });

  describe('moveBlock', () => {
    it('should move a block to a new position', () => {
      engine.addBlock('text');
      engine.addBlock('divider');
      engine.addBlock('button');
      engine.moveBlock(engine.getBlocks()[0].id, 0, 2);
      const blocks = engine.getBlocks();
      expect(blocks[0].type).toBe('divider');
      expect(blocks[1].type).toBe('button');
      expect(blocks[2].type).toBe('text');
    });
  });

  describe('duplicateBlock', () => {
    it('should duplicate a block with a new ID', () => {
      const block = engine.addBlock('text');
      const dup = engine.duplicateBlock(block.id);
      expect(dup).toBeDefined();
      expect(dup!.id).not.toBe(block.id);
      expect(engine.getBlocks().length).toBe(2);
    });
  });

  describe('undo/redo', () => {
    it('should undo adding a block', () => {
      engine.addBlock('text');
      expect(engine.getBlocks().length).toBe(1);
      expect(engine.canUndo()).toBe(true);
      engine.undo();
      expect(engine.getBlocks().length).toBe(0);
    });

    it('should redo after undo', () => {
      engine.addBlock('text');
      engine.undo();
      expect(engine.canRedo()).toBe(true);
      engine.redo();
      expect(engine.getBlocks().length).toBe(1);
    });

    it('should not undo past initial state', () => {
      expect(engine.canUndo()).toBe(false);
      expect(engine.undo()).toBe(false);
    });
  });

  describe('validate', () => {
    it('should validate an empty template', () => {
      const result = engine.validate();
      expect(result.valid).toBe(false);
      expect(result.errors.length).toBeGreaterThan(0);
    });

    it('should validate a template with blocks', () => {
      engine.addBlock('text');
      engine.addBlock('button');
      const result = engine.validate();
      expect(result.valid).toBe(true);
    });
  });

  describe('loadTemplate', () => {
    it('should load a template from JSON', () => {
      const template: EmailTemplate = {
        metadata: { name: 'Test', category: 'custom' },
        config: { body: { backgroundColor: '#ffffff' } },
        blocks: [createDefaultBlock('text')],
      };
      engine.loadTemplate(template);
      expect(engine.getBlocks().length).toBe(1);
    });
  });

  describe('toJSON / fromJSON', () => {
    it('should serialize and deserialize', () => {
      engine.addBlock('text');
      engine.addBlock('button');
      const json = engine.toJSON();
      const restored = TemplateEngine.fromJSON(json);
      expect(restored.getBlocks().length).toBe(2);
    });
  });

  describe('event system', () => {
    it('should emit events', () => {
      let received = false;
      engine.on('block:add', () => { received = true; });
      engine.addBlock('text');
      expect(received).toBe(true);
    });

    it('should support unsubscribing', () => {
      let count = 0;
      const unsub = engine.on('block:add', () => { count++; });
      engine.addBlock('text');
      expect(count).toBe(1);
      unsub();
      engine.addBlock('divider');
      expect(count).toBe(1);
    });
  });
});

describe('HTML Exporter', () => {
  it('should generate valid HTML from a template', () => {
    const engine = new TemplateEngine();
    engine.addBlock('text');
    engine.addBlock('button');
    engine.addBlock('divider');
    const html = generateEmailHTML(engine.getTemplate());
    expect(html).toContain('<!DOCTYPE html>');
    expect(html).toContain('<html');
    expect(html).toContain('</html>');
    expect(html).toContain('Edit this text block');
    expect(html).toContain('Click Here');
  });

  it('should generate HTML with hero block', () => {
    const engine = new TemplateEngine();
    engine.addBlock('hero');
    const html = generateEmailHTML(engine.getTemplate());
    expect(html).toContain('Welcome to Our Newsletter');
  });

  it('should export to JSON', () => {
    const engine = new TemplateEngine();
    engine.addBlock('text');
    const json = exportToJSON(engine.getTemplate());
    const parsed = JSON.parse(json);
    expect(parsed.blocks.length).toBe(1);
  });

  it('should export to MJML', () => {
    const engine = new TemplateEngine();
    engine.addBlock('text');
    const mjml = exportToMJML(engine.getTemplate());
    expect(mjml).toContain('<mjml>');
    expect(mjml).toContain('</mjml>');
    expect(mjml).toContain('<mj-text ');
  });
});

describe('Preset Templates', () => {
  it('should have preset templates', () => {
    expect(presetTemplates.length).toBeGreaterThan(0);
  });

  it('should get preset by ID', () => {
    const preset = getPresetTemplate('welcome');
    expect(preset).toBeDefined();
    expect(preset!.id).toBe('welcome');
  });

  it('should return undefined for non-existent preset', () => {
    expect(getPresetTemplate('non-existent')).toBeUndefined();
  });

  it('should filter presets by category', () => {
    const marketing = getPresetTemplatesByCategory('marketing');
    expect(marketing.length).toBeGreaterThan(0);
    marketing.forEach(p => expect(p.category).toBe('marketing'));
  });

  it('should get all preset categories', () => {
    const categories = getAllPresetCategories();
    expect(categories.length).toBeGreaterThan(0);
    expect(categories).toContain('marketing');
  });

  it('should have valid preset templates', () => {
    presetTemplates.forEach(preset => {
      expect(preset.id).toBeDefined();
      expect(preset.name).toBeDefined();
      expect(preset.template).toBeDefined();
      expect(preset.template.blocks.length).toBeGreaterThan(0);

      // Verify the template can be exported
      const html = generateEmailHTML(preset.template);
      expect(html).toContain('<!DOCTYPE html>');
    });
  });
});
