/**
 * MailForge - HTML Exporter
 * Converts template blocks to email-compatible HTML
 */

import type {
  Block,
  EmailTemplate,
  ExportOptions,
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
  BlockStyle,
} from '../core/types.js';

// ============================================================
// Style Utilities
// ============================================================

function styleToString(style: BlockStyle = {}): string {
  const entries: string[] = [];

  if (style.backgroundColor) entries.push(`background-color:${style.backgroundColor}`);
  if (style.textColor) entries.push(`color:${style.textColor}`);
  if (style.fontSize) entries.push(`font-size:${style.fontSize}px`);
  if (style.fontFamily) entries.push(`font-family:${style.fontFamily}`);
  if (style.fontWeight) entries.push(`font-weight:${style.fontWeight}`);
  if (style.textAlign) entries.push(`text-align:${style.textAlign}`);
  if (style.borderRadius) entries.push(`border-radius:${style.borderRadius}px`);
  if (style.lineHeight) entries.push(`line-height:${style.lineHeight}`);
  if (style.letterSpacing) entries.push(`letter-spacing:${style.letterSpacing}px`);
  if (style.width) entries.push(`width:${style.width}`);
  if (style.maxWidth) entries.push(`max-width:${style.maxWidth}`);

  if (style.padding) {
    const p = style.padding;
    entries.push(`padding:${p.top || 0}px ${p.right || 0}px ${p.bottom || 0}px ${p.left || 0}px`);
  }

  if (style.margin) {
    const m = style.margin;
    entries.push(`margin:${m.top || 0}px ${m.right || 0}px ${m.bottom || 0}px ${m.left || 0}px`);
  }

  if (style.border) {
    entries.push(`border:${style.border.width || 1}px ${style.border.style || 'solid'} ${style.border.color || '#cccccc'}`);
  }

  return entries.join(';');
}

// ============================================================
// Social Icon SVGs
// ============================================================

const SOCIAL_ICONS: Record<string, string> = {
  facebook: `<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>`,
  twitter: `<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>`,
  linkedin: `<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>`,
  instagram: `<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>`,
  youtube: `<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>`,
  github: `<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>`,
};

// ============================================================
// Block Renderers
// ============================================================

function renderTextBlock(block: TextBlock): string {
  const style = styleToString({
    fontSize: 16,
    textColor: '#333333',
    lineHeight: 1.6,
    ...block.style,
  });

  let content = block.content || '';
  if (block.inlineStyle) {
    const s = block.inlineStyle;
    if (s.bold) content = `<strong>${content}</strong>`;
    if (s.italic) content = `<em>${content}</em>`;
    if (s.underline) content = `<u>${content}</u>`;
    if (s.strikethrough) content = `<s>${content}</s>`;
    if (s.link) content = `<a href="${s.link}" target="_blank" style="color:${s.color || '#6366f1'};text-decoration:none;">${content}</a>`;
  }

  return `<tr><td style="${style}">${content}</td></tr>`;
}

function renderImageBlock(block: ImageBlock): string {
  const containerStyle = styleToString({
    textAlign: block.alignment || 'center',
    padding: { top: 10, right: 20, bottom: 10, left: 20 },
    ...block.style,
  });

  const imgStyle = [
    'max-width:100%',
    'height:auto',
    'display:block',
    'border:0',
    block.width ? `width:${block.width}` : '',
  ].filter(Boolean).join(';');

  const imgTag = `<img src="${block.src}" alt="${block.alt || ''}" style="${imgStyle}" />`;
  const content = block.link ? `<a href="${block.link}" target="_blank">${imgTag}</a>` : imgTag;

  return `<tr><td style="${containerStyle}">${content}</td></tr>`;
}

