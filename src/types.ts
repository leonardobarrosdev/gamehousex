export interface DownloadMirror {
  name: 'MediaFire' | 'Mega' | 'Google Drive' | 'Direct Fast Server';
  url: string;
  speed: string;
  availability: '100%' | '99%' | '98%';
}

export interface GameOrApp {
  id: string;
  type: 'game' | 'app';
  name: string;
  platform: 'PS2' | 'Xbox 360' | 'Multi' | 'PC' | 'Android';
  genre?: string;
  category?: string; // e.g. 'Emulator', 'Dashboard', 'Utility', 'Modding'
  size: string;
  format?: string; // e.g. 'ISO', 'GZ', 'XEX', 'APK', 'ELF', 'ZIP'
  releaseYear: number;
  developer: string;
  rating: number;
  downloads: string;
  coverUrl: string;
  bannerUrl?: string; // optional backdrop for full details
  description: string;
  features?: string[];
  requirements?: string;
  downloadMirrors: DownloadMirror[];
}
