/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState, useRef, useCallback } from 'react';
import confetti from 'canvas-confetti';
import { motion, AnimatePresence } from 'motion/react';
import { Volume2, VolumeX, Share2, Moon, Star, Sparkles } from 'lucide-react';

// --- Components ---

const VibrantBackground = () => {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none bg-[#030303]">
      {/* Stars */}
      {[...Array(120)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-white rounded-full opacity-20"
          initial={{ 
            x: Math.random() * 100 + '%', 
            y: Math.random() * 100 + '%',
            scale: Math.random() * 0.5 + 0.5
          }}
          animate={{ 
            opacity: [0.2, 0.8, 0.2],
            scale: [1, 1.3, 1]
          }}
          transition={{ 
            duration: Math.random() * 3 + 2, 
            repeat: Infinity,
            delay: Math.random() * 5 
          }}
        />
      ))}
      
      {/* Animated Colorful Glows */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          x: ['-10%', '10%', '-10%'],
          y: ['-10%', '10%', '-10%'],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        className="absolute top-0 left-0 w-[600px] h-[600px] bg-emerald-500/20 blur-[150px] rounded-full" 
      />
      <motion.div 
        animate={{ 
          scale: [1.2, 1, 1.2],
          x: ['10%', '-10%', '10%'],
          y: ['10%', '-10%', '10%'],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-violet-600/20 blur-[150px] rounded-full" 
      />
      <motion.div 
        animate={{ 
          opacity: [0.1, 0.3, 0.1],
        }}
        transition={{ duration: 10, repeat: Infinity }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-amber-400/10 blur-[180px] rounded-full" 
      />
    </div>
  );
};

const TypingText = ({ text, delay = 0.05, className = "" }: { text: string, delay?: number, className?: string }) => {
  const letters = Array.from(text);
  
  return (
    <div className={className}>
      {letters.map((char, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.2,
            delay: i * delay,
            ease: "easeOut"
          }}
        >
          {char}
        </motion.span>
      ))}
    </div>
  );
};

export default function App() {
  const [isMuted, setIsMuted] = useState(true);
  const [userName, setUserName] = useState<string | null>(null);
  const [showDev, setShowDev] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Vibrant Fireworks logic
  const triggerFireworks = useCallback(() => {
    const duration = 6 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 45, spread: 360, ticks: 100, zIndex: 50 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 60 * (timeLeft / duration);
      const colors = ['#10b981', '#8b5cf6', '#f59e0b', '#ef4444', '#ffffff'];
      
      confetti({ 
        ...defaults, 
        particleCount, 
        colors,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } 
      });
      confetti({ 
        ...defaults, 
        particleCount, 
        colors,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } 
      });
    }, 300);
  }, []);

  useEffect(() => {
    // Get name from URL
    const params = new URLSearchParams(window.location.search);
    const name = params.get('name');
    if (name) setUserName(name);

    // Initial fireworks
    triggerFireworks();

    // Continuous vibrant confetti
    const end = Date.now() + (1000 * 60 * 60); // 1 hour
    const colors = ['#10b981', '#8b5cf6', '#f59e0b', '#ffffff', '#ec4899'];

    (function frame() {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 60,
        origin: { x: 0, y: 0.6 },
        colors: colors,
        zIndex: 10
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 60,
        origin: { x: 1, y: 0.6 },
        colors: colors,
        zIndex: 10
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    }());
  }, [triggerFireworks]);

  const toggleMute = () => {
    if (audioRef.current) {
      if (isMuted) {
        audioRef.current.play().catch(e => console.log("Audio play blocked", e));
      } else {
        audioRef.current.pause();
      }
      setIsMuted(!isMuted);
    }
  };

  const shareOnWhatsApp = () => {
    const message = encodeURIComponent("Aïd Moubarak à toute l'équipe Albav ❤️ à tous ainsi qu'à vos familles et vos proches ! Regardez la surprise ici : " + window.location.href);
    window.open(`https://wa.me/?text=${message}`, '_blank');
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center text-white font-sans selection:bg-emerald-500/30 overflow-hidden">
      <VibrantBackground />

      {/* Audio Element (Hidden) */}
      <audio 
        ref={audioRef}
        loop
        src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" // Soft ambient track
      />

      {/* Top Controls */}
      <div className="fixed top-6 right-6 z-50 flex gap-4">
        <button 
          onClick={toggleMute}
          className="p-3 rounded-full bg-white/5 border border-white/10 backdrop-blur-md hover:bg-white/10 transition-all active:scale-95 text-emerald-400"
          title={isMuted ? "Activer le son" : "Couper le son"}
        >
          {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
        </button>
      </div>

      {/* Main Content */}
      <main className="relative z-10 flex flex-col items-center text-center px-6 max-w-3xl w-full">
        
        {/* Company Logo */}
        <motion.div 
          initial={{ scale: 0, opacity: 0, rotate: -15 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.2 }}
          className="mb-10 relative"
        >
          <div className="w-28 h-28 md:w-36 md:h-36 bg-gradient-to-br from-emerald-400/30 to-violet-500/30 rounded-[2.5rem] border border-white/20 flex items-center justify-center backdrop-blur-2xl shadow-[0_0_60px_rgba(16,185,129,0.3)] overflow-hidden p-4">
            {/* Replace the src with your actual company logo URL */}
            <img 
              src="https://picsum.photos/seed/albav-logo/300/300" 
              alt="Albav Logo" 
              className="w-full h-full object-contain drop-shadow-lg"
              referrerPolicy="no-referrer"
            />
            <Sparkles className="absolute -top-3 -right-3 text-amber-300 w-8 h-8 animate-pulse z-20" />
          </div>
          <motion.div 
            animate={{ 
              scale: [1, 1.2, 1], 
              opacity: [0.4, 0.7, 0.4],
              rotate: [0, 90, 180, 270, 360]
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 via-violet-500/20 to-amber-500/20 blur-3xl -z-10 rounded-full"
          />
        </motion.div>

        {/* Greetings */}
        <div className="space-y-6 mb-12">
          <AnimatePresence mode="wait">
            {userName && (
              <motion.h2 
                key="personalized"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="text-2xl md:text-4xl font-medium bg-gradient-to-r from-emerald-300 to-amber-200 bg-clip-text text-transparent drop-shadow-sm"
              >
                Aïd Moubarak {userName} ❤️
              </motion.h2>
            )}
          </AnimatePresence>

          <TypingText 
            text="Aïd Moubarak à toute l'équipe Albav ❤️"
            className="text-4xl md:text-6xl font-black tracking-tight leading-tight bg-gradient-to-b from-white to-white/70 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(255,255,255,0.4)]"
            delay={0.06}
          />
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 2.8, duration: 1 }}
            className="space-y-2"
          >
            <p className="text-xl md:text-2xl text-emerald-300/90 font-medium">
              à tous ainsi qu'à vos familles et vos proches
            </p>
            <p className="text-lg md:text-xl text-white/60 font-light italic">
              Que cette fête vous apporte joie, santé et succès
            </p>
          </motion.div>
        </div>

        {/* Action Button */}
        <motion.button
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 4, type: "spring" }}
          onClick={shareOnWhatsApp}
          className="group relative flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white rounded-full font-bold text-lg transition-all shadow-[0_10px_40px_rgba(16,185,129,0.4)] hover:shadow-[0_15px_50px_rgba(16,185,129,0.6)] active:scale-95"
        >
          <Share2 size={24} className="group-hover:rotate-12 transition-transform" />
          <span>Envoyer mes vœux</span>
          
          {/* Button Glow */}
          <div className="absolute inset-0 rounded-full bg-emerald-400/30 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
        </motion.button>
      </main>

      {/* Footer & Developer Info */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-30 w-full">
        <footer className="text-white/20 text-[10px] font-mono tracking-[0.3em] uppercase">
          Albav Team • Célébration 2026
        </footer>
        
        <div className="relative flex flex-col items-center">
          <button 
            onClick={() => setShowDev(!showDev)}
            className="group flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 hover:border-emerald-500/30 transition-all text-white/40 hover:text-emerald-400 text-[9px] font-mono uppercase tracking-widest active:scale-95"
          >
            <span className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse" />
            {showDev ? "Masquer" : "Voir Développeur"}
          </button>

          <AnimatePresence>
            {showDev && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                className="absolute bottom-full mb-4 px-6 py-3 rounded-2xl bg-black/80 border border-emerald-500/30 backdrop-blur-xl text-center shadow-[0_0_30px_rgba(16,185,129,0.2)] min-w-[240px]"
              >
                <p className="text-emerald-400 font-bold text-sm mb-1 tracking-tight">Kaddeche Rami</p>
                <a 
                  href="tel:0778015995" 
                  className="text-white/80 text-xs font-mono hover:text-white transition-colors"
                >
                  07.78.01.59.95
                </a>
                <div className="mt-2 text-[8px] text-white/30 uppercase tracking-tighter">
                  Disponible pour vos projets web
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="fixed top-0 left-0 w-full h-40 bg-gradient-to-b from-black/60 to-transparent pointer-events-none z-20" />
      <div className="fixed bottom-0 left-0 w-full h-40 bg-gradient-to-t from-black/60 to-transparent pointer-events-none z-20" />
    </div>
  );
}