function renderButtonBlock(block: ButtonBlock): string {
  const sizeStyles: Record<string, string> = {
    small: 'padding:8px 16px;font-size:13px;',
    medium: 'padding:12px 32px;font-size:15px;',
    large: 'padding:16px 48px;font-size:17px;',
  };

  const variantStyles: Record<string, Record<string, string>> = {
    filled: { bg: '#6366f1', color: '#ffffff', border: 'none' },
    outlined: { bg: 'transparent', color: '#6366f1', border: '2px solid #6366f1' },
    rounded: { bg: '#6366f1', color: '#ffffff', border: 'none', radius: '50px' },
  };

  const v = variantStyles[block.variant || 'filled'];
  const size = sizeStyles[block.size || 'medium'];
  const width = block.fullWidth ? 'width:100%;display:block;' : 'display:inline-block;';

  const btnStyle = [
    `background-color:${v.bg}`,
    `color:${v.color}`,
    `border:${v.border}`,
    block.variant === 'rounded' ? `border-radius:${v.radius}` : 'border-radius:4px',
    `text-decoration:none`,
    `font-weight:600`,
    `text-align:center`,
    `cursor:pointer`,
    `mso-padding-alt:0`,
    size,
    width,
  ].join(';');

  const containerStyle = styleToString({
    textAlign: 'center',
    padding: { top: 15, right: 20, bottom: 15, left: 20 },
    ...block.style,
  });

  return `<tr><td style="${containerStyle}">
    <!--[if mso]><v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" xmlns:w="urn:schemas-microsoft-com:office:word" href="${block.url}" style="height:auto;v-text-anchor:middle;width:auto;" arcsize="10%" strokecolor="${v.color}" fillcolor="${v.bg}"><w:anchorlock/><center style="color:#ffffff;font-family:sans-serif;font-size:15px;font-weight:bold;">${block.text}</center></v:roundrect><![endif]-->
    <!--[if !mso]><!--><a href="${block.url}" target="_blank" style="${btnStyle}">${block.text}</a><!--<![endif]-->
  </td></tr>`;
}

function renderDividerBlock(block: DividerBlock): string {
  const style = styleToString({
    padding: { top: 10, right: 20, bottom: 10, left: 20 },
    ...block.style,
  });

  return `<tr><td style="${style}">
    <hr style="border:none;border-top:${block.thickness || 1}px ${block.lineStyle || 'solid'} ${block.color || '#e5e7eb'};margin:0;" />
  </td></tr>`;
}

function renderSpacerBlock(block: SpacerBlock): string {
  return `<tr><td style="height:${block.height}px;font-size:0;line-height:0;">&nbsp;</td></tr>`;
}

function renderColumnBlock(block: ColumnBlock): string {
  const containerStyle = styleToString({
    padding: { top: 10, right: 20, bottom: 10, left: 20 },
    ...block.style,
  });

  const columnsHtml = block.columns.map((col: { width: number; blocks: Block[] }) => {
    const colBlocksHtml = col.blocks.map((b: Block) => renderBlock(b)).join('\n');
    return `<td style="vertical-align:top;width:${col.width}%;padding:0 ${(block.gap || 20) / 2}px;">
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%">
        ${colBlocksHtml}
      </table>
    </td>`;
  }).join('\n');

  return `<tr><td style="${containerStyle}">
    <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%">
      <tr>${columnsHtml}</tr>
    </table>
  </td></tr>`;
}

function renderSocialBlock(block: SocialBlock): string {
  const containerStyle = styleToString({
    textAlign: block.alignment || 'center',
    padding: { top: 15, right: 20, bottom: 15, left: 20 },
    ...block.style,
  });

  const iconSizeMap: Record<string, number> = { small: 20, medium: 24, large: 32 };
  const iconSize = iconSizeMap[block.iconSize || 'medium'];
  const iconColor = block.iconColor || '#6b7280';

  const linksHtml = block.networks.map((net: SocialBlock['networks'][number]) => {
    const icon = SOCIAL_ICONS[net.name] || SOCIAL_ICONS.github;
    const sizedIcon = icon.replace(/width="24" height="24"/g, `width="${iconSize}" height="${iconSize}"`);
    return `<a href="${net.url}" target="_blank" style="display:inline-block;margin:0 8px;text-decoration:none;color:${iconColor};">${sizedIcon}</a>`;
  }).join('\n');

  return `<tr><td style="${containerStyle}">${linksHtml}</td></tr>`;
}

