export const resizeImage = async (
  imageUrl: string,
  maxDimension: number = 1024
): Promise<{ url: string; originalWidth: number; originalHeight: number; resized: boolean }> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'Anonymous';
    
    img.onload = () => {
      const { width, height } = img;
      
      if (width <= maxDimension && height <= maxDimension) {
        // No need to resize
        resolve({ url: imageUrl, originalWidth: width, originalHeight: height, resized: false });
        return;
      }
      
      let newWidth = width;
      let newHeight = height;
      
      if (width > height) {
        newWidth = maxDimension;
        newHeight = Math.round((height / width) * maxDimension);
      } else {
        newHeight = maxDimension;
        newWidth = Math.round((width / height) * maxDimension);
      }
      
      const canvas = document.createElement('canvas');
      canvas.width = newWidth;
      canvas.height = newHeight;
      
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        reject(new Error("Could not get canvas context for resizing"));
        return;
      }
      
      ctx.drawImage(img, 0, 0, newWidth, newHeight);
      
      const resizedUrl = canvas.toDataURL('image/png');
      resolve({ url: resizedUrl, originalWidth: width, originalHeight: height, resized: true });
    };
    
    img.onerror = () => reject(new Error("Failed to load image for resizing"));
    img.src = imageUrl;
  });
};
