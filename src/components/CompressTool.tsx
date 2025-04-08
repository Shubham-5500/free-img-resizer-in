
import React, { useState } from 'react';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Gauge } from 'lucide-react';
import { compressImage } from '@/lib/imageUtils';

interface CompressToolProps {
  originalImage: string;
  onImageUpdate: (newImageData: string) => void;
}

const CompressTool: React.FC<CompressToolProps> = ({ originalImage, onImageUpdate }) => {
  const [quality, setQuality] = useState<number>(90);
  const [originalSize, setOriginalSize] = useState<number>(0);
  const [compressedSize, setCompressedSize] = useState<number>(0);
  
  // Calculate original image size when component mounts
  React.useEffect(() => {
    // Estimate file size from base64 string
    const sizeInBytes = Math.ceil((originalImage.length * 3) / 4);
    setOriginalSize(sizeInBytes);
  }, [originalImage]);
  
  const handleApplyCompression = async () => {
    try {
      const compressedImage = await compressImage(originalImage, quality);
      
      // Estimate compressed size
      const sizeInBytes = Math.ceil((compressedImage.length * 3) / 4);
      setCompressedSize(sizeInBytes);
      
      onImageUpdate(compressedImage);
    } catch (error) {
      console.error('Error compressing image:', error);
    }
  };
  
  // Format byte size to KB or MB
  const formatSize = (bytes: number) => {
    if (bytes === 0) return '0 KB';
    if (bytes < 1024 * 1024) {
      return `${(bytes / 1024).toFixed(2)} KB`;
    }
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };
  
  // Calculate size reduction percentage
  const getSizeReduction = () => {
    if (!originalSize || !compressedSize) return 0;
    return Math.round(((originalSize - compressedSize) / originalSize) * 100);
  };
  
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <div className="flex justify-between">
          <Label htmlFor="quality">Quality: {quality}%</Label>
        </div>
        <Slider 
          id="quality"
          min={10}
          max={100}
          step={1}
          value={[quality]}
          onValueChange={(value) => setQuality(value[0])}
          className="mb-6"
        />
      </div>
      
      <div className="bg-gray-50 rounded-lg p-4">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <div className="text-gray-500">Original Size</div>
            <div className="font-medium">{formatSize(originalSize)}</div>
          </div>
          <div>
            <div className="text-gray-500">Compressed Size</div>
            <div className="font-medium">
              {compressedSize ? formatSize(compressedSize) : '-'}
            </div>
          </div>
        </div>
        
        {compressedSize > 0 && (
          <div className="mt-3 pt-3 border-t">
            <div className="text-center">
              <span className="text-green-600 font-medium">
                {getSizeReduction()}% smaller
              </span>
            </div>
          </div>
        )}
      </div>
      
      <div className="space-y-2">
        <div className="text-xs text-gray-500">
          <p>Lower quality = smaller file size but may affect image clarity</p>
          <p className="mt-1">Recommended: 80-90% for photos, 60-80% for web graphics</p>
        </div>
      </div>
      
      <Button 
        className="w-full bg-blue hover:bg-blue-dark"
        onClick={handleApplyCompression}
      >
        <Gauge className="mr-2 h-4 w-4" /> Apply Compression
      </Button>
    </div>
  );
};

export default CompressTool;
