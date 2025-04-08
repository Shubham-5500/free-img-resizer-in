
import React, { useState } from 'react';
import Header from '@/components/Header';
import ImageUploader from '@/components/ImageUploader';
import ImageEditor from '@/components/ImageEditor';
import Footer from '@/components/Footer';

const Index = () => {
  const [imageData, setImageData] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  
  const handleImageUploaded = (data: string, file: File) => {
    setImageData(data);
    setImageFile(file);
  };

  const handleReset = () => {
    setImageData(null);
    setImageFile(null);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      
      <main className="flex-grow container mx-auto py-8 px-4">
        {!imageData ? (
          <div className="max-w-3xl mx-auto">
            <div className="mb-12 text-center">
              <h1 className="text-4xl font-bold mb-4">
                <span className="bg-gradient-to-r from-blue to-purple bg-clip-text text-transparent">
                  Free Image Resizer
                </span>
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-6">
                Resize, crop, compress, and convert your images easily
              </p>
              <p className="text-gray-500">
                100% free, no registration required, and processed in your browser for privacy
              </p>
            </div>
            
            <ImageUploader onImageUploaded={handleImageUploaded} />
            
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center p-4">
                <div className="inline-flex items-center justify-center bg-blue/10 p-3 rounded-full mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"></path>
                    <polyline points="14 2 14 8 20 8"></polyline>
                    <path d="M12 18v-6"></path>
                    <path d="m9 15 3 3 3-3"></path>
                  </svg>
                </div>
                <h3 className="text-lg font-medium mb-2">Easy to Use</h3>
                <p className="text-gray-500 text-sm">Upload your image and edit it in seconds with our intuitive tools</p>
              </div>
              
              <div className="text-center p-4">
                <div className="inline-flex items-center justify-center bg-purple/10 p-3 rounded-full mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-purple" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"></path>
                  </svg>
                </div>
                <h3 className="text-lg font-medium mb-2">100% Private</h3>
                <p className="text-gray-500 text-sm">Your images are processed in your browser and never uploaded to any server</p>
              </div>
              
              <div className="text-center p-4">
                <div className="inline-flex items-center justify-center bg-green-400/10 p-3 rounded-full mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2v4"></path>
                    <path d="M12 18v4"></path>
                    <path d="M4.93 4.93l2.83 2.83"></path>
                    <path d="M16.24 16.24l2.83 2.83"></path>
                    <path d="M2 12h4"></path>
                    <path d="M18 12h4"></path>
                    <path d="M4.93 19.07l2.83-2.83"></path>
                    <path d="M16.24 7.76l2.83-2.83"></path>
                  </svg>
                </div>
                <h3 className="text-lg font-medium mb-2">Completely Free</h3>
                <p className="text-gray-500 text-sm">No watermarks, no limits, and no registration required</p>
              </div>
            </div>
          </div>
        ) : (
          <ImageEditor 
            imageData={imageData} 
            imageFile={imageFile} 
            onReset={handleReset} 
          />
        )}
      </main>
      
      <Footer />
    </div>
  );
};

export default Index;
