// src/components/email/email-card.tsx

import { EmailAnalysis } from "../types";
import { ThreatMeter } from "./threatMeter";


interface EmailCardProps {
  email: EmailAnalysis;
}

export function EmailCard({ email }: EmailCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'safe': return 'border-green-500 bg-green-50';
      case 'suspicious': return 'border-yellow-500 bg-yellow-50';
      case 'malicious': return 'border-red-500 bg-red-50';
      default: return 'border-gray-300 bg-gray-50';
    }
  };

  return (
    <div className={`border-2 rounded-lg p-4 mb-4 ${getStatusColor(email.status)}`}>
      <div className="flex justify-between items-start mb-3">
        <div>
          <h3 className="font-bold text-lg truncate">{email.subject}</h3>
          <p className="text-gray-600 text-sm">From: {email.from}</p>
        </div>
        <span className={`px-2 py-1 rounded text-xs font-bold ${
          email.status === 'safe' ? 'bg-green-200 text-green-800' :
          email.status === 'suspicious' ? 'bg-yellow-200 text-yellow-800' :
          'bg-red-200 text-red-800'
        }`}>
          {email.status.toUpperCase()}
        </span>
      </div>
      
      <ThreatMeter score={email.threatScore} level={
        email.threatScore < 3 ? 'low' : 
        email.threatScore < 6 ? 'medium' : 
        email.threatScore < 9 ? 'high' : 'critical'
      } />
      
      {email.nigerianContext.pidginDetected && (
        <div className="mt-2 p-2 bg-orange-100 border border-orange-300 rounded">
          <span className="text-orange-800 text-sm">🇳🇬 Nigerian Pidgin detected</span>
        </div>
      )}
      
      <div className="mt-3">
        <h4 className="font-semibold mb-2">Recommendations:</h4>
        <ul className="text-sm space-y-1">
          {email.recommendations.map((rec, index) => (
            <li key={index} className="flex items-center">
              <span className="mr-2">•</span>
              {rec}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}