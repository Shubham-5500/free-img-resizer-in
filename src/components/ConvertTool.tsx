
import React from 'react';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { FileImage, Image, FileType } from 'lucide-react';

interface ConvertToolProps {
  imageData: string;
  currentFormat: 'jpeg' | 'png' | 'webp';
  onFormatChange: (format: 'jpeg' | 'png' | 'webp') => void;
}

const ConvertTool: React.FC<ConvertToolProps> = ({ 
  imageData, 
  currentFormat, 
  onFormatChange 
}) => {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label className="text-sm">Output Format</Label>
        <RadioGroup 
          value={currentFormat} 
          onValueChange={(value) => onFormatChange(value as 'jpeg' | 'png' | 'webp')}
          className="grid gap-4"
        >
          <div className="flex items-center space-x-3 border rounded-lg p-3 cursor-pointer hover:bg-gray-50">
            <RadioGroupItem value="jpeg" id="jpeg" />
            <Label htmlFor="jpeg" className="flex items-center space-x-2 cursor-pointer">
              <Image className="h-5 w-5 text-blue" />
              <div>
                <div>JPEG</div>
                <div className="text-xs text-gray-500">
                  Best for photos, lossy compression, smaller file size
                </div>
              </div>
            </Label>
          </div>
          
          <div className="flex items-center space-x-3 border rounded-lg p-3 cursor-pointer hover:bg-gray-50">
            <RadioGroupItem value="png" id="png" />
            <Label htmlFor="png" className="flex items-center space-x-2 cursor-pointer">
              <FileType className="h-5 w-5 text-purple" />
              <div>
                <div>PNG</div>
                <div className="text-xs text-gray-500">
                  Best for graphics, lossless compression, supports transparency
                </div>
              </div>
            </Label>
          </div>
          
          <div className="flex items-center space-x-3 border rounded-lg p-3 cursor-pointer hover:bg-gray-50">
            <RadioGroupItem value="webp" id="webp" />
            <Label htmlFor="webp" className="flex items-center space-x-2 cursor-pointer">
              <FileImage className="h-5 w-5 text-green-500" />
              <div>
                <div>WebP</div>
                <div className="text-xs text-gray-500">
                  Modern format, high compression, good for web
                </div>
              </div>
            </Label>
          </div>
        </RadioGroup>
      </div>
      
      <div className="bg-gray-50 p-4 rounded-lg">
        <h3 className="font-medium text-sm">Format comparison</h3>
        <ul className="text-xs space-y-2 mt-2 text-gray-600">
          <li><span className="font-medium">JPEG:</span> Smaller file size, lossy compression, no transparency</li>
          <li><span className="font-medium">PNG:</span> Larger file size, lossless quality, supports transparency</li>
          <li><span className="font-medium">WebP:</span> Smallest file size, good quality, modern browsers support</li>
        </ul>
      </div>
      
      <div className="text-xs text-gray-500 text-center">
        The format will be applied when you download the image
      </div>
    </div>
  );
};

export default ConvertTool;
