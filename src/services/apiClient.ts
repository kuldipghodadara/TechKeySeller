const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || 'https://techkeysellermeesho.vercel.app';

export class ApiClient {
  static getMachineId() {
    if (typeof window === 'undefined') return 'server-side';
    let mid = localStorage.getItem('techkey_machine_id');
    if (!mid) {
      mid = 'web-' + crypto.randomUUID();
      localStorage.setItem('techkey_machine_id', mid);
    }
    return mid;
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
