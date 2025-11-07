interface ThreatMeterProps {
  score: number;
  level: 'low' | 'medium' | 'high' | 'critical';
}

export function ThreatMeter({ score, level }: ThreatMeterProps) {
  const getColor = (level: string) => {
    switch (level) {
      case 'low': return 'bg-threat-low';
      case 'medium': return 'bg-threat-medium';
      case 'high': return 'bg-threat-high';
      case 'critical': return 'bg-threat-critical';
      default: return 'bg-gray-300';
    }
  };

  const getWidth = (score: number) => {
    return `${(score / 10) * 100}%`;
  };

  return (
    <div className="w-full">
      <div className="flex justify-between text-sm mb-2">
        <span className="font-medium">Threat Level: {level.toUpperCase()}</span>
        <span className="font-bold">Score: {score.toFixed(1)}/10</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-4">
        <div 
          className={`h-4 rounded-full transition-all duration-500 ${getColor(level)}`}
          style={{ width: getWidth(score) }}
        ></div>
      </div>
    </div>
  );
}