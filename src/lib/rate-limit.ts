// Simple in-memory rate limiter
const limits = new Map<string, { count: number; resetTime: number }>();

export function checkRateLimit(key: string, maxRequests: number, windowMs: number): boolean {
	const now = Date.now();
	const limit = limits.get(key);
	
	if (!limit || now > limit.resetTime) {
		limits.set(key, { count: 1, resetTime: now + windowMs });
		return true;
	}
	
	if (limit.count >= maxRequests) {
		return false;
	}
	
	limit.count++;
	return true;
}

export function getRateLimitKey(userId: string, action: string): string {
	return `${userId}:${action}`;
}

export function clearRateLimit(key: string): void {
	limits.delete(key);
}

export function clearAllRateLimits(): void {
	limits.clear();
}


