import { Request } from 'express';

export const getClientIP = (req: Request): string => {

  const forwardedFor = req.headers['x-forwarded-for'];
  if (forwardedFor) {

    const ips = Array.isArray(forwardedFor) ? forwardedFor[0] : forwardedFor;
    return ips.split(',')[0].trim();
  }
  
  const realIP = req.headers['x-real-ip'];
  if (realIP) {
    return Array.isArray(realIP) ? realIP[0] : realIP;
  }

  return req.connection.remoteAddress || req.socket.remoteAddress || 'unknown';
};


