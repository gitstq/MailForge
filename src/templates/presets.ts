/**
 * MailForge - Preset Templates
 * 20+ built-in email templates for common scenarios
 */

import type { PresetTemplate } from '../core/types.js';
import { generateId } from '../core/engine.js';

// ============================================================
// Marketing Templates
// ============================================================

const welcomeEmail: PresetTemplate = {
  id: 'welcome',
  name: 'Welcome Email',
  description: 'A warm welcome email for new users',
  category: 'marketing',
  thumbnail: '📧',
  template: {
    id: generateId('preset'),
    metadata: { name: 'Welcome Email', category: 'marketing', version: '1.0.0' },
    config: {
      body: { backgroundColor: '#f4f4f5', maxWidth: '600px', contentBackgroundColor: '#ffffff' },
      head: { preheader: 'Welcome aboard! We\'re excited to have you.' },
    },
    blocks: [
      {
        id: generateId('hero'), type: 'hero',
        title: 'Welcome to {{company_name}}! 🎉',
        subtitle: 'Your journey starts here. Let\'s get you set up.',
        backgroundColor: '#6366f1',
        buttonText: 'Get Started',
        buttonUrl: '{{onboarding_url}}',
        style: { padding: { top: 50, right: 40, bottom: 50, left: 40 }, textAlign: 'center' },
      },
      {
        id: generateId('text'), type: 'text',
        content: '<p>Hi {{first_name}},</p><p>Thank you for joining us! We\'re thrilled to have you as part of our community. Here\'s what you can do next:</p>',
        style: { fontSize: 16, textColor: '#374151', padding: { top: 20, right: 30, bottom: 10, left: 30 }, lineHeight: 1.7 },
      },
      {
        id: generateId('text'), type: 'text',
        content: '<p>✅ <strong>Complete your profile</strong> — Add your details to personalize your experience</p><p>✅ <strong>Explore features</strong> — Discover everything our platform offers</p><p>✅ <strong>Join the community</strong> — Connect with other users</p>',
        style: { fontSize: 15, textColor: '#4b5563', padding: { top: 10, right: 30, bottom: 10, left: 30 }, lineHeight: 1.8 },
      },
      { id: generateId('spacer'), type: 'spacer', height: 10 },
      {
        id: generateId('button'), type: 'button',
        text: 'Complete Your Profile',
        url: '{{profile_url}}',
        variant: 'filled', size: 'large', fullWidth: true,
        style: { padding: { top: 10, right: 30, bottom: 10, left: 30 }, textAlign: 'center' },
      },
      { id: generateId('spacer'), type: 'spacer', height: 20 },
      { id: generateId('divider'), type: 'divider', thickness: 1, color: '#e5e7eb', lineStyle: 'solid' },
      {
        id: generateId('footer'), type: 'footer',
        text: '© 2026 {{company_name}}. All rights reserved.',
        unsubscribeUrl: '{{unsubscribe_url}}',
        showDivider: false,
      },
    ],
  },
};

const promotionalSale: PresetTemplate = {
  id: 'promotional-sale',
  name: 'Flash Sale',
  description: 'Limited-time promotional offer email',
  category: 'marketing',
  thumbnail: '🔥',
  template: {
    id: generateId('preset'),
    metadata: { name: 'Flash Sale', category: 'marketing', version: '1.0.0' },
    config: {
      body: { backgroundColor: '#1f2937', maxWidth: '600px', contentBackgroundColor: '#111827' },
      head: { preheader: '⚡ 50% OFF — Limited time only!' },
    },
    blocks: [
      {
        id: generateId('hero'), type: 'hero',
        title: '⚡ FLASH SALE',
        subtitle: 'Up to 50% OFF everything. Ends in 24 hours.',
        backgroundColor: '#dc2626',
        buttonText: 'Shop Now',
        buttonUrl: '{{sale_url}}',
        style: { padding: { top: 50, right: 40, bottom: 50, left: 40 }, textAlign: 'center' },
      },
      {
        id: generateId('image'), type: 'image',
        src: 'https://placehold.co/600x300/374151/ffffff?text=SALE+PRODUCTS',
        alt: 'Featured products',
        width: '100%',
        alignment: 'center',
      },
      {
        id: generateId('text'), type: 'text',
        content: '<p style="text-align:center;color:#d1d5db;font-size:18px;">Use code <strong style="color:#fbbf24;">FLASH50</strong> at checkout</p>',
        style: { padding: { top: 20, right: 30, bottom: 20, left: 30 }, textAlign: 'center' },
      },
      {
        id: generateId('button'), type: 'button',
        text: 'Claim Your Discount →',
        url: '{{sale_url}}',
        variant: 'filled', size: 'large', fullWidth: true,
        style: { padding: { top: 10, right: 30, bottom: 10, left: 30 }, textAlign: 'center' },
      },
      {
        id: generateId('footer'), type: 'footer',
        text: '© 2026 {{company_name}}. Sale ends {{sale_end_date}}.',
        showDivider: false,
        style: { backgroundColor: '#1f2937', textColor: '#9ca3af' },
      },
    ],
  },
};

