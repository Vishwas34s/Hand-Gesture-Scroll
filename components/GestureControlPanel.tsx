import React, { useEffect, useRef, useState, useCallback } from 'react';
import { GestureStatus, CAMERA_WIDTH, CAMERA_HEIGHT, SCROLL_SENSITIVITY, DEAD_ZONE } from '../constants';

interface GestureControlPanelProps {
  onStatusChange: (status: GestureStatus) => void;
}

const GestureControlPanel: React.FC<GestureControlPanelProps> = ({ onStatusChange }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isCameraRunning, setIsCameraRunning] = useState(false);
  const previousYRef = useRef<number | null>(null);
  
  const [debugInfo, setDebugInfo] = useState<string>("Ready");

  const isTwoFingerScrollGesture = (landmarks: any[]): boolean => {
    const indexTip = landmarks[8];
    const indexPip = landmarks[6];
    const middleTip = landmarks[12];
    const middlePip = landmarks[10];
    const ringTip = landmarks[16];
    const ringPip = landmarks[14];
    const pinkyTip = landmarks[20];
    const pinkyPip = landmarks[18];

    const fingersUp = indexTip.y < indexPip.y && middleTip.y < middlePip.y;
    const othersDown = ringTip.y > ringPip.y && pinkyTip.y > pinkyPip.y;

    return fingersUp && othersDown;
  };

  const handleScroll = useCallback((currentY: number) => {
    if (previousYRef.current !== null) {
      const delta = currentY - previousYRef.current;

      if (Math.abs(delta) > DEAD_ZONE) {
        // Calculate scroll amount
        // We assume a generic viewport height multiplier since we can't see the parent's height easily from iframe
        const scrollAmount = delta * SCROLL_SENSITIVITY * 800; 

        // Check if we are inside an iframe (Extension mode)
        if (window.self !== window.top) {
          window.parent.postMessage({
            type: 'SCROLL_COMMAND',
            amount: scrollAmount
          }, '*');
        } else {
          // Fallback for local testing (Demo mode)
          window.scrollBy({ top: scrollAmount, behavior: 'auto' });
        }
        
        setDebugInfo(`Scroll: ${scrollAmount > 0 ? 'Down' : 'Up'}`);
      } else {
        setDebugInfo("Steady");
      }
    }
    previousYRef.current = currentY;
  }, []);

  const onResults = useCallback((results: any) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    ctx.save();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Only draw the image if needed, or keep it transparent to see just landmarks?
    // For the widget, seeing the video is helpful for positioning.
    ctx.drawImage(results.image, 0, 0, canvas.width, canvas.height);

    if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
      const landmarks = results.multiHandLandmarks[0];

      if (window.drawConnectors && window.drawLandmarks) {
        window.drawConnectors(ctx, landmarks, window.HAND_CONNECTIONS, { color: '#00FF00', lineWidth: 2 });
        window.drawLandmarks(ctx, landmarks, { color: '#FF0000', lineWidth: 1 });
      }

      if (isTwoFingerScrollGesture(landmarks)) {
        onStatusChange(GestureStatus.ACTIVE);
        const avgY = (landmarks[8].y + landmarks[12].y) / 2;
        handleScroll(avgY);
      } else {
        onStatusChange(GestureStatus.DETECTING);
        setDebugInfo("No Gesture");
        previousYRef.current = null;
      }
    } else {
      onStatusChange(GestureStatus.IDLE);
      setDebugInfo("No Hands");
      previousYRef.current = null;
    }
    ctx.restore();
  }, [handleScroll, onStatusChange]);

  useEffect(() => {
    let camera: any = null;
    let hands: any = null;

    const initMediaPipe = async () => {
      if (!videoRef.current || !canvasRef.current) return;

      try {
        hands = new window.Hands({
          locateFile: (file: string) => {
            return `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`;
          }
        });

        hands.setOptions({
          maxNumHands: 1,
          modelComplexity: 0, // Use 0 for faster performance in extension
          minDetectionConfidence: 0.5,
          minTrackingConfidence: 0.5
        });

        hands.onResults(onResults);

        if (videoRef.current) {
          camera = new window.Camera(videoRef.current, {
            onFrame: async () => {
              if (videoRef.current && hands) {
                await hands.send({ image: videoRef.current });
              }
            },
            width: CAMERA_WIDTH,
            height: CAMERA_HEIGHT
          });
          
          await camera.start();
          setIsCameraRunning(true);
        }
      } catch (error) {
        console.error("Failed to initialize MediaPipe", error);
        onStatusChange(GestureStatus.ERROR);
      }
    };

    initMediaPipe();

    return () => {
      if (camera) camera.stop();
      if (hands) hands.close();
    };
  }, [onResults, onStatusChange]);

  return (
    <div className="relative rounded-xl overflow-hidden border-2 border-indigo-500 shadow-2xl bg-gray-900">
      <video
        ref={videoRef}
        className="absolute top-0 left-0 w-full h-full object-cover"
        style={{ display: 'none' }} 
        playsInline
      />
      <canvas
        ref={canvasRef}
        width={CAMERA_WIDTH}
        height={CAMERA_HEIGHT}
        className="w-full h-full block transform -scale-x-100"
      />
      
      <div className="absolute top-2 left-2 bg-black/50 text-white text-[10px] px-2 py-1 rounded font-mono">
        {debugInfo}
      </div>
    </div>
  );
};

export default GestureControlPanel;