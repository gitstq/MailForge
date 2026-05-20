#!/usr/bin/env node
/**
 * MailForge CLI - Command-line interface for email template operations
 */

import * as fs from 'fs';
import * as path from 'path';
import { TemplateEngine } from './core/engine.js';
import { generateEmailHTML, exportToJSON, exportToMJML } from './export/html-exporter.js';
import { presetTemplates, getPresetTemplate } from './templates/presets.js';
import type { ExportFormat, EmailTemplate } from './core/types.js';

// ============================================================
// CLI Helpers
// ============================================================

function printHelp(): void {
  const help = `
⚡ MailForge CLI - Lightweight Email Template Editor Engine

Usage:
  mailforge <command> [options]

Commands:
  new [name]           Create a new empty template
  preset <id>          Create a template from a preset
  presets              List all available presets
  build <input>        Build template to HTML
  export <input>       Export template (html/json/mjml)
  validate <input>     Validate template structure
  info <input>         Show template information
  serve [input]        Start a local preview server
  help                 Show this help message

Options:
  -o, --output <file>  Output file path (default: stdout)
  -f, --format <fmt>   Output format: html, json, mjml (default: html)
  -p, --port <port>    Server port (default: 3000)
  --minify             Minify output HTML

Examples:
  mailforge new "My Newsletter"
  mailforge preset welcome
  mailforge build template.json -o output.html
  mailforge export template.json -f mjml -o output.mjml
  mailforge validate template.json
  mailforge serve template.json -p 8080

Presets:
${presetTemplates.map(p => `  ${p.id.padEnd(20)} ${p.thumbnail} ${p.name} - ${p.description}`).join('\n')}
`;
  console.log(help);
}

function printError(msg: string): void {
  console.error(`❌ Error: ${msg}`);
  process.exit(1);
}

function printSuccess(msg: string): void {
  console.log(`✅ ${msg}`);
}

function printInfo(msg: string): void {
  console.log(`ℹ️  ${msg}`);
}

function readInput(filePath: string): EmailTemplate {
  const fullPath = path.resolve(filePath);
  if (!fs.existsSync(fullPath)) {
    printError(`File not found: ${fullPath}`);
    return {} as EmailTemplate;
  }
  try {
    const content = fs.readFileSync(fullPath, 'utf-8');
    return JSON.parse(content) as EmailTemplate;
  } catch {
    printError(`Failed to parse template file: ${fullPath}`);
    return {} as EmailTemplate;
  }
}

function writeOutput(filePath: string | undefined, content: string): void {
  if (filePath) {
    const fullPath = path.resolve(filePath);
    const dir = path.dirname(fullPath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(fullPath, content, 'utf-8');
    printSuccess(`Output written to: ${fullPath}`);
  } else {
    console.log(content);
  }
}

// ============================================================
// Commands
// ============================================================

function cmdNew(args: string[]): void {
  const name = args[0] || 'Untitled Template';
  const engine = new TemplateEngine();
  engine.updateMetadata({ name, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() });
  const json = engine.toJSON();
  const fileName = name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '') + '.json';
  writeOutput(fileName, json);
}

function cmdPresets(): void {
  console.log('\n📋 Available Preset Templates:\n');
  console.log('ID'.padEnd(22) + 'Category'.padEnd(16) + 'Name');
  console.log('-'.repeat(60));
  for (const preset of presetTemplates) {
    console.log(
      preset.id.padEnd(22) +
      (preset.category || 'custom').padEnd(16) +
      `${preset.thumbnail} ${preset.name}`
    );
  }
  console.log(`\nTotal: ${presetTemplates.length} presets\n`);
}

function cmdPreset(args: string[]): void {
  const presetId = args[0];
  if (!presetId) {
    printError('Please specify a preset ID. Use "mailforge presets" to see available presets.');
  }

  const preset = getPresetTemplate(presetId);
  if (!preset) {
    printError(`Preset not found: ${presetId}. Use "mailforge presets" to see available presets.`);
    return;
  }

  const engine = new TemplateEngine(preset.template);
  const json = engine.toJSON();
  const fileName = `${presetId}.json`;
  writeOutput(fileName, json);
}

function cmdBuild(args: string[], options: Record<string, string>): void {
  const inputFile = args[0];
  if (!inputFile) printError('Please specify an input template file.');

  const template = readInput(inputFile);
  const html = generateEmailHTML(template, {
    format: 'html',
    minify: options.minify === 'true',
    pretty: options.minify !== 'true',
  });

  writeOutput(options.output, html);
}

