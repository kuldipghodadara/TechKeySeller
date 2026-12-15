const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || 'https://techkeysellermeesho.vercel.app';

/**
 * UUID v4 generator — works in ALL browsers including Windows 7 / Chrome < 92.
 * crypto.randomUUID() was only added in Chrome 92 (and only in secure contexts),
 * so we use a Math.random()-based fallback that is universally compatible.
 */
function generateUUID(): string {
  // Use crypto.getRandomValues when available (Chrome 11+, IE 11+) for better randomness.
  // Fall back to Math.random() for very old environments.
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    const buf = new Uint8Array(16);
    crypto.getRandomValues(buf);
    // Set version (4) and variant bits per RFC 4122
    buf[6] = (buf[6] & 0x0f) | 0x40;
    buf[8] = (buf[8] & 0x3f) | 0x80;
    const hex = Array.prototype.map.call(buf, (b: number) =>
      ('00' + b.toString(16)).slice(-2)
    ).join('');
    return `${hex.slice(0,8)}-${hex.slice(8,12)}-${hex.slice(12,16)}-${hex.slice(16,20)}-${hex.slice(20)}`;
  }
  // Math.random fallback for very old browsers
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

export class ApiClient {
  static getMachineId() {
    if (typeof window === 'undefined') return 'server-side';
    try {
      let mid = localStorage.getItem('techkey_machine_id');
      if (!mid) {
        mid = 'web-' + generateUUID();
        localStorage.setItem('techkey_machine_id', mid);
      }
      return mid;
    } catch {
      // localStorage may be blocked (e.g. private browsing in some browsers)
      return 'web-' + generateUUID();
    }
  }

  static getHardwareFingerprint() {
    if (typeof window === 'undefined') return 'server-side';
    // Basic browser fingerprint logic
    return [
      navigator.userAgent,
      navigator.language,
      screen.colorDepth,
      screen.width + 'x' + screen.height,
      new Date().getTimezoneOffset()
    ].join('||');
  }

  static async request(path: string, options: RequestInit = {}) {
    const url = `${BACKEND_URL}${path}`;
    const token = typeof window !== 'undefined' ? localStorage.getItem('techkey_token') : null;
    
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...((options.headers as Record<string, string>) || {})
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    try {
      const response = await fetch(url, {
        ...options,
        headers
      });

      const data = await response.json();
      return { status: response.status, data };
    } catch (error: any) {
      console.error(`[API] Error fetching ${path}:`, error);
      return { status: 500, data: { success: false, message: error.message || "Network Error" } };
    }
  }

  static async post(path: string, body: any) {
    return this.request(path, {
      method: 'POST',
      body: JSON.stringify(body)
    });
  }

  static async get(path: string) {
    return this.request(path, {
      method: 'GET'
    });
  }
}
