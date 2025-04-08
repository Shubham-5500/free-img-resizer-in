const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="w-full py-6 mt-10 bg-gray-50 dark:bg-gray-800">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <span className="font-bold bg-gradient-to-r from-blue to-purple bg-clip-text text-transparent">
              Free Img Resizer
            </span>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Simple, fast, and free image editing tools
            </p>
          </div>
          
          <div className="flex flex-col md:flex-row gap-4 md:gap-8">
            <div>
              <h3 className="font-medium mb-2 text-sm">Tools</h3>
              <ul className="text-xs text-gray-600 dark:text-gray-300 space-y-1">
                <li>Resize Images</li>
                <li>Crop Images</li>
                <li>Convert Format</li>
                <li>Compress Images</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-medium mb-2 text-sm">Privacy</h3>
              <p className="text-xs text-gray-600 dark:text-gray-300">
                Your images are processed in your browser<br/>
                and never uploaded to our servers.
              </p>
            </div>
          </div>
        </div>
        
        <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700 text-center text-xs text-gray-500 dark:text-gray-400">
          © {currentYear} Free Img Resizer. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
