export interface Landmark {
  x: number;
  y: number;
  z: number;
}

export interface NormalizedLandmarkList extends Array<Landmark> {}

export interface Results {
  multiHandLandmarks: NormalizedLandmarkList[];
  image: HTMLVideoElement;
}

// MediaPipe Global Types injected via CDN
export interface HandsOptions {
  maxNumHands?: number;
  modelComplexity?: number;
  minDetectionConfidence?: number;
  minTrackingConfidence?: number;
}

export interface Hands {
  setOptions(options: HandsOptions): void;
  onResults(callback: (results: Results) => void): void;
  send(input: { image: HTMLVideoElement | HTMLCanvasElement }): Promise<void>;
  close(): void;
}

export interface CameraOptions {
  onFrame: () => Promise<void>;
  width: number;
  height: number;
}

export interface Camera {
  start(): Promise<void>;
  stop(): void;
}

declare global {
  interface Window {
    Hands: new (config: { locateFile: (file: string) => string }) => Hands;
    Camera: new (element: HTMLVideoElement, options: CameraOptions) => Camera;
    drawConnectors: (ctx: CanvasRenderingContext2D, landmarks: NormalizedLandmarkList, connections: any, style?: any) => void;
    drawLandmarks: (ctx: CanvasRenderingContext2D, landmarks: NormalizedLandmarkList, style?: any) => void;
    HAND_CONNECTIONS: any;
  }
}