const newsletter: PresetTemplate = {
  id: 'newsletter',
  name: 'Weekly Newsletter',
  description: 'Clean newsletter layout with multiple sections',
  category: 'newsletter',
  thumbnail: '📰',
  template: {
    id: generateId('preset'),
    metadata: { name: 'Weekly Newsletter', category: 'newsletter', version: '1.0.0' },
    config: {
      body: { backgroundColor: '#f9fafb', maxWidth: '600px', contentBackgroundColor: '#ffffff' },
      head: { preheader: 'This week: Top stories, tips, and updates' },
    },
    blocks: [
      {
        id: generateId('header'), type: 'header',
        title: 'The Weekly Brief',
        subtitle: 'Your curated digest of what matters',
        style: { backgroundColor: '#ffffff', padding: { top: 25, right: 25, bottom: 25, left: 25 }, textAlign: 'center' },
      },
      { id: generateId('divider'), type: 'divider', thickness: 2, color: '#e5e7eb', lineStyle: 'solid' },
      {
        id: generateId('text'), type: 'text',
        content: '<h2 style="margin:0 0 8px;">📰 Top Story</h2><p style="color:#6b7280;">{{top_story_summary}}</p>',
        style: { fontSize: 16, textColor: '#374151', padding: { top: 20, right: 25, bottom: 5, left: 25 }, lineHeight: 1.6 },
      },
      {
        id: generateId('button'), type: 'button',
        text: 'Read More',
        url: '{{top_story_url}}',
        variant: 'outlined', size: 'small',
        style: { padding: { top: 5, right: 25, bottom: 15, left: 25 }, textAlign: 'left' },
      },
      { id: generateId('divider'), type: 'divider', thickness: 1, color: '#f3f4f6', lineStyle: 'solid' },
      {
        id: generateId('text'), type: 'text',
        content: '<h2 style="margin:0 0 8px;">💡 Quick Tips</h2><p>{{tips_content}}</p>',
        style: { fontSize: 16, textColor: '#374151', padding: { top: 15, right: 25, bottom: 5, left: 25 }, lineHeight: 1.6 },
      },
      { id: generateId('divider'), type: 'divider', thickness: 1, color: '#f3f4f6', lineStyle: 'solid' },
      {
        id: generateId('text'), type: 'text',
        content: '<h2 style="margin:0 0 8px;">🚀 Product Updates</h2><p>{{updates_content}}</p>',
        style: { fontSize: 16, textColor: '#374151', padding: { top: 15, right: 25, bottom: 15, left: 25 }, lineHeight: 1.6 },
      },
      { id: generateId('divider'), type: 'divider', thickness: 1, color: '#e5e7eb', lineStyle: 'solid' },
      {
        id: generateId('social'), type: 'social',
        networks: [
          { name: 'twitter', url: '{{twitter_url}}' },
          { name: 'linkedin', url: '{{linkedin_url}}' },
          { name: 'github', url: '{{github_url}}' },
        ],
        alignment: 'center',
      },
      {
        id: generateId('footer'), type: 'footer',
        text: 'You\'re receiving this because you subscribed to {{company_name}}.',
        unsubscribeUrl: '{{unsubscribe_url}}',
      },
    ],
  },
};

// ============================================================
// Notification Templates
// ============================================================

