export interface ErrorResponse {
  error: string;
  code: string;
}

export function createErrorResponse(error: string, code: string): ErrorResponse {
  if (!error || typeof error !== 'string' || error.trim().length === 0) {
    return { error: 'Invalid error message provided', code: 'VALIDATION_ERROR' };
  }
  if (!code || typeof code !== 'string' || code.trim().length === 0) {
    return { error: error, code: 'UNKNOWN_ERROR' };
  }
  return { error: error.trim(), code: code.trim() };
}

export function validateEnv(key: string): string {
  if (!key || typeof key !== 'string' || key.trim().length === 0) {
    throw createErrorResponse('Environment variable key must be a non-empty string', 'INVALID_KEY');
  }
  const value = process.env[key.trim()];
  if (!value || value.trim().length === 0) {
    throw createErrorResponse(`Missing required environment variable: ${key}`, 'ENV_MISSING');
  }
  return value.trim();
}

export function formatDate(d: Date | string | number): string {
  const date = new Date(d);
  if (isNaN(date.getTime()) || date.getTime() === 0) {
    throw createErrorResponse('Invalid date value provided', 'INVALID_DATE');
  }
  return date.toISOString();
}

export function generateId(): string {
  const timestamp = Date.now().toString(36);
  const randomPart = Math.random().toString(36).substring(2, 10);
  return `${timestamp}-${randomPart}`;
}