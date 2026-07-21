export const processVectorize = async (imageUrl: string, onProgress?: (progress: any) => void) => {
  // Using a simplified vectorizer approach since WASM initialization can be complex
  // In a full production app, you would initialize vtracer/potrace WASM here.
  
  if (onProgress) onProgress(10);
  
  return new Promise<string>((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'Anonymous';
    img.onload = async () => {
      if (onProgress) onProgress(50);
      
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      
      const ctx = canvas.getContext('2d');
      if (!ctx) return reject("Canvas context error");
      
      ctx.drawImage(img, 0, 0);
      
      try {
        if (onProgress) onProgress(60);
        
        // Import dynamically to avoid SSR/Turbopack WASM issues
        const vt = await import('vectortracer');
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        
        const vtracerOptions = {
          debug: false,
          mode: 'spline',
        };
        
        const additionalOptions = {
          invert: false,
          pathFill: undefined,
          backgroundColor: undefined,
          attributes: undefined,
        };
        
        const converter = new vt.BinaryImageConverter(
            imageData,
            vtracerOptions as any,
            additionalOptions as any
        );
        
        let done = false;
        
        const tick = () => {
            done = converter.tick();
            const progress = converter.progress();
            if (onProgress) onProgress(60 + Math.floor((progress / 100) * 30)); // Scale to 60-90%
            
            if (!done) {
                setTimeout(tick, 0);
            } else {
                const svgString = converter.getResult();
                converter.free();
                
                if (onProgress) onProgress(100);
                
                const blob = new Blob([svgString], { type: 'image/svg+xml' });
                resolve(URL.createObjectURL(blob));
            }
        };
        
        converter.init();
        setTimeout(tick, 0);
        
      } catch (err: any) {
        reject(new Error("Gagal melakukan vectorization: " + err.message));
      }
    };
    img.onerror = () => reject(new Error("Gagal memuat gambar."));
    img.src = imageUrl;
  });
};
