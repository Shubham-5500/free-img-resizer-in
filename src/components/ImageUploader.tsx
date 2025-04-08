
import React, { useState, useCallback } from 'react';
import { Upload, FileUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';

interface ImageUploaderProps {
  onImageUploaded: (imageData: string, file: File) => void;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageUploaded }) => {
  const [isDragging, setIsDragging] = useState(false);
  const { toast } = useToast();
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      processUploadedFile(files[0]);
    }
  };

  const processUploadedFile = (file: File) => {
    // Check if the file is an image
    if (!file.type.startsWith('image/')) {
      toast({
        title: "Invalid file type",
        description: "Please upload an image file (JPEG, PNG, etc.)",
        variant: "destructive"
      });
      return;
    }

    // Check file size (limit to 10MB)
    if (file.size > 10 * 1024 * 1024) {
      toast({
        title: "File too large",
        description: "Please upload an image smaller than 10MB",
        variant: "destructive"
      });
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target && typeof event.target.result === 'string') {
        onImageUploaded(event.target.result, file);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      processUploadedFile(e.dataTransfer.files[0]);
    }
  }, []);

  const handleButtonClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  return (
    <div 
      className={`w-full border-2 border-dashed rounded-lg p-12 transition-colors text-center
        ${isDragging ? 'border-blue bg-blue/5' : 'border-gray-300 hover:border-blue'}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <input 
        type="file" 
        className="hidden" 
        accept="image/*" 
        onChange={handleFileChange} 
        ref={fileInputRef}
      />
      
      <Upload className="mx-auto h-12 w-12 text-gray-400" />
      
      <h3 className="mt-4 text-lg font-medium">Drag and drop your image here</h3>
      <p className="mt-2 text-sm text-gray-500">or</p>
      
      <Button 
        onClick={handleButtonClick}
        className="mt-4 bg-blue hover:bg-blue-dark text-white"
      >
        <FileUp className="mr-2 h-4 w-4" />
        Browse files
      </Button>
      
      <p className="mt-4 text-xs text-gray-500">
        Supports JPG, PNG, GIF, WebP up to 10MB
      </p>
    </div>
  );
};

export default ImageUploader;