function renderHeroBlock(block: HeroBlock): string {
  const bgStyle = block.backgroundImage
    ? `background-image:url(${block.backgroundImage});background-size:cover;background-position:center;`
    : '';

  const style = styleToString({
    backgroundColor: block.backgroundColor || '#6366f1',
    textAlign: 'center',
    padding: { top: 40, right: 40, bottom: 40, left: 40 },
    ...block.style,
  });

  const minHeightStyle = block.minHeight ? `min-height:${block.minHeight};` : '';

  let html = `<tr><td style="${bgStyle}${minHeightStyle}${style}">`;
  html += `<h1 style="margin:0 0 12px;font-size:28px;font-weight:700;color:#ffffff;line-height:1.3;">${block.title}</h1>`;

  if (block.subtitle) {
    html += `<p style="margin:0 0 24px;font-size:16px;color:rgba(255,255,255,0.85);line-height:1.6;">${block.subtitle}</p>`;
  }

  if (block.buttonText && block.buttonUrl) {
    html += `<a href="${block.buttonUrl}" target="_blank" style="display:inline-block;padding:12px 32px;background-color:#ffffff;color:#6366f1;border-radius:4px;text-decoration:none;font-weight:600;font-size:15px;">${block.buttonText}</a>`;
  }

  html += `</td></tr>`;
  return html;
}

function renderHeaderBlock(block: HeaderBlock): string {
  const style = styleToString({
    backgroundColor: '#ffffff',
    padding: { top: 20, right: 20, bottom: 20, left: 20 },
    textAlign: 'center',
    ...block.style,
  });

  let html = `<tr><td style="${style}">`;

  if (block.logo) {
    html += `<img src="${block.logo}" alt="Logo" style="max-width:${block.logoWidth || '150px'};height:auto;margin-bottom:12px;" />`;
  }

  if (block.title) {
    html += `<h2 style="margin:0 0 4px;font-size:22px;font-weight:700;color:#1f2937;">${block.title}</h2>`;
  }

  if (block.subtitle) {
    html += `<p style="margin:0 0 8px;font-size:14px;color:#6b7280;">${block.subtitle}</p>`;
  }

  if (block.navigation && block.navigation.length > 0) {
    const navHtml = block.navigation.map(n =>
      `<a href="${n.url}" target="_blank" style="color:#6366f1;text-decoration:none;font-size:13px;font-weight:500;margin:0 8px;">${n.label}</a>`
    ).join('');
    html += `<div style="margin-top:12px;">${navHtml}</div>`;
  }

  html += `</td></tr>`;
  return html;
}

function renderFooterBlock(block: FooterBlock): string {
  const style = styleToString({
    backgroundColor: '#f9fafb',
    padding: { top: 20, right: 20, bottom: 20, left: 20 },
    textAlign: 'center',
    fontSize: 13,
    textColor: '#6b7280',
    ...block.style,
  });

  let html = `<tr><td style="${style}">`;

  if (block.showDivider !== false) {
    html += `<hr style="border:none;border-top:1px solid #e5e7eb;margin:0 0 16px;" />`;
  }

  if (block.text) {
    html += `<p style="margin:0 0 8px;font-size:13px;color:#6b7280;">${block.text}</p>`;
  }

  if (block.address) {
    html += `<p style="margin:0 0 8px;font-size:12px;color:#9ca3af;">${block.address}</p>`;
  }

  if (block.unsubscribeUrl) {
    html += `<p style="margin:0 0 8px;font-size:12px;"><a href="${block.unsubscribeUrl}" target="_blank" style="color:#9ca3af;text-decoration:underline;">Unsubscribe</a></p>`;
  }

  html += `</td></tr>`;
  return html;
}

