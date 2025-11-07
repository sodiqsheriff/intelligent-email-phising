// src/hooks/useEmailAnalysis.ts
import { useState } from 'react';
import { EmailAnalysis, ThreatAnalysis } from '../types';
import { GeminiAnalyzer } from '../lib/gemini-analyzer';


export function useEmailAnalysis() {
  const [analyzing, setAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<EmailAnalysis | null>(null);

  const analyzeEmail = async (emailContent: string, subject: string = '') => {
    setAnalyzing(true);
    try {
      const threatAnalysis = await GeminiAnalyzer.analyzeEmail(emailContent, subject);
      
      const emailAnalysis: EmailAnalysis = {
        id: Math.random().toString(36).substr(2, 9),
        from: 'unknown@sender.com',
        subject: subject || 'No Subject',
        content: emailContent,
        timestamp: new Date(),
        threatScore: threatAnalysis.score,
        confidence: 0.85,
        nigerianContext: {
          pidginDetected: threatAnalysis.nigerianPatterns.some(p => p.type === 'PIDGIN'),
          localReferences: threatAnalysis.indicators,
          urgencyIndicators: threatAnalysis.nigerianPatterns
            .filter(p => p.type === 'URGENCY')
            .map(p => p.pattern)
        },
        recommendations: generateRecommendations(threatAnalysis),
        status: threatAnalysis.score < 3 ? 'safe' : threatAnalysis.score < 6 ? 'suspicious' : 'malicious'
      };

      setAnalysis(emailAnalysis);
      return emailAnalysis;
    } catch (error) {
      console.error('Analysis failed:', error);
      throw error;
    } finally {
      setAnalyzing(false);
    }
  };

  return { analyzeEmail, analyzing, analysis };
}

function generateRecommendations(analysis: ThreatAnalysis): string[] {
  const recommendations: string[] = [];
  
  if (analysis.score > 6) {
    recommendations.push('🚨 Do not click any links in this email');
    recommendations.push('⚠️ Do not provide any personal information');
    recommendations.push('📧 Report this email as phishing');
  }
  
  if (analysis.nigerianPatterns.length > 0) {
    recommendations.push('🇳🇬 Nigerian scam patterns detected');
  }
  
  if (analysis.score < 3) {
    recommendations.push('✅ This email appears safe');
  }
  
  return recommendations;
}