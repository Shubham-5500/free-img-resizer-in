
import React from 'react';

export interface AspectRatio {
  name: string;
  value: number | null;
}

export const aspectRatios: AspectRatio[] = [
  { name: 'Free', value: null },
  { name: '1:1', value: 1 },
  { name: '4:3', value: 4/3 },
  { name: '16:9', value: 16/9 },
  { name: '3:2', value: 3/2 },
  { name: '2:3', value: 2/3 },
];

interface AspectRatioSelectorProps {
  selectedRatio: string;
  onRatioChange: (ratioName: string) => void;
}

const AspectRatioSelector: React.FC<AspectRatioSelectorProps> = ({ 
  selectedRatio,
  onRatioChange
}) => {
  return (
    <div className="grid grid-cols-3 gap-2">
      {aspectRatios.map(ratio => (
        <div 
          key={ratio.name}
          className={`p-2 border rounded cursor-pointer hover:border-blue transition-colors ${
            selectedRatio === ratio.name ? 'border-blue bg-blue/10' : ''
          }`}
          onClick={() => onRatioChange(ratio.name)}
        >
          <div className="text-center text-xs">{ratio.name}</div>
        </div>
      ))}
    </div>
  );
};

export default AspectRatioSelector;