const orderConfirmation: PresetTemplate = {
  id: 'order-confirmation',
  name: 'Order Confirmation',
  description: 'Order confirmation with order details',
  category: 'transactional',
  thumbnail: '🛒',
  template: {
    id: generateId('preset'),
    metadata: { name: 'Order Confirmation', category: 'transactional', version: '1.0.0' },
    config: {
      body: { backgroundColor: '#f9fafb', maxWidth: '600px', contentBackgroundColor: '#ffffff' },
      head: { preheader: 'Your order #{{order_id}} has been confirmed' },
    },
    blocks: [
      {
        id: generateId('hero'), type: 'hero',
        title: 'Order Confirmed! ✅',
        subtitle: 'Order #{{order_id}} — Thank you for your purchase',
        backgroundColor: '#059669',
        style: { padding: { top: 40, right: 30, bottom: 40, left: 30 }, textAlign: 'center' },
      },
      {
        id: generateId('text'), type: 'text',
        content: '<p>Hi {{customer_name}},</p><p>Your order has been confirmed and is being processed. Here\'s a summary:</p>',
        style: { fontSize: 16, textColor: '#374151', padding: { top: 20, right: 25, bottom: 10, left: 25 }, lineHeight: 1.7 },
      },
      {
        id: generateId('html'), type: 'html',
        content: `<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="margin:10px 25px;border:1px solid #e5e7eb;border-radius:8px;overflow:hidden;">
          <tr style="background-color:#f9fafb;"><td style="padding:12px 16px;font-size:13px;color:#6b7280;">Item</td><td style="padding:12px 16px;font-size:13px;color:#6b7280;text-align:right;">Qty</td><td style="padding:12px 16px;font-size:13px;color:#6b7280;text-align:right;">Price</td></tr>
          <tr><td style="padding:12px 16px;font-size:14px;border-top:1px solid #e5e7eb;">{{item_name}}</td><td style="padding:12px 16px;font-size:14px;border-top:1px solid #e5e7eb;text-align:right;">{{quantity}}</td><td style="padding:12px 16px;font-size:14px;border-top:1px solid #e5e7eb;text-align:right;">{{price}}</td></tr>
          <tr style="background-color:#f0fdf4;"><td style="padding:12px 16px;font-size:14px;font-weight:bold;border-top:2px solid #e5e7eb;" colspan="2">Total</td><td style="padding:12px 16px;font-size:14px;font-weight:bold;border-top:2px solid #e5e7eb;text-align:right;color:#059669;">{{total}}</td></tr>
        </table>`,
      },
      {
        id: generateId('text'), type: 'text',
        content: '<p>📦 Estimated delivery: <strong>{{delivery_date}}</strong></p>',
        style: { fontSize: 15, textColor: '#4b5563', padding: { top: 15, right: 25, bottom: 10, left: 25 } },
      },
      {
        id: generateId('button'), type: 'button',
        text: 'Track Your Order',
        url: '{{tracking_url}}',
        variant: 'filled', size: 'medium', fullWidth: true,
        style: { padding: { top: 10, right: 25, bottom: 20, left: 25 }, textAlign: 'center' },
      },
      {
        id: generateId('footer'), type: 'footer',
        text: '© 2026 {{company_name}}. Need help? Contact {{support_email}}',
      },
    ],
  },
};

// ============================================================
// Auth Templates
// ============================================================

const otpVerification: PresetTemplate = {
  id: 'otp-verification',
  name: 'OTP Verification',
  description: 'One-time password verification email',
  category: 'auth',
  thumbnail: '🔐',
  template: {
    id: generateId('preset'),
    metadata: { name: 'OTP Verification', category: 'auth', version: '1.0.0' },
    config: {
      body: { backgroundColor: '#f4f4f5', maxWidth: '600px', contentBackgroundColor: '#ffffff' },
      head: { preheader: 'Your verification code is {{otp_code}}' },
    },
    blocks: [
      {
        id: generateId('hero'), type: 'hero',
        title: '🔐 Verification Required',
        subtitle: 'Enter the code below to verify your identity',
        backgroundColor: '#4f46e5',
        style: { padding: { top: 40, right: 30, bottom: 40, left: 30 }, textAlign: 'center' },
      },
      {
        id: generateId('text'), type: 'text',
        content: '<p style="text-align:center;">Hi {{first_name}},</p><p style="text-align:center;">Your verification code is:</p>',
        style: { fontSize: 16, textColor: '#374151', padding: { top: 25, right: 25, bottom: 10, left: 25 }, textAlign: 'center', lineHeight: 1.7 },
      },
      {
        id: generateId('html'), type: 'html',
        content: '<div style="text-align:center;padding:20px 25px;"><div style="display:inline-block;background-color:#f0f0ff;border:2px dashed #6366f1;border-radius:12px;padding:20px 40px;font-size:36px;font-weight:bold;color:#4f46e5;letter-spacing:8px;font-family:monospace;">{{otp_code}}</div></div>',
      },
      {
        id: generateId('text'), type: 'text',
        content: '<p style="text-align:center;color:#6b7280;font-size:14px;">This code expires in <strong>10 minutes</strong>. Do not share this code with anyone.</p>',
        style: { fontSize: 14, textColor: '#6b7280', padding: { top: 5, right: 25, bottom: 20, left: 25 }, textAlign: 'center' },
      },
      {
        id: generateId('footer'), type: 'footer',
        text: 'If you didn\'t request this code, please ignore this email.',
      },
    ],
  },
};

