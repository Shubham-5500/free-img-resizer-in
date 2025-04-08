
import React, { useState, useEffect } from 'react';
import { Scissors } from 'lucide-react';
import AspectRatioSelector, { aspectRatios } from './crop/AspectRatioSelector';

interface CropToolProps {
  originalImage: string;
  onImageUpdate: (newImageData: string) => void;
  isActive: boolean;
}

const CropTool: React.FC<CropToolProps> = ({ originalImage, onImageUpdate, isActive }) => {
  const [selectedRatio, setSelectedRatio] = useState<string>('Free');
  
  // Reset crop options when tool is activated
  useEffect(() => {
    if (isActive) {
      setSelectedRatio('Free');
    }
  }, [isActive]);

  const handleRatioChange = (ratioName: string) => {
    setSelectedRatio(ratioName);
    
    // Find the corresponding aspect ratio value
    const selectedAspectRatio = aspectRatios.find(ratio => ratio.name === ratioName);
    
    // This information can be used by the parent component
    // The actual cropping functionality is handled in ImageEditor.tsx
  };
  
  return (
    <div className="space-y-4">
      <AspectRatioSelector 
        selectedRatio={selectedRatio}
        onRatioChange={handleRatioChange}
      />
      
      <div className="text-xs text-muted-foreground text-center">
        Drag the handles to crop the image
      </div>
    </div>
  );
};

export default CropTool;
