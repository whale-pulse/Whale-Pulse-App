/**
 * Rate Limiting Middleware
 */

import { Request, Response, NextFunction } from 'express';
import { AuthenticatedRequest } from './auth';

interface RateLimitConfig {
  windowMs: number;
  maxRequests: number;
}

const rateLimitStore = new Map<string, { count: number; resetAt: number }>();

export function rateLimit(config: RateLimitConfig) {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
    const identifier = req.user?.walletAddress || req.ip || 'anonymous';
    const now = Date.now();
    
    let record = rateLimitStore.get(identifier);
    
    if (!record || now > record.resetAt) {
      record = {
        count: 0,
        resetAt: now + config.windowMs,
      };
      rateLimitStore.set(identifier, record);
    }
    
    record.count++;
    
    if (record.count > config.maxRequests) {
      res.status(429).json({
        success: false,
        error: 'Rate limit exceeded',
        retryAfter: Math.ceil((record.resetAt - now) / 1000),
        timestamp: new Date(),
      });
      return;
    }
    
    res.setHeader('X-RateLimit-Limit', config.maxRequests.toString());
    res.setHeader('X-RateLimit-Remaining', (config.maxRequests - record.count).toString());
    res.setHeader('X-RateLimit-Reset', new Date(record.resetAt).toISOString());
    
    next();
  };
}