function cmdExport(args: string[], options: Record<string, string>): void {
  const inputFile = args[0];
  if (!inputFile) printError('Please specify an input template file.');

  const format = (options.format || 'html') as ExportFormat;
  const template = readInput(inputFile);

  let output: string = '';
  switch (format) {
    case 'html':
      output = generateEmailHTML(template, { format: 'html', pretty: options.minify !== 'true' });
      break;
    case 'json':
      output = exportToJSON(template, { format: 'json', pretty: true });
      break;
    case 'mjml':
      output = exportToMJML(template);
      break;
    default:
      printError(`Unknown format: ${format}. Supported: html, json, mjml`);
      return;
  }

  const ext = format === 'mjml' ? 'mjml' : format;
  const outputFile = options.output || `${inputFile.replace(/\.[^.]+$/, '')}.${ext}`;
  writeOutput(outputFile, output);
}

function cmdValidate(args: string[]): void {
  const inputFile = args[0];
  if (!inputFile) printError('Please specify an input template file.');

  const template = readInput(inputFile);
  const engine = new TemplateEngine(template);
  const result = engine.validate();

  if (result.valid) {
    printSuccess(`Template "${template.metadata.name}" is valid!`);
    printInfo(`Blocks: ${template.blocks.length}`);
  } else {
    console.error(`\n❌ Template validation failed with ${result.errors.length} error(s):\n`);
    result.errors.forEach((err, i) => {
      console.error(`  ${i + 1}. ${err}`);
    });
    process.exit(1);
  }
}

function cmdInfo(args: string[]): void {
  const inputFile = args[0];
  if (!inputFile) printError('Please specify an input template file.');

  const template = readInput(inputFile);
  const engine = new TemplateEngine(template);
  const result = engine.validate();

  console.log('\n📧 Template Information:');
  console.log('─'.repeat(40));
  console.log(`  Name:        ${template.metadata.name}`);
  console.log(`  Category:    ${template.metadata.category || 'custom'}`);
  console.log(`  Version:     ${template.metadata.version || 'N/A'}`);
  console.log(`  Author:      ${template.metadata.author || 'N/A'}`);
  console.log(`  Created:     ${template.metadata.createdAt || 'N/A'}`);
  console.log(`  Updated:     ${template.metadata.updatedAt || 'N/A'}`);
  console.log(`  Blocks:      ${template.blocks.length}`);
  console.log(`  Valid:       ${result.valid ? '✅ Yes' : '❌ No'}`);
  if (template.metadata.tags?.length) {
    console.log(`  Tags:        ${template.metadata.tags.join(', ')}`);
  }
  console.log('');
}

function cmdServe(args: string[], options: Record<string, string>): void {
  const inputFile = args[0];
  const port = parseInt(options.port || '3000');

  let template: EmailTemplate;
  if (inputFile) {
    template = readInput(inputFile);
  } else {
    // Create a demo template
    const preset = getPresetTemplate('welcome');
    template = preset!.template;
  }

  const html = generateEmailHTML(template, { format: 'html', pretty: true });

  // Create a simple HTTP server
  const http = require('http');
  const server = http.createServer((_req: any, res: any) => {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(html);
  });

  server.listen(port, () => {
    printSuccess(`Preview server running at http://localhost:${port}`);
    printInfo('Press Ctrl+C to stop');
  });
}

// ============================================================
// CLI Entry Point
// ============================================================

function main(): void {
  const args = process.argv.slice(2);
  const command = args[0];

  // Parse options
  const options: Record<string, string> = {};
  const positionalArgs: string[] = [];

  for (let i = 1; i < args.length; i++) {
    if (args[i] === '-o' || args[i] === '--output') {
      options.output = args[++i];
    } else if (args[i] === '-f' || args[i] === '--format') {
      options.format = args[++i];
    } else if (args[i] === '-p' || args[i] === '--port') {
      options.port = args[++i];
    } else if (args[i] === '--minify') {
      options.minify = 'true';
    } else if (!args[i].startsWith('-')) {
      positionalArgs.push(args[i]);
    }
  }

  switch (command) {
    case 'new':
      cmdNew(positionalArgs);
      break;
    case 'presets':
      cmdPresets();
      break;
    case 'preset':
      cmdPreset(positionalArgs);
      break;
    case 'build':
      cmdBuild(positionalArgs, options);
      break;
    case 'export':
      cmdExport(positionalArgs, options);
      break;
    case 'validate':
      cmdValidate(positionalArgs);
      break;
    case 'info':
      cmdInfo(positionalArgs);
      break;
    case 'serve':
      cmdServe(positionalArgs, options);
      break;
    case 'help':
    case '--help':
    case '-h':
      printHelp();
      break;
    default:
      if (command) {
        printError(`Unknown command: ${command}. Run "mailforge help" for usage.`);
      } else {
        printHelp();
      }
  }
}

main();