function renderVideoBlock(block: VideoBlock): string {
  const containerStyle = styleToString({
    textAlign: 'center',
    padding: { top: 10, right: 20, bottom: 10, left: 20 },
    ...block.style,
  });

  const thumbnail = block.thumbnail || 'https://placehold.co/600x340/1e293b/ffffff?text=%E2%96%B6+Play+Video';

  return `<tr><td style="${containerStyle}">
    <a href="${block.url}" target="_blank" style="text-decoration:none;display:block;position:relative;">
      <img src="${thumbnail}" alt="${block.title || 'Video'}" style="max-width:100%;height:auto;border-radius:8px;border:0;" />
      <div style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:60px;height:60px;background-color:rgba(0,0,0,0.6);border-radius:50%;display:flex;align-items:center;justify-content:center;">
        <span style="color:#ffffff;font-size:24px;margin-left:4px;">▶</span>
      </div>
    </a>
    ${block.title ? `<p style="margin:8px 0 0;font-size:14px;color:#6b7280;">${block.title}</p>` : ''}
  </td></tr>`;
}

function renderHTMLBlock(block: HTMLBlock): string {
  return `<tr><td>${block.content}</td></tr>`;
}

// ============================================================
// Block Router
// ============================================================

function renderBlock(block: Block): string {
  switch (block.type) {
    case 'text': return renderTextBlock(block as TextBlock);
    case 'image': return renderImageBlock(block as ImageBlock);
    case 'button': return renderButtonBlock(block as ButtonBlock);
    case 'divider': return renderDividerBlock(block as DividerBlock);
    case 'spacer': return renderSpacerBlock(block as SpacerBlock);
    case 'columns': return renderColumnBlock(block as ColumnBlock);
    case 'social': return renderSocialBlock(block as SocialBlock);
    case 'hero': return renderHeroBlock(block as HeroBlock);
    case 'header': return renderHeaderBlock(block as HeaderBlock);
    case 'footer': return renderFooterBlock(block as FooterBlock);
    case 'video': return renderVideoBlock(block as VideoBlock);
    case 'html': return renderHTMLBlock(block as HTMLBlock);
    default: return `<tr><td><p>Unknown block type: ${(block as Block).type}</p></td></tr>`;
  }
}

// ============================================================
// Full Email HTML Generator
// ============================================================

export function generateEmailHTML(template: EmailTemplate, options: ExportOptions = { format: 'html' }): string {
  const { body, head } = template.config;
  const fontFamily = body.fontFamily || "'Segoe UI', 'Helvetica Neue', Arial, sans-serif";
  const maxWidth = body.maxWidth || '600px';
  const bgColor = body.backgroundColor || '#f4f4f5';
  const contentBg = body.contentBackgroundColor || '#ffffff';
  const contentPadding = body.contentPadding || { top: 0, right: 0, bottom: 0, left: 0 };

  const blocksHtml = template.blocks.map((b: Block) => renderBlock(b)).join('\n');

  const html = `<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <title>${template.metadata.name || 'Email'}</title>
  ${head?.preheader ? `<style>.preheader{display:none!important;visibility:hidden;mso-hide:all;font-size:1px;line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;}</style>` : ''}
  <!--[if mso]>
  <noscript>
    <xml>
      <o:OfficeDocumentSettings>
        <o:PixelsPerInch>96</o:PixelsPerInch>
      </o:OfficeDocumentSettings>
    </xml>
  </noscript>
  <![endif]-->
  <style>
    body, table, td, a { -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; }
    table, td { mso-table-lspace: 0pt; mso-table-rspace: 0pt; }
    img { -ms-interpolation-mode: bicubic; border: 0; height: auto; line-height: 100%; outline: none; text-decoration: none; }
    body { margin: 0; padding: 0; width: 100% !important; height: 100% !important; background-color: ${bgColor}; }
    @media only screen and (max-width: 620px) {
      .email-container { width: 100% !important; max-width: 100% !important; }
      .fluid { max-width: 100% !important; height: auto !important; }
      .stack-column { display: block !important; width: 100% !important; max-width: 100% !important; }
      .stack-column-center { text-align: center !important; }
    }
  </style>
</head>
<body style="margin:0;padding:0;background-color:${bgColor};font-family:${fontFamily};">
  ${head?.preheader ? `<div class="preheader">${head.preheader}</div>` : ''}
  <center style="width:100%;background-color:${bgColor};">
    <!--[if mso | IE]>
    <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color:${bgColor};">
    <tr>
    <td>
    <![endif]-->
    <table role="presentation" class="email-container" cellpadding="0" cellspacing="0" border="0" style="margin:auto;max-width:${maxWidth};width:100%;background-color:${contentBg};padding:${contentPadding.top || 0}px ${contentPadding.right || 0}px ${contentPadding.bottom || 0}px ${contentPadding.left || 0}px;">
      ${blocksHtml}
    </table>
    <!--[if mso | IE]>
    </td>
    </tr>
    </table>
    <![endif]-->
  </center>
</body>
</html>`;

  return options.minify ? html.replace(/\s+/g, ' ').replace(/>\s+</g, '><').trim() : html;
}

