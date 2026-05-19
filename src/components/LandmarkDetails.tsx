import React from 'react';
import { motion } from 'motion/react';
import { Info, MapPin, X, ExternalLink, Sparkles } from 'lucide-react';

interface LandmarkResult {
  name: string;
  location: string;
  history: string;
  facts: string[];
  narration: string;
  sources?: { title: string; uri: string }[];
}

interface LandmarkDetailsProps {
  result: LandmarkResult;
  onClose: () => void;
  image: string;
}

export default function LandmarkDetails({ result, onClose, image }: LandmarkDetailsProps) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-50 flex flex-col bg-black/90 backdrop-blur-sm overflow-y-auto"
    >
      {/* Captured Image Background */}
      <div className="relative w-full h-64 md:h-96 shrink-0">
        <img src={image} alt="Captured landmark" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
        
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 p-2 bg-black/40 backdrop-blur-md rounded-full text-white hover:bg-black/60 transition-colors"
          id="close-details"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="absolute bottom-6 left-6 pr-6">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-center gap-2 text-cyan-400 mb-1 text-sm font-medium tracking-wider uppercase">
              <Sparkles className="w-4 h-4" />
              <span>Landmark Identified</span>
            </div>
            <h1 className="text-4xl font-bold text-white mb-1 leading-tight">{result.name}</h1>
            <div className="flex items-center gap-1.5 text-neutral-300">
              <MapPin className="w-4 h-4" />
              <span className="text-sm">{result.location}</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 p-6 md:p-10 max-w-4xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          
          {/* Narration Section - "AR Voice" */}
          <motion.section 
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="space-y-4"
          >
            <div className="flex items-center gap-2 text-neutral-400 text-xs font-bold uppercase tracking-widest">
              <div className="w-2 h-2 bg-cyan-500 rounded-full animate-ping" />
              Narration
            </div>
            <div className="bg-neutral-800/50 rounded-2xl p-6 border border-white/5 relative group">
              <p className="text-lg text-neutral-100 italic leading-relaxed font-serif">
                "{result.narration}"
              </p>
              <div className="absolute -top-3 -right-3 w-10 h-10 bg-cyan-500 rounded-full flex items-center justify-center text-black">
                <Sparkles className="w-5 h-5" />
              </div>
            </div>
          </motion.section>

          {/* History Section */}
          <motion.section 
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="space-y-4"
          >
            <div className="flex items-center gap-2 text-neutral-400 text-xs font-bold uppercase tracking-widest">
              <Info className="w-4 h-4" />
              History
            </div>
            <p className="text-neutral-300 leading-relaxed text-base">
              {result.history}
            </p>
          </motion.section>

          {/* Facts Section */}
          <motion.section 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="md:col-span-2 space-y-6"
          >
            <h2 className="text-xl font-bold text-white border-b border-white/10 pb-3">Fascinating Facts</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {result.facts.map((fact, i) => (
                <div key={i} className="bg-white/5 rounded-xl p-5 border border-white/5 hover:bg-white/10 transition-colors">
                  <div className="text-cyan-400 font-mono text-sm mb-2">0{i + 1}</div>
                  <p className="text-sm text-neutral-300 leading-snug">{fact}</p>
                </div>
              ))}
            </div>
          </motion.section>

          {/* Sources Section */}
          {result.sources && result.sources.length > 0 && (
            <motion.section 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1 }}
              className="md:col-span-2 pt-8"
            >
              <div className="text-xs font-bold text-neutral-500 uppercase tracking-widest mb-4">Sources via Google Search</div>
              <div className="flex flex-wrap gap-4">
                {result.sources.map((source, i) => (
                  <a 
                    key={i}
                    href={source.uri}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-neutral-900 rounded-full text-xs text-neutral-400 hover:text-white border border-white/10 transition-all"
                  >
                    <span>{source.title}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                ))}
              </div>
            </motion.section>
          )}
        </div>
      </div>
      
      {/* Footer Branding */}
      <div className="p-10 text-center border-t border-white/5 text-neutral-600 text-xs tracking-[0.2em] uppercase">
        CityLens AI • Augmented Travel Assistant
      </div>
    </motion.div>
  );
}
