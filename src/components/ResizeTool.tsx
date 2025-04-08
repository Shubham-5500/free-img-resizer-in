
import React, { useState, useEffect } from 'react';
import { Slider } from '@/components/ui/slider';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { ArrowRight, Check } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { resizeImage } from '@/lib/imageUtils';

interface ResizeToolProps {
  originalImage: string;
  onImageUpdate: (newImageData: string) => void;
}

const ResizeTool: React.FC<ResizeToolProps> = ({ originalImage, onImageUpdate }) => {
  const [width, setWidth] = useState<number>(0);
  const [height, setHeight] = useState<number>(0);
  const [originalWidth, setOriginalWidth] = useState<number>(0);
  const [originalHeight, setOriginalHeight] = useState<number>(0);
  const [maintainAspectRatio, setMaintainAspectRatio] = useState<boolean>(true);
  const [scalePercentage, setScalePercentage] = useState<number>(100);
  const [selectedPreset, setSelectedPreset] = useState<string | null>(null);

  // Load original image dimensions
  useEffect(() => {
    const img = new Image();
    img.onload = () => {
      setOriginalWidth(img.width);
      setOriginalHeight(img.height);
      setWidth(img.width);
      setHeight(img.height);
    };
    img.src = originalImage;
  }, [originalImage]);

  // Handle width change
  const handleWidthChange = (newWidth: number) => {
    setWidth(newWidth);
    if (maintainAspectRatio && originalWidth > 0) {
      const aspectRatio = originalHeight / originalWidth;
      setHeight(Math.round(newWidth * aspectRatio));
    }
    setScalePercentage(Math.round((newWidth / originalWidth) * 100));
    setSelectedPreset(null);
  };

  // Handle height change
  const handleHeightChange = (newHeight: number) => {
    setHeight(newHeight);
    if (maintainAspectRatio && originalHeight > 0) {
      const aspectRatio = originalWidth / originalHeight;
      setWidth(Math.round(newHeight * aspectRatio));
    }
    setScalePercentage(Math.round((newHeight / originalHeight) * 100));
    setSelectedPreset(null);
  };

  // Handle scale percentage change
  const handleScaleChange = (newScale: number) => {
    setScalePercentage(newScale);
    if (originalWidth > 0 && originalHeight > 0) {
      const newWidth = Math.round((originalWidth * newScale) / 100);
      const newHeight = Math.round((originalHeight * newScale) / 100);
      setWidth(newWidth);
      setHeight(newHeight);
    }
    setSelectedPreset(null);
  };

  // Apply resize
  const handleApplyResize = async () => {
    if (width > 0 && height > 0) {
      try {
        const resizedImage = await resizeImage(originalImage, width, height);
        onImageUpdate(resizedImage);
      } catch (error) {
        console.error('Error resizing image:', error);
      }
    }
  };

  // Social media presets
  const presets = [
    { name: 'Instagram Post', width: 1080, height: 1080 },
    { name: 'Facebook Post', width: 1200, height: 630 },
    { name: 'Twitter Post', width: 1200, height: 675 },
    { name: 'YouTube Thumbnail', width: 1280, height: 720 }
  ];

  const handlePresetSelect = (preset: { width: number; height: number; name: string }) => {
    setWidth(preset.width);
    setHeight(preset.height);
    setScalePercentage(Math.round((preset.width / originalWidth) * 100));
    setSelectedPreset(preset.name);
  };

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="maintain-aspect" className="flex items-center justify-between text-sm">
          <span>Maintain aspect ratio</span>
          <Switch
            id="maintain-aspect"
            checked={maintainAspectRatio}
            onCheckedChange={setMaintainAspectRatio}
          />
        </Label>
      </div>

      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-2">
          <div className="space-y-2">
            <Label htmlFor="width">Width (px)</Label>
            <Input
              id="width"
              type="number"
              value={width}
              onChange={(e) => handleWidthChange(parseInt(e.target.value) || 0)}
              min="1"
              className="w-full"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="height">Height (px)</Label>
            <Input
              id="height"
              type="number"
              value={height}
              onChange={(e) => handleHeightChange(parseInt(e.target.value) || 0)}
              min="1"
              className="w-full"
            />
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between">
            <Label htmlFor="scale">Scale: {scalePercentage}%</Label>
          </div>
          <Slider 
            id="scale"
            min={1}
            max={200}
            step={1}
            value={[scalePercentage]}
            onValueChange={(value) => handleScaleChange(value[0])}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label className="text-sm">Social Media Presets</Label>
        <div className="grid grid-cols-2 gap-2">
          {presets.map((preset) => (
            <Card 
              key={preset.name}
              className={`p-2 cursor-pointer hover:border-blue transition-colors ${
                selectedPreset === preset.name ? 'border-blue bg-blue/10' : ''
              }`}
              onClick={() => handlePresetSelect(preset)}
            >
              <div className="flex justify-between items-center">
                <span className="text-xs">{preset.name}</span>
                {selectedPreset === preset.name && <Check className="h-4 w-4 text-blue" />}
              </div>
              <div className="text-xs text-gray-500 mt-1">
                {preset.width} x {preset.height}
              </div>
            </Card>
          ))}
        </div>
      </div>

      <Button 
        className="w-full bg-blue hover:bg-blue-dark"
        onClick={handleApplyResize}
      >
        Apply Resize <ArrowRight className="ml-2 h-4 w-4" />
      </Button>
    </div>
  );
};

export default ResizeTool;