// ============================================================
// JSON Export
// ============================================================

export function exportToJSON(template: EmailTemplate, options: ExportOptions = { format: 'json' }): string {
  const data = options.includeMetadata !== false
    ? template
    : { config: template.config, blocks: template.blocks };

  return options.pretty !== false
    ? JSON.stringify(data, null, 2)
    : JSON.stringify(data);
}

// ============================================================
// MJML Export (Simplified - converts to MJML-like structure)
// ============================================================

export function exportToMJML(template: EmailTemplate): string {
  const { body } = template.config;
  const fontFamily = body.fontFamily || "'Segoe UI', 'Helvetica Neue', Arial, sans-serif";

  function blockToMJML(block: Block): string {
    switch (block.type) {
      case 'text':
        return `  <mj-text${block.style?.textAlign ? ` align="${block.style.textAlign}"` : ''}${block.style?.fontSize ? ` font-size="${block.style.fontSize}px"` : ''}${block.style?.textColor ? ` color="${block.style.textColor}"` : ''}>${(block as TextBlock).content}</mj-text>`;
      case 'image':
        return `  <mj-image src="${(block as ImageBlock).src}" alt="${(block as ImageBlock).alt}"${(block as ImageBlock).width ? ` width="${(block as ImageBlock).width}"` : ' width="100%"'} />`;
      case 'button':
        return `  <mj-button href="${(block as ButtonBlock).url}" background-color="#6366f1" color="#ffffff">${(block as ButtonBlock).text}</mj-button>`;
      case 'divider':
        return `  <mj-divider border-color="${(block as DividerBlock).color || '#e5e7eb'}" border-width="${(block as DividerBlock).thickness || 1}px" />`;
      case 'spacer':
        return `  <mjspacer height="${(block as SpacerBlock).height}px" />`;
      case 'hero':
        return `  <mj-hero background-color="${(block as HeroBlock).backgroundColor || '#6366f1'}" mode="fluid">
    <mj-text color="#ffffff" font-size="28px" font-weight="bold">${(block as HeroBlock).title}</mj-text>
    ${(block as HeroBlock).subtitle ? `<mj-text color="rgba(255,255,255,0.85)">${(block as HeroBlock).subtitle}</mj-text>` : ''}
  </mj-hero>`;
      case 'social':
        return `  <mj-social>
    ${(block as SocialBlock).networks.map((n: SocialBlock['networks'][number]) => `    <mj-social-element name="${n.name}" href="${n.url}" />`).join('\n')}
  </mj-social>`;
      default:
        return `  <mj-html>${JSON.stringify(block)}</mj-html>`;
    }
  }

  const blocksMJML = template.blocks.map((b: Block) => blockToMJML(b)).join('\n');

  return `<mjml>
  <mj-head>
    <mj-font name="${fontFamily}" />
    <mj-attributes>
      <mj-all font-family="${fontFamily}" />
    </mj-attributes>
  </mj-head>
  <mj-body background-color="${body.backgroundColor || '#f4f4f5'}">
    <mj-container background-color="${body.contentBackgroundColor || '#ffffff'}" width="${body.maxWidth || '600px'}">
${blocksMJML}
    </mj-container>
  </mj-body>
</mjml>`;
}
