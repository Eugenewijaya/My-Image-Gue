let worker: Worker | null = null;

const getWorker = () => {
  if (!worker) {
    worker = new Worker(new URL('../workers/ai.worker.ts', import.meta.url), {
      type: 'module'
    });
  }
  return worker;
};

export const initRemoveBgModel = async (onProgress?: (progress: any) => void) => {
  return new Promise<void>((resolve, reject) => {
    const aiWorker = getWorker();
    
    const messageHandler = (e: MessageEvent) => {
      const { type, data, error } = e.data;
      if (type === 'ready') {
        aiWorker.removeEventListener('message', messageHandler);
        resolve();
      } else if (type === 'progress' && onProgress) {
        onProgress(data);
      } else if (type === 'error') {
        aiWorker.removeEventListener('message', messageHandler);
        reject(new Error(error));
      }
    };
    
    aiWorker.addEventListener('message', messageHandler);
    aiWorker.postMessage({ type: 'init', modelType: 'removeBg' });
  });
};

export const processRemoveBg = async (imageUrl: string, onProgress?: (progress: any) => void) => {
  return new Promise<string>((resolve, reject) => {
    const aiWorker = getWorker();
    
    const messageHandler = (e: MessageEvent) => {
      const { type, data, resultUrl, error } = e.data;
      if (type === 'complete') {
        aiWorker.removeEventListener('message', messageHandler);
        resolve(resultUrl);
      } else if (type === 'progress' && onProgress) {
        onProgress(data);
      } else if (type === 'error') {
        aiWorker.removeEventListener('message', messageHandler);
        reject(new Error(error));
      }
    };
    
    const errorHandler = (e: ErrorEvent) => {
      aiWorker.removeEventListener('message', messageHandler);
      aiWorker.removeEventListener('error', errorHandler);
      reject(new Error("Worker crash atau gagal memproses gambar. Coba lagi."));
    };
    
    aiWorker.addEventListener('message', messageHandler);
    aiWorker.addEventListener('error', errorHandler);
    aiWorker.postMessage({ type: 'process', modelType: 'removeBg', imageUrl });
  });
};

