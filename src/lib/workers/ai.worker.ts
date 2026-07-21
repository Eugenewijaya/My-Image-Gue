import { env, AutoModel, AutoProcessor, RawImage } from '@xenova/transformers';

env.allowLocalModels = false;
env.useBrowserCache = true;
env.backends.onnx.wasm.wasmPaths = 'https://cdn.jsdelivr.net/npm/onnxruntime-web@1.14.0/dist/';

const models: Record<string, { model: any; processor: any }> = {
  upscale: { model: null, processor: null },
  removeBg: { model: null, processor: null }
};

const getModelConfig = (type: string) => {
  if (type === 'upscale') return 'Xenova/swin2SR-classical-sr-x2-64';
  if (type === 'removeBg') return 'Xenova/modnet';
  throw new Error('Unknown model type');
};

const initModel = async (type: string, onProgress: (progress: any) => void) => {
  if (models[type].model && models[type].processor) return;
  
  const modelId = getModelConfig(type);
  
  models[type].processor = await AutoProcessor.from_pretrained(modelId, {
    progress_callback: onProgress,
  });
  models[type].model = await AutoModel.from_pretrained(modelId, {
    progress_callback: onProgress,
  });
};

const processUpscale = async (imageUrl: string, type: string) => {
  const { model, processor } = models[type];
  const image = await RawImage.fromURL(imageUrl);
  const inputs = await processor(image);
  
  self.postMessage({ type: 'progress', data: { status: 'inferencing' } });
  
  const outputs = await model(inputs);
  const outputTensor = outputs.reconstruction;
  
  const width = outputTensor.dims[3];
  const height = outputTensor.dims[2];
  
  // Use OffscreenCanvas in Web Worker
  const canvas = new OffscreenCanvas(width, height);
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error("Could not get offscreen canvas context");
  
  const data = outputTensor.data;
  const imageData = ctx.createImageData(width, height);
  const imgDataArr = imageData.data;
  
  const stride = width * height;
  
  for (let i = 0; i < stride; i++) {
    const r = Math.max(0, Math.min(255, data[i] * 255));
    const g = Math.max(0, Math.min(255, data[i + stride] * 255));
    const b = Math.max(0, Math.min(255, data[i + stride * 2] * 255));
    
    const idx = i * 4;
    imgDataArr[idx] = r;
    imgDataArr[idx + 1] = g;
    imgDataArr[idx + 2] = b;
    imgDataArr[idx + 3] = 255;
  }
  
  ctx.putImageData(imageData, 0, 0);
  const blob = await canvas.convertToBlob({ type: 'image/png' });
  return URL.createObjectURL(blob);
};

const processRemoveBg = async (imageUrl: string, type: string) => {
  const { model, processor } = models[type];
  const image = await RawImage.fromURL(imageUrl);
  const inputs = await processor(image);
  
  self.postMessage({ type: 'progress', data: { status: 'inferencing' } });
  
  const outputs = await model(inputs);
  const outputTensor = outputs.alphas || outputs.logits || outputs[Object.keys(outputs)[0]];
  
  const canvas = new OffscreenCanvas(image.width, image.height);
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error("Could not get offscreen canvas context");
  
  // Draw original image using fetch and createPattern/drawImage
  const response = await fetch(imageUrl);
  const imgBlob = await response.blob();
  const imgBitmap = await createImageBitmap(imgBlob);
  
  ctx.drawImage(imgBitmap, 0, 0, canvas.width, canvas.height);
  
  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const imgDataArr = imageData.data;
  
  const maskData = outputTensor.data;
  const maskHeight = outputTensor.dims[outputTensor.dims.length - 2];
  const maskWidth = outputTensor.dims[outputTensor.dims.length - 1];
  
  for (let y = 0; y < canvas.height; y++) {
    for (let x = 0; x < canvas.width; x++) {
      const maskY = Math.floor((y / canvas.height) * maskHeight);
      const maskX = Math.floor((x / canvas.width) * maskWidth);
      const maskIdx = maskY * maskWidth + maskX;
      
      const alpha = maskData[maskIdx];
      const idx = (y * canvas.width + x) * 4;
      imgDataArr[idx + 3] = alpha * 255;
    }
  }
  
  ctx.putImageData(imageData, 0, 0);
  const blob = await canvas.convertToBlob({ type: 'image/png' });
  return URL.createObjectURL(blob);
};

self.addEventListener('message', async (event) => {
  const { type, modelType, imageUrl } = event.data;
  
  const sendProgress = (progress: any) => {
    self.postMessage({ type: 'progress', data: progress });
  };
  
  try {
    if (type === 'init') {
      await initModel(modelType, sendProgress);
      self.postMessage({ type: 'ready' });
    } else if (type === 'process') {
      await initModel(modelType, sendProgress);
      
      let resultUrl = '';
      if (modelType === 'upscale') {
        resultUrl = await processUpscale(imageUrl, modelType);
      } else if (modelType === 'removeBg') {
        resultUrl = await processRemoveBg(imageUrl, modelType);
      }
      
      self.postMessage({ type: 'complete', resultUrl });
    }
  } catch (error: any) {
    self.postMessage({ type: 'error', error: error.message });
  }
});
