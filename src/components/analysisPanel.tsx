// src/components/email/analysis-panel.tsx
import { useState } from 'react';
import { useEmailAnalysis } from '../hooks/emailAnalyzer';
import { EmailCard } from './emailcard';


export function AnalysisPanel() {
  const [emailContent, setEmailContent] = useState('');
  const [subject, setSubject] = useState('');
  const { analyzeEmail, analyzing, analysis } = useEmailAnalysis();

  const handleAnalyze = async () => {
    if (!emailContent.trim()) return;
    
    try {
      await analyzeEmail(emailContent, subject);
    } catch (error) {
        console.error(error)
      alert('Analysis failed. Please try again.');
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
        <h2 className="text-2xl font-bold mb-4">Email Phishing Analyzer</h2>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Subject (Optional)</label>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              placeholder="Enter email subject..."
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">Email Content *</label>
            <textarea
              value={emailContent}
              onChange={(e) => setEmailContent(e.target.value)}
              rows={8}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              placeholder="Paste email content here for analysis..."
            />
          </div>
          
          <button
            onClick={handleAnalyze}
            disabled={analyzing || !emailContent.trim()}
            className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {analyzing ? 'Analyzing...' : 'Analyze Email for Phishing'}
          </button>
        </div>
      </div>

      {analysis && (
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-xl font-bold mb-4">Analysis Results</h3>
          <EmailCard email={analysis} />
        </div>
      )}
    </div>
  );
}