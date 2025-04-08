
/**
 * Utility functions for image processing
 */

/**
 * Resize an image to the specified dimensions
 */
export const resizeImage = (dataUrl: string, width: number, height: number): Promise<string> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        reject(new Error('Could not get canvas context'));
        return;
      }
      
      // Draw image with smoothing for better quality
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(img, 0, 0, width, height);
      
      // Get the resized image as data URL
      resolve(canvas.toDataURL('image/png'));
    };
    
    img.onerror = () => {
      reject(new Error('Failed to load image'));
    };
    
    img.src = dataUrl;
  });
};

/**
 * Crop an image based on the specified coordinates and dimensions
 */
export const cropImage = (
  dataUrl: string, 
  x: number, 
  y: number, 
  width: number, 
  height: number
): Promise<string> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        reject(new Error('Could not get canvas context'));
        return;
      }
      
      // Draw the cropped portion of the image
      ctx.drawImage(img, x, y, width, height, 0, 0, width, height);
      
      // Get the cropped image as data URL
      resolve(canvas.toDataURL('image/png'));
    };
    
    img.onerror = () => {
      reject(new Error('Failed to load image'));
    };
    
    img.src = dataUrl;
  });
};

/**
 * Compress an image with the specified quality (0-100)
 */
export const compressImage = (dataUrl: string, quality: number): Promise<string> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        reject(new Error('Could not get canvas context'));
        return;
      }
      
      // Draw the image at original size
      ctx.drawImage(img, 0, 0);
      
      // Get the compressed image as data URL with specified quality
      const normalizedQuality = quality / 100;
      resolve(canvas.toDataURL('image/jpeg', normalizedQuality));
    };
    
    img.onerror = () => {
      reject(new Error('Failed to load image'));
    };
    
    img.src = dataUrl;
  });
};

/**
 * Calculate file size in KB from a data URL
 */
export const getFileSizeFromDataUrl = (dataUrl: string): number => {
  // Remove the data URL prefix to get just the base64 string
  const base64String = dataUrl.split(',')[1];
  
  // Calculate approximate size in bytes (base64 uses ~4 chars per 3 bytes)
  const sizeInBytes = Math.ceil((base64String.length * 3) / 4);
  
  // Convert to KB
  return sizeInBytes / 1024;
};
