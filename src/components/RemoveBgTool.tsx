
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Wand2, Loader2 } from 'lucide-react';

interface RemoveBgToolProps {
  imageData: string;
  onImageUpdate: (newImageData: string) => void;
}

const RemoveBgTool: React.FC<RemoveBgToolProps> = ({ imageData, onImageUpdate }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  
  const handleRemoveBackground = async () => {
    setIsProcessing(true);
    
    try {
      // In this implementation, we're using a simple approach with a canvas
      // A production implementation would use a proper AI service
      const img = new Image();
      img.onload = () => {
        // Create a canvas for the image processing
        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext('2d');
        
        if (!ctx) {
          console.error('Failed to get canvas context');
          setIsProcessing(false);
          return;
        }
        
        // Draw the image on the canvas
        ctx.drawImage(img, 0, 0);
        
        // For demonstration purposes - this is a simple color-based approach
        // Real AI background removal would be implemented with a proper API
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imageData.data;
        
        // Simple demonstration background removal (not real AI)
        // In a real implementation, this would be replaced with an AI model call
        for (let i = 0; i < data.length; i += 4) {
          // Example: make light backgrounds transparent
          // This is a very simplistic approach and won't work well on real images
          const isLight = data[i] > 240 && data[i + 1] > 240 && data[i + 2] > 240;
          if (isLight) {
            data[i + 3] = 0; // set alpha to 0 for light pixels
          }
        }
        
        ctx.putImageData(imageData, 0, 0);
        onImageUpdate(canvas.toDataURL());
        setIsProcessing(false);
      };
      
      img.onerror = () => {
        console.error('Failed to load image');
        setIsProcessing(false);
      };
      
      img.src = imageData;
      
    } catch (error) {
      console.error('Error removing background:', error);
      setIsProcessing(false);
    }
  };

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Remove the background from your image with AI.
      </p>
      
      <Button
        onClick={handleRemoveBackground}
        disabled={isProcessing}
        className="w-full"
      >
        {isProcessing ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Processing...
          </>
        ) : (
          <>
            <Wand2 className="mr-2 h-4 w-4" />
            Remove Background
          </>
        )}
      </Button>
      
      <p className="text-xs text-muted-foreground">
        Note: This is a simplified demo. A real implementation would use a proper AI service.
      </p>
    </div>
  );
};

export default RemoveBgTool;
