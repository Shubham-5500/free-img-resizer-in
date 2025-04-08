
import React, { useState, useRef, useEffect } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Download, RefreshCw, RotateCcw, Crop, Move } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import ResizeTool from './ResizeTool';
import CropTool from './CropTool';
import ConvertTool from './ConvertTool';
import CompressTool from './CompressTool';
import RemoveBgTool from './RemoveBgTool';
import { cropImage } from '@/lib/imageUtils';
import { aspectRatios } from './crop/AspectRatioSelector';

interface ImageEditorProps {
  imageData: string;
  imageFile: File;
  onReset: () => void;
}

const ImageEditor: React.FC<ImageEditorProps> = ({ 
  imageData, 
  imageFile, 
  onReset 
}) => {
  const [editedImageData, setEditedImageData] = useState(imageData);
  const [activeTab, setActiveTab] = useState('resize');
  const [outputFormat, setOutputFormat] = useState<'jpeg' | 'png' | 'webp'>(
    (imageFile.type === 'image/jpeg' || imageFile.type === 'image/jpg') ? 'jpeg' : 
    (imageFile.type === 'image/png') ? 'png' : 'webp'
  );
  const { toast } = useToast();
  
  // Crop state
  const [isCropping, setIsCropping] = useState(false);
  const [cropCoords, setCropCoords] = useState({ x: 0, y: 0, width: 0, height: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [resizingHandle, setResizingHandle] = useState<string | null>(null);
  const [aspectRatio, setAspectRatio] = useState<number | null>(null);
  const [selectedRatioName, setSelectedRatioName] = useState('Free');
  
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  // Initialize canvas when cropping mode is activated or image changes
  useEffect(() => {
    if (isCropping) {
      initCanvas();
    }
  }, [isCropping, editedImageData]);

  const initCanvas = () => {
    const img = new Image();
    img.onload = () => {
      if (canvasRef.current && previewRef.current) {
        const canvas = canvasRef.current;
        canvas.width = img.width;
        canvas.height = img.height;
        
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0);
          
          // Initialize crop area to the entire image
          const initialCropCoords = { x: 0, y: 0, width: img.width, height: img.height };
          setCropCoords(initialCropCoords);
          drawCropOverlay();
        }
      }
    };
    img.src = editedImageData;
    imgRef.current = img;
  };

  // Update crop area when aspect ratio changes
  useEffect(() => {
    if (!isCropping || !canvasRef.current || !imgRef.current) return;
    
    if (!aspectRatio) return;
    
    const canvas = canvasRef.current;
    const imgWidth = imgRef.current.width;
    const imgHeight = imgRef.current.height;
    
    let newWidth, newHeight;
    
    if (imgWidth / imgHeight > aspectRatio) {
      newHeight = imgHeight;
      newWidth = imgHeight * aspectRatio;
    } else {
      newWidth = imgWidth;
      newHeight = imgWidth / aspectRatio;
    }
    
    // Center the crop area
    const x = (imgWidth - newWidth) / 2;
    const y = (imgHeight - newHeight) / 2;
    
    setCropCoords({
      x: Math.max(0, x),
      y: Math.max(0, y),
      width: Math.min(newWidth, imgWidth),
      height: Math.min(newHeight, imgHeight)
    });
    
    drawCropOverlay();
  }, [aspectRatio, isCropping]);
  
  // Draw crop overlay on canvas
  const drawCropOverlay = () => {
    if (!canvasRef.current || !imgRef.current) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    // Clear canvas and redraw image
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(imgRef.current, 0, 0);
    
    // Draw semi-transparent overlay
    ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Clear crop area
    ctx.clearRect(cropCoords.x, cropCoords.y, cropCoords.width, cropCoords.height);
    
    // Draw crop border
    ctx.strokeStyle = '#0EA5E9';
    ctx.lineWidth = 2;
    ctx.strokeRect(cropCoords.x, cropCoords.y, cropCoords.width, cropCoords.height);
    
    // Draw resize handles at the corners with dotted style
    const handleSize = 8;
    
    // Save current state
    ctx.save();
    
    // Set dotted line style
    ctx.setLineDash([2, 2]);
    ctx.strokeStyle = '#0EA5E9';
    ctx.fillStyle = '#FFFFFF';
    
    // Draw handles
    const corners = [
      { x: cropCoords.x, y: cropCoords.y, cursor: 'nwse-resize', id: 'top-left' },
      { x: cropCoords.x + cropCoords.width, y: cropCoords.y, cursor: 'nesw-resize', id: 'top-right' },
      { x: cropCoords.x, y: cropCoords.y + cropCoords.height, cursor: 'nesw-resize', id: 'bottom-left' },
      { x: cropCoords.x + cropCoords.width, y: cropCoords.y + cropCoords.height, cursor: 'nwse-resize', id: 'bottom-right' }
    ];
    
    corners.forEach(corner => {
      ctx.beginPath();
      ctx.arc(corner.x, corner.y, handleSize / 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    });
    
    // Restore original state
    ctx.restore();
  };
  
  // Mouse event handlers for crop tool
  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isCropping || !canvasRef.current) return;
    
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY;
    
    // Check if clicked on a resize handle
    const handleSize = 8;
    const handles = [
      { x: cropCoords.x, y: cropCoords.y, id: 'top-left' },
      { x: cropCoords.x + cropCoords.width, y: cropCoords.y, id: 'top-right' },
      { x: cropCoords.x, y: cropCoords.y + cropCoords.height, id: 'bottom-left' },
      { x: cropCoords.x + cropCoords.width, y: cropCoords.y + cropCoords.height, id: 'bottom-right' }
    ];
    
    for (const handle of handles) {
      const dx = Math.abs(x - handle.x);
      const dy = Math.abs(y - handle.y);
      if (dx <= handleSize && dy <= handleSize) {
        setResizingHandle(handle.id);
        setDragStart({ x, y });
        return;
      }
    }
    
    // Check if click is inside crop area
    if (
      x >= cropCoords.x && 
      x <= cropCoords.x + cropCoords.width &&
      y >= cropCoords.y &&
      y <= cropCoords.y + cropCoords.height
    ) {
      setIsDragging(true);
      setDragStart({ x: x - cropCoords.x, y: y - cropCoords.y });
    }
  };
  
  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isCropping || !canvasRef.current || !imgRef.current) return;
    
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY;
    
    if (resizingHandle) {
      // Resize the crop area
      let newCoords = { ...cropCoords };
      
      switch (resizingHandle) {
        case 'top-left':
          newCoords.width += newCoords.x - x;
          newCoords.height += newCoords.y - y;
          newCoords.x = x;
          newCoords.y = y;
          break;
        case 'top-right':
          newCoords.width = x - newCoords.x;
          newCoords.height += newCoords.y - y;
          newCoords.y = y;
          break;
        case 'bottom-left':
          newCoords.width += newCoords.x - x;
          newCoords.height = y - newCoords.y;
          newCoords.x = x;
          break;
        case 'bottom-right':
          newCoords.width = x - newCoords.x;
          newCoords.height = y - newCoords.y;
          break;
      }
      
      // Apply aspect ratio if needed
      if (aspectRatio !== null) {
        if (['top-left', 'bottom-right'].includes(resizingHandle)) {
          newCoords.height = newCoords.width / aspectRatio;
        } else {
          newCoords.width = newCoords.height * aspectRatio;
        }
      }
      
      // Ensure crop area stays within image bounds
      if (newCoords.x < 0) {
        newCoords.width += newCoords.x;
        newCoords.x = 0;
      }
      if (newCoords.y < 0) {
        newCoords.height += newCoords.y;
        newCoords.y = 0;
      }
      if (newCoords.x + newCoords.width > canvas.width) {
        newCoords.width = canvas.width - newCoords.x;
      }
      if (newCoords.y + newCoords.height > canvas.height) {
        newCoords.height = canvas.height - newCoords.y;
      }
      
      // Minimum size check
      if (newCoords.width >= 10 && newCoords.height >= 10) {
        setCropCoords(newCoords);
        drawCropOverlay();
      }
    } else if (isDragging) {
      // Move the crop area
      let newX = x - dragStart.x;
      let newY = y - dragStart.y;
      
      // Ensure crop area stays within image bounds
      newX = Math.max(0, Math.min(newX, canvas.width - cropCoords.width));
      newY = Math.max(0, Math.min(newY, canvas.height - cropCoords.height));
      
      setCropCoords(prev => ({
        ...prev,
        x: newX,
        y: newY
      }));
      
      drawCropOverlay();
    }
  };
  
  const handleMouseUp = () => {
    setIsDragging(false);
    setResizingHandle(null);
  };
  
  // Apply the crop
  const handleApplyCrop = async () => {
    if (!isCropping || !canvasRef.current) return;
    
    try {
      const croppedImage = await cropImage(
        editedImageData, 
        cropCoords.x,
        cropCoords.y,
        cropCoords.width,
        cropCoords.height
      );
      setEditedImageData(croppedImage);
      setIsCropping(false);
      
      toast({
        title: "Image cropped",
        description: "Your image has been cropped successfully",
      });
    } catch (error) {
      console.error('Error cropping image:', error);
      toast({
        title: "Error cropping image",
        description: "There was a problem cropping your image",
        variant: "destructive",
      });
    }
  };
  
  // Cancel cropping
  const handleCancelCrop = () => {
    setIsCropping(false);
  };

  // Handle the aspect ratio selection from CropTool
  const handleAspectRatioChange = (ratioName: string) => {
    setSelectedRatioName(ratioName);
    const ratio = aspectRatios.find(r => r.name === ratioName);
    setAspectRatio(ratio ? ratio.value : null);
  };

  // Update the edited image 
  const updateEditedImage = (newImageData: string) => {
    setEditedImageData(newImageData);
  };

  // Reset the edited image to the original image
  const resetEditedImage = () => {
    setEditedImageData(imageData);
    setIsCropping(false);
    toast({
      title: "Image reset",
      description: "Your image has been reset to the original version",
    });
  };

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = editedImageData;
    
    // Determine filename based on original filename and selected format
    const originalFilename = imageFile.name;
    const nameWithoutExt = originalFilename.substring(0, originalFilename.lastIndexOf('.')) || originalFilename;
    const newExtension = outputFormat === 'jpeg' ? '.jpg' : `.${outputFormat}`;
    link.download = `${nameWithoutExt}-edited${newExtension}`;
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    toast({
      title: "Image downloaded",
      description: "Your modified image has been downloaded successfully!",
    });
  };

  // Toggle crop mode
  const toggleCropMode = () => {
    setIsCropping(prev => !prev);
    if (!isCropping) {
      setActiveTab('crop');
    }
  };

  return (
    <div className="w-full animate-fade-in">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Edit Your Image</h2>
        <div className="flex space-x-2">
          {isCropping ? (
            <>
              <Button variant="outline" size="sm" onClick={handleCancelCrop}>
                Cancel
              </Button>
              <Button className="bg-blue hover:bg-blue-dark" size="sm" onClick={handleApplyCrop}>
                Apply Crop
              </Button>
            </>
          ) : (
            <>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={toggleCropMode}
                className={activeTab === 'crop' ? 'bg-blue/10 text-blue border-blue' : ''}
              >
                <Crop className="mr-2 h-4 w-4" /> Crop
              </Button>
              <Button variant="outline" size="sm" onClick={resetEditedImage}>
                <RotateCcw className="mr-2 h-4 w-4" /> Reset Edits
              </Button>
              <Button variant="outline" size="sm" onClick={onReset}>
                <RefreshCw className="mr-2 h-4 w-4" /> New Image
              </Button>
              <Button className="bg-blue hover:bg-blue-dark" size="sm" onClick={handleDownload}>
                <Download className="mr-2 h-4 w-4" /> Download
              </Button>
            </>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <Card className="p-4">
            <Tabs defaultValue="resize" value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid grid-cols-5 mb-4">
                <TabsTrigger value="resize">Resize</TabsTrigger>
                <TabsTrigger value="crop">Crop</TabsTrigger>
                <TabsTrigger value="convert">Convert</TabsTrigger>
                <TabsTrigger value="compress">Compress</TabsTrigger>
                <TabsTrigger value="removebg">Remove BG</TabsTrigger>
              </TabsList>
              
              <TabsContent value="resize">
                <ResizeTool 
                  originalImage={imageData} 
                  onImageUpdate={updateEditedImage}
                />
              </TabsContent>
              
              <TabsContent value="crop">
                <CropTool 
                  originalImage={imageData} 
                  onImageUpdate={updateEditedImage}
                  isActive={activeTab === 'crop'}
                />
              </TabsContent>
              
              <TabsContent value="convert">
                <ConvertTool 
                  imageData={editedImageData}
                  currentFormat={outputFormat}
                  onFormatChange={setOutputFormat}
                />
              </TabsContent>
              
              <TabsContent value="compress">
                <CompressTool 
                  originalImage={editedImageData}
                  onImageUpdate={updateEditedImage}
                />
              </TabsContent>
              
              <TabsContent value="removebg">
                <RemoveBgTool 
                  imageData={editedImageData}
                  onImageUpdate={updateEditedImage}
                />
              </TabsContent>
            </Tabs>
          </Card>
        </div>

        <div className="lg:col-span-2">
          <Card className="p-4 flex items-center justify-center">
            <div 
              ref={previewRef} 
              className="relative max-w-full max-h-[500px] overflow-auto"
            >
              {isCropping ? (
                <canvas
                  ref={canvasRef}
                  onMouseDown={handleMouseDown}
                  onMouseMove={handleMouseMove}
                  onMouseUp={handleMouseUp}
                  onMouseLeave={handleMouseUp}
                  className="max-w-full cursor-move"
                  style={{ display: 'block', margin: '0 auto' }}
                />
              ) : (
                <img 
                  src={editedImageData} 
                  alt="Preview" 
                  className="max-w-full object-contain"
                />
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ImageEditor;
