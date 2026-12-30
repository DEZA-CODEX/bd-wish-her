export type PhotoOrientation = 'landscape' | 'portrait';

export interface MemoryPhoto {
  id: string;
  src: string;
  caption: string;
  momentTag: string;
  orientation: PhotoOrientation;
  isUploaded?: boolean;
}

export interface AdorationReason {
  id: string;
  title: string;
  message: string;
  accentSymbol: 'smile' | 'eyes' | 'heart' | 'love' | 'cuteness' | 'presence' | 'voice' | 'everything';
}

export interface LoveThemeItem {
  id: string;
  label: string;
  quote: string;
  whisper: string;
}

export interface UniverseContent {
  wifeName: string;
  senderName: string;
  introLineOne: string;
  introLineTwo: string;
  birthdayHeadline: string;
  birthdaySubtitle: string;
  mainMessage: string;
  letterHeading: string;
  letterGreeting: string;
  letterBody: string;
  letterClosing: string;
  letterSignature: string;
  recapEndingQuote: string;
  recapFinalLine: string;
  foreverLineOne: string;
  foreverLineTwo: string;
  foreverClosing: string;
  memories: MemoryPhoto[];
  adorationReasons: AdorationReason[];
  loveThemes: LoveThemeItem[];
}

export interface StoredMediaAsset {
  id: string;
  kind: 'photo' | 'video' | 'audio';
  name: string;
  mimeType: string;
  blob: Blob;
  caption?: string;
  momentTag?: string;
  orientation?: PhotoOrientation;
  createdAt: number;
}
