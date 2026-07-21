import { create } from 'zustand';

export type ToolType = 'upscale' | 'removeBg' | 'vectorize' | null;
export type ProcessStatus = 'idle' | 'processing' | 'success' | 'error';

interface AppState {
  // Input
  uploadedFile: File | null;
  uploadedUrl: string | null;
  
  // State
  activeTool: ToolType;
  processStatus: ProcessStatus;
  processMessage: string;
  processProgress: number; // 0 to 100
  
  // Output
  resultUrl: string | null;
  resultType: 'image' | 'svg' | null;
  
  // Actions
  setUploadedFile: (file: File | null) => void;
  setActiveTool: (tool: ToolType) => void;
  setProcessStatus: (status: ProcessStatus, message?: string, progress?: number) => void;
  setResult: (url: string | null, type: 'image' | 'svg' | null) => void;
  reset: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  uploadedFile: null,
  uploadedUrl: null,
  activeTool: null,
  processStatus: 'idle',
  processMessage: '',
  processProgress: 0,
  resultUrl: null,
  resultType: null,

  setUploadedFile: (file) => {
    set((state) => {
      // Clean up previous blob URL to avoid memory leaks
      if (state.uploadedUrl) {
        URL.revokeObjectURL(state.uploadedUrl);
      }
      return {
        uploadedFile: file,
        uploadedUrl: file ? URL.createObjectURL(file) : null,
        processStatus: 'idle',
        processProgress: 0,
        resultUrl: null,
        resultType: null,
      };
    });
  },

  setActiveTool: (tool) => set({ activeTool: tool }),

  setProcessStatus: (status, message = '', progress = 0) => 
    set((state) => ({ 
      processStatus: status, 
      processMessage: message,
      processProgress: status === 'processing' && progress ? progress : (status === 'success' ? 100 : state.processProgress)
    })),

  setResult: (url, type) => 
    set({ resultUrl: url, resultType: type, processStatus: 'success', processProgress: 100 }),

  reset: () => {
    set((state) => {
      if (state.uploadedUrl) URL.revokeObjectURL(state.uploadedUrl);
      if (state.resultUrl && state.resultUrl.startsWith('blob:')) URL.revokeObjectURL(state.resultUrl);
      
      return {
        uploadedFile: null,
        uploadedUrl: null,
        activeTool: null,
        processStatus: 'idle',
        processMessage: '',
        resultUrl: null,
        resultType: null,
      };
    });
  }
}));
