import type { EditorView } from "@codemirror/view";

export interface FastExternalEmbedSettings {
  showHeader: boolean;
  pdfDefaultHeight: string;
  iframeDefaultHeight: string;
  enableLivePreview: boolean;
}

export interface CodeMirrorEditorHost {
  cm?: EditorView;
}

export interface ElectronRemoteModule {
  shell: {
    openPath: (path: string) => Promise<string>;
    showItemInFolder: (path: string) => void;
  };
}

export interface ExtendedWindow extends Window {
  require?: (moduleName: string) => unknown;
}

export interface PdfViewport {
  width: number;
  height: number;
}

export interface PdfRenderTask {
  promise: Promise<void>;
  cancel: () => void;
}

export interface PdfPageProxy {
  getViewport: (options: { scale: number }) => PdfViewport;
  render: (params: {
    canvasContext: CanvasRenderingContext2D;
    viewport: PdfViewport;
    background?: string;
  }) => PdfRenderTask;
  cleanup?: () => void;
}

export interface PdfDocumentProxy {
  numPages: number;
  getPage: (pageNumber: number) => Promise<PdfPageProxy>;
  destroy?: () => Promise<void>;
}

export interface PdfLoadingTask {
  promise: Promise<PdfDocumentProxy>;
  destroy?: () => Promise<void>;
}

export interface PdfJsLib {
  getDocument: (params: Record<string, unknown>) => PdfLoadingTask;
}