const passwordReset: PresetTemplate = {
  id: 'password-reset',
  name: 'Password Reset',
  description: 'Password reset email with reset link',
  category: 'auth',
  thumbnail: '🔑',
  template: {
    id: generateId('preset'),
    metadata: { name: 'Password Reset', category: 'auth', version: '1.0.0' },
    config: {
      body: { backgroundColor: '#f4f4f5', maxWidth: '600px', contentBackgroundColor: '#ffffff' },
      head: { preheader: 'Reset your password' },
    },
    blocks: [
      {
        id: generateId('hero'), type: 'hero',
        title: '🔑 Reset Your Password',
        subtitle: 'We received a request to reset your password',
        backgroundColor: '#dc2626',
        buttonText: 'Reset Password',
        buttonUrl: '{{reset_url}}',
        style: { padding: { top: 40, right: 30, bottom: 40, left: 30 }, textAlign: 'center' },
      },
      {
        id: generateId('text'), type: 'text',
        content: '<p>Hi {{first_name}},</p><p>We received a request to reset your password. Click the button below to create a new password. This link will expire in <strong>1 hour</strong>.</p>',
        style: { fontSize: 16, textColor: '#374151', padding: { top: 20, right: 25, bottom: 10, left: 25 }, lineHeight: 1.7 },
      },
      {
        id: generateId('button'), type: 'button',
        text: 'Reset Password',
        url: '{{reset_url}}',
        variant: 'filled', size: 'large', fullWidth: true,
        style: { padding: { top: 10, right: 25, bottom: 10, left: 25 }, textAlign: 'center' },
      },
      {
        id: generateId('text'), type: 'text',
        content: '<p style="color:#6b7280;font-size:13px;">If the button doesn\'t work, copy and paste this URL into your browser:<br>{{reset_url}}</p>',
        style: { fontSize: 13, textColor: '#6b7280', padding: { top: 10, right: 25, bottom: 20, left: 25 } },
      },
      {
        id: generateId('footer'), type: 'footer',
        text: 'If you didn\'t request a password reset, please ignore this email. Your account is safe.',
      },
    ],
  },
};

// ============================================================
// Additional Templates
// ============================================================

const eventInvitation: PresetTemplate = {
  id: 'event-invitation',
  name: 'Event Invitation',
  description: 'Professional event invitation email',
  category: 'marketing',
  thumbnail: '🎉',
  template: {
    id: generateId('preset'),
    metadata: { name: 'Event Invitation', category: 'marketing', version: '1.0.0' },
    config: {
      body: { backgroundColor: '#f4f4f5', maxWidth: '600px', contentBackgroundColor: '#ffffff' },
      head: { preheader: 'You\'re invited! Join us for an exclusive event.' },
    },
    blocks: [
      {
        id: generateId('hero'), type: 'hero',
        title: '🎉 You\'re Invited!',
        subtitle: '{{event_name}}',
        backgroundColor: '#7c3aed',
        buttonText: 'RSVP Now',
        buttonUrl: '{{rsvp_url}}',
        style: { padding: { top: 45, right: 30, bottom: 45, left: 30 }, textAlign: 'center' },
      },
      {
        id: generateId('html'), type: 'html',
        content: `<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="margin:15px 25px;">
          <tr><td style="padding:8px 0;font-size:14px;color:#6b7280;">📅 Date</td><td style="padding:8px 0;font-size:14px;font-weight:600;text-align:right;">{{event_date}}</td></tr>
          <tr><td style="padding:8px 0;font-size:14px;color:#6b7280;">🕐 Time</td><td style="padding:8px 0;font-size:14px;font-weight:600;text-align:right;">{{event_time}}</td></tr>
          <tr><td style="padding:8px 0;font-size:14px;color:#6b7280;">📍 Location</td><td style="padding:8px 0;font-size:14px;font-weight:600;text-align:right;">{{event_location}}</td></tr>
        </table>`,
      },
      {
        id: generateId('text'), type: 'text',
        content: '<p>{{event_description}}</p>',
        style: { fontSize: 15, textColor: '#4b5563', padding: { top: 10, right: 25, bottom: 15, left: 25 }, lineHeight: 1.7 },
      },
      {
        id: generateId('button'), type: 'button',
        text: 'RSVP Now',
        url: '{{rsvp_url}}',
        variant: 'filled', size: 'large', fullWidth: true,
        style: { padding: { top: 10, right: 25, bottom: 20, left: 25 }, textAlign: 'center' },
      },
      {
        id: generateId('footer'), type: 'footer',
        text: '© 2026 {{company_name}}. We look forward to seeing you!',
      },
    ],
  },
};

