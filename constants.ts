export const SCROLL_SENSITIVITY = 25; // Higher = faster scroll
export const DEAD_ZONE = 0.015; // Movement threshold to ignore jitter
export const ACTIVATION_DELAY = 500; // Ms to hold gesture before activation
export const CAMERA_WIDTH = 320;
export const CAMERA_HEIGHT = 240;

export enum GestureStatus {
  IDLE = 'IDLE',
  DETECTING = 'DETECTING',
  ACTIVE = 'ACTIVE',
  ERROR = 'ERROR'
}

export const SAMPLE_TEXT = `
  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
  Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. 
  Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. 
  Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
`.repeat(20);