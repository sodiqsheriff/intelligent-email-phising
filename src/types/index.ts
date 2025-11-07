// src/types/index.ts
export interface EmailAnalysis {
  id: string;
  from: string;
  subject: string;
  content: string;
  timestamp: Date;
  threatScore: number;
  confidence: number;
  nigerianContext: {
    pidginDetected: boolean;
    localReferences: string[];
    urgencyIndicators: string[];
  };
  recommendations: string[];
  status: 'safe' | 'suspicious' | 'malicious';
}

export interface ThreatAnalysis {
  score: number;
  level: 'low' | 'medium' | 'high' | 'critical';
  indicators: string[];
  nigerianPatterns: NigerianPattern[];
}

export interface NigerianPattern {
  type: 'PIDGIN' | 'URGENCY' | 'FINANCIAL' | 'GOVERNMENT';
  pattern: string;
  risk: number;
}