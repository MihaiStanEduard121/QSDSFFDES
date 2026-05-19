import React, { useRef, useState, useEffect } from 'react';
import { Camera, RefreshCcw, CameraOff } from 'lucide-react';
import { motion } from 'motion/react';

interface CameraViewProps {
  onCapture: (base64Image: string) => void;
  isProcessing: boolean;
}

export default function CameraView({ onCapture, isProcessing }: CameraViewProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    startCamera();
    return () => stopCamera();
  }, []);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' } 
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setHasPermission(true);
        setIsActive(true);
      }
    } catch (err) {
      console.error("Camera access error:", err);
      setHasPermission(false);
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
    }
    setIsActive(false);
  };

  const capture = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
        onCapture(dataUrl);
      }
    }
  };

  if (hasPermission === false) {
    return (
      <div className="flex flex-col items-center justify-center h-full bg-neutral-900 text-white p-6 text-center">
        <CameraOff className="w-16 h-16 mb-4 text-neutral-500" />
        <h2 className="text-xl font-bold mb-2">Camera Access Denied</h2>
        <p className="text-neutral-400 mb-6">We need camera access to recognize landmarks. Please enable it in your browser settings.</p>
        <button 
          onClick={startCamera}
          className="px-6 py-3 bg-white text-black rounded-full font-medium hover:bg-neutral-200 transition-colors"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full bg-black overflow-hidden flex flex-col">
      <video
        ref={videoRef}
        autoPlay
        playsInline
        className="w-full h-full object-cover"
        id="camera-stream"
      />
      
      {/* Scanning Overlay Effect */}
      {isProcessing && (
        <motion.div 
          initial={{ top: '0%' }}
          animate={{ top: '100%' }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="absolute inset-x-0 h-1 bg-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.8)] z-10"
        />
      )}

      {/* Frame UI */}
      <div className="absolute inset-0 border-[20px] border-black/40 pointer-events-none">
        <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-white"></div>
        <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-white"></div>
        <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-white"></div>
        <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-white"></div>
      </div>

      {/* Controls */}
      <div className="absolute bottom-12 inset-x-0 flex justify-center items-center gap-8 px-6">
        <button
          onClick={startCamera}
          className="p-4 bg-white/10 backdrop-blur-md rounded-full text-white border border-white/20 hover:bg-white/20 transition-all"
          title="Restart Camera"
          id="restart-camera"
        >
          <RefreshCcw className="w-6 h-6" />
        </button>

        <button
          onClick={capture}
          disabled={isProcessing || !isActive}
          className={`relative group ${isProcessing ? 'opacity-50 cursor-not-allowed' : ''}`}
          id="capture-button"
        >
          <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center p-1 transition-transform active:scale-95">
            <div className="w-full h-full border-4 border-black/10 rounded-full flex items-center justify-center">
              <Camera className="w-8 h-8 text-neutral-900" />
            </div>
          </div>
          <div className="absolute inset-0 rounded-full border-4 border-white animate-pulse group-hover:scale-110 transition-transform -z-10 opacity-30"></div>
        </button>

        <div className="w-14"></div> {/* Spacer to center the capture button */}
      </div>

      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
}
