/**
 * Webhook Manager
 * Manages webhook subscriptions and notifications
 */

import axios from 'axios';
import { PnLSnapshot } from '../types';

export interface Webhook {
  id: string;
  url: string;
  events: string[];
  secret?: string;
  active: boolean;
  createdAt: Date;
}

export class WebhookManager {
  private webhooks: Map<string, Webhook> = new Map();

  /**
   * Register a new webhook
   */
  registerWebhook(webhook: Omit<Webhook, 'id' | 'createdAt'>): string {
    const id = `wh_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const fullWebhook: Webhook = {
      ...webhook,
      id,
      createdAt: new Date(),
    };
    
    this.webhooks.set(id, fullWebhook);
    return id;
  }

  /**
   * Delete a webhook
   */
  deleteWebhook(id: string): boolean {
    return this.webhooks.delete(id);
  }

  /**
   * Trigger webhook for an event
   */
  async triggerWebhook(webhookId: string, event: string, data: any): Promise<boolean> {
    const webhook = this.webhooks.get(webhookId);
    
    if (!webhook || !webhook.active) {
      return false;
    }
    
    if (!webhook.events.includes(event) && !webhook.events.includes('*')) {
      return false;
    }
    
    try {
      await axios.post(webhook.url, {
        event,
        data,
        timestamp: new Date().toISOString(),
        signature: this.generateSignature(webhook, data),
      }, {
        timeout: 5000,
      });
      
      return true;
    } catch (error) {
      console.error(`Error triggering webhook ${webhookId}:`, error);
      return false;
    }
  }

  /**
   * Notify all webhooks about PnL changes
   */
  async notifyPnLChange(walletAddress: string, snapshot: PnLSnapshot): Promise<void> {
    const webhooks = Array.from(this.webhooks.values())
      .filter(wh => wh.active && (wh.events.includes('pnl_change') || wh.events.includes('*')));
    
    await Promise.allSettled(
      webhooks.map(wh =>
        this.triggerWebhook(wh.id, 'pnl_change', {
          walletAddress,
          snapshot,
        })
      )
    );
  }

  /**
   * Generate webhook signature for verification
   */
  private generateSignature(webhook: Webhook, data: any): string {
    // TODO: Implement HMAC signature generation
    if (!webhook.secret) return '';
    
    // Placeholder - would use crypto.createHmac
    return '';
  }
}

