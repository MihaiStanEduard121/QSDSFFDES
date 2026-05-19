/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import CameraView from './components/CameraView';
import LandmarkDetails from './components/LandmarkDetails';
import { Camera, MapPin, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface LandmarkResult {
  name: string;
  location: string;
  history: string;
  facts: string[];
  narration: string;
  sources?: { title: string; uri: string }[];
}

export default function App() {
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [result, setResult] = useState<LandmarkResult | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCapture = async (image: string) => {
    setCapturedImage(image);
    setIsProcessing(true);
    setError(null);

    try {
      const response = await fetch('/api/recognize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ image }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to identify landmark');
      }

      const data = await response.json();
      setResult(data);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Something went wrong. Please try again.');
      setCapturedImage(null);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleClose = () => {
    setResult(null);
    setCapturedImage(null);
    setError(null);
  };

  return (
    <main className="h-[100vh] w-full bg-black text-white font-sans overflow-hidden">
      <AnimatePresence mode="wait">
        {!capturedImage && !result && (
          <motion.div 
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative h-full w-full"
          >
            {/* Background Camera View (Lower Opacity) */}
            <div className="absolute inset-0 opacity-40 grayscale-[0.5]">
              <CameraView onCapture={() => {}} isProcessing={false} />
            </div>

            {/* Content Overlay */}
            <div className="absolute inset-0 flex flex-col items-center justify-center p-8 bg-gradient-to-b from-black/60 via-transparent to-black/80">
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-center space-y-6 max-w-md"
              >
                <div className="inline-flex p-4 rounded-3xl bg-cyan-500/20 border border-cyan-500/30 text-cyan-400 mb-4">
                  <MapPin className="w-10 h-10" />
                </div>
                <h1 className="text-5xl font-extrabold tracking-tight">CityLens AI</h1>
                <p className="text-neutral-400 text-lg leading-relaxed">
                  Discover the soul of the city. Point your camera at a landmark and uncover its hidden stories.
                </p>
                <div className="pt-8">
                  <div className="flex flex-col items-center gap-3">
                    <p className="text-xs uppercase tracking-[0.3em] font-bold text-neutral-500">Ready to explore?</p>
                    <button 
                      onClick={() => setCapturedImage(null)} // This just triggers re-render to clear any stale state
                      className="group relative flex items-center gap-3 px-8 py-4 bg-white text-black rounded-full font-bold text-lg hover:bg-cyan-50 transition-all active:scale-95"
                    >
                      <Camera className="w-6 h-6" />
                      <span>Start Scanning</span>
                      <div className="absolute inset-0 rounded-full border-2 border-white group-hover:scale-110 opacity-0 group-hover:opacity-100 transition-all"></div>
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
            
            {/* Branding */}
            <div className="absolute top-8 left-8 flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-black font-bold">C</div>
              <span className="font-bold tracking-wider text-sm">CityLens</span>
            </div>
          </motion.div>
        )}

        {(capturedImage || isProcessing) && !result && (
          <motion.div 
            key="camera"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative h-full w-full"
          >
            <CameraView onCapture={handleCapture} isProcessing={isProcessing} />
            
            {isProcessing && (
              <div className="absolute inset-0 bg-black/40 backdrop-blur-sm flex flex-col items-center justify-center z-20">
                <div className="p-8 bg-neutral-900 rounded-3xl border border-white/10 shadow-2xl flex flex-col items-center max-w-xs text-center">
                  <div className="relative mb-6">
                    <Search className="w-12 h-12 text-cyan-400 animate-pulse" />
                    <div className="absolute inset-0 border-2 border-cyan-400 rounded-full animate-ping opacity-30"></div>
                  </div>
                  <h3 className="text-xl font-bold mb-2">Analyzing Landmark...</h3>
                  <p className="text-neutral-500 text-sm">Consulting historical archives and search data.</p>
                </div>
              </div>
            )}

            {error && (
              <div className="absolute top-10 inset-x-6 z-30">
                <motion.div 
                  initial={{ y: -20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  className="bg-red-500/90 text-white p-4 rounded-xl shadow-lg flex items-center justify-between"
                >
                  <span className="text-sm font-medium">{error}</span>
                  <button onClick={() => setError(null)} className="p-1">
                    <X className="w-4 h-4" />
                  </button>
                </motion.div>
              </div>
            )}
          </motion.div>
        )}

        {result && capturedImage && (
          <motion.div
            key="details"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50"
          >
            <LandmarkDetails 
              result={result} 
              image={capturedImage}
              onClose={handleClose} 
            />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

function X({ className }: { className?: string }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <path d="M18 6 6 18"/><path d="m6 6 12 12"/>
    </svg>
  );
}