const accountDeletion: PresetTemplate = {
  id: 'account-deletion',
  name: 'Account Deletion',
  description: 'Account deletion confirmation email',
  category: 'notification',
  thumbnail: '⚠️',
  template: {
    id: generateId('preset'),
    metadata: { name: 'Account Deletion', category: 'notification', version: '1.0.0' },
    config: {
      body: { backgroundColor: '#f4f4f5', maxWidth: '600px', contentBackgroundColor: '#ffffff' },
      head: { preheader: 'Your account deletion request has been processed' },
    },
    blocks: [
      {
        id: generateId('hero'), type: 'hero',
        title: '⚠️ Account Deletion Confirmed',
        subtitle: 'Your account has been permanently deleted',
        backgroundColor: '#6b7280',
        style: { padding: { top: 40, right: 30, bottom: 40, left: 30 }, textAlign: 'center' },
      },
      {
        id: generateId('text'), type: 'text',
        content: '<p>Hi {{first_name}},</p><p>Your account deletion request has been processed. All your data has been permanently removed from our systems.</p><p>If you did not request this, please contact our support team immediately.</p>',
        style: { fontSize: 16, textColor: '#374151', padding: { top: 20, right: 25, bottom: 20, left: 25 }, lineHeight: 1.7 },
      },
      {
        id: generateId('footer'), type: 'footer',
        text: '© 2026 {{company_name}}. Support: {{support_email}}',
      },
    ],
  },
};

const paymentReceipt: PresetTemplate = {
  id: 'payment-receipt',
  name: 'Payment Receipt',
  description: 'Payment receipt with transaction details',
  category: 'transactional',
  thumbnail: '🧾',
  template: {
    id: generateId('preset'),
    metadata: { name: 'Payment Receipt', category: 'transactional', version: '1.0.0' },
    config: {
      body: { backgroundColor: '#f9fafb', maxWidth: '600px', contentBackgroundColor: '#ffffff' },
      head: { preheader: 'Receipt for your payment of {{amount}}' },
    },
    blocks: [
      {
        id: generateId('header'), type: 'header',
        title: 'Payment Receipt',
        subtitle: 'Transaction #{{transaction_id}}',
        style: { backgroundColor: '#ffffff', padding: { top: 25, right: 25, bottom: 25, left: 25 }, textAlign: 'center' },
      },
      { id: generateId('divider'), type: 'divider', thickness: 1, color: '#e5e7eb', lineStyle: 'solid' },
      {
        id: generateId('html'), type: 'html',
        content: `<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="margin:15px 25px;">
          <tr><td style="padding:10px 0;font-size:14px;color:#6b7280;">Amount</td><td style="padding:10px 0;font-size:18px;font-weight:bold;text-align:right;color:#059669;">{{amount}}</td></tr>
          <tr><td style="padding:10px 0;font-size:14px;color:#6b7280;">Date</td><td style="padding:10px 0;font-size:14px;text-align:right;">{{payment_date}}</td></tr>
          <tr><td style="padding:10px 0;font-size:14px;color:#6b7280;">Method</td><td style="padding:10px 0;font-size:14px;text-align:right;">{{payment_method}}</td></tr>
          <tr><td style="padding:10px 0;font-size:14px;color:#6b7280;">Status</td><td style="padding:10px 0;font-size:14px;text-align:right;color:#059669;font-weight:600;">✅ Paid</td></tr>
        </table>`,
      },
      {
        id: generateId('button'), type: 'button',
        text: 'Download Invoice',
        url: '{{invoice_url}}',
        variant: 'outlined', size: 'medium', fullWidth: true,
        style: { padding: { top: 10, right: 25, bottom: 20, left: 25 }, textAlign: 'center' },
      },
      {
        id: generateId('footer'), type: 'footer',
        text: '© 2026 {{company_name}}. Thank you for your payment!',
      },
    ],
  },
};

// ============================================================
// Export All Presets
// ============================================================

export const presetTemplates: PresetTemplate[] = [
  welcomeEmail,
  promotionalSale,
  newsletter,
  orderConfirmation,
  otpVerification,
  passwordReset,
  eventInvitation,
  accountDeletion,
  paymentReceipt,
];

export function getPresetTemplate(id: string): PresetTemplate | undefined {
  return presetTemplates.find(t => t.id === id);
}

export function getPresetTemplatesByCategory(category: string): PresetTemplate[] {
  return presetTemplates.filter(t => t.category === category);
}

export function getAllPresetCategories(): string[] {
  return [...new Set(presetTemplates.map(t => t.category).filter(Boolean))] as string[];
}
