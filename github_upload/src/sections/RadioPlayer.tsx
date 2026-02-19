import { useEffect, useRef } from 'react';
import { Play, Pause, Volume2, VolumeX, Headphones } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';

interface RadioPlayerProps {
  isPlaying: boolean;
  volume: number;
  isMuted: boolean;
  currentProgram: string;
  togglePlay: () => void;
  setVolume: (volume: number) => void;
  toggleMute: () => void;
}

// Audio visualizer bars component
function AudioVisualizer({ isPlaying }: { isPlaying: boolean }) {
  const bars = [0.3, 0.5, 0.8, 1, 0.7, 0.4, 0.6, 0.9, 0.5, 0.3, 0.7, 0.4];

  return (
    <div className="flex items-end gap-1 h-12">
      {bars.map((height, index) => (
        <div
          key={index}
          className={`w-1.5 bg-gradient-to-t from-red-600 to-red-400 rounded-full transition-all duration-150 ${isPlaying ? 'animate-pulse' : ''
            }`}
          style={{
            height: isPlaying ? `${height * 100}%` : '20%',
            animationDelay: `${index * 0.1}s`,
            animationDuration: '0.5s',
          }}
        />
      ))}
    </div>
  );
}

export function RadioPlayer({
  isPlaying,
  volume,
  isMuted,
  currentProgram,
  togglePlay,
  setVolume,
  toggleMute,
}: RadioPlayerProps) {
  const programRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Auto-scroll text if too long
    if (programRef.current && currentProgram.length > 25) {
      const element = programRef.current;
      element.style.animation = 'scroll-text 10s linear infinite';
    }
  }, [currentProgram]);

  return (
    <section id="radio" className="relative py-16 bg-gradient-to-b from-[#1a1a2e] to-[#16213e]">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(255,255,255,.1) 35px, rgba(255,255,255,.1) 70px)`
        }} />
      </div>

      <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-10">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-3">
            Escucha nuestra programación
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Sintoniza las 24 horas del día con la mejor música, noticias y entretenimiento
          </p>
        </div>

        {/* Main Player Card */}
        <div className="max-w-3xl mx-auto">
          <div className="relative bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-8 lg:p-12 overflow-hidden">
            {/* Glow Effect */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-red-600/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-600/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

            <div className="relative">
              {/* Top Row - Status and Listeners */}
              <div className="flex items-center gap-2">
                <span className="relative flex h-3 w-3">
                  <span className={`absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75 ${isPlaying ? 'animate-ping' : ''}`}></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                </span>
                <span className="text-red-400 font-semibold text-sm uppercase tracking-wider">
                  {isPlaying ? 'Al Aire' : 'En Pausa'}
                </span>
              </div>

              {/* Center - Play Button and Visualizer */}
              <div className="flex items-center justify-center gap-8 mb-8">
                <div className="hidden sm:block">
                  <AudioVisualizer isPlaying={isPlaying} />
                </div>

                <button
                  onClick={togglePlay}
                  className="relative group"
                >
                  <div className="absolute inset-0 bg-red-600 rounded-full blur-xl opacity-50 group-hover:opacity-75 transition-opacity" />
                  <div className="relative w-24 h-24 lg:w-32 lg:h-32 bg-gradient-to-br from-red-500 to-red-700 rounded-full flex items-center justify-center shadow-2xl transform transition-transform group-hover:scale-105 group-active:scale-95">
                    {isPlaying ? (
                      <Pause className="w-10 h-10 lg:w-14 lg:h-14 text-white" />
                    ) : (
                      <Play className="w-10 h-10 lg:w-14 lg:h-14 text-white ml-1" />
                    )}
                  </div>
                </button>

                <div className="hidden sm:block">
                  <AudioVisualizer isPlaying={isPlaying} />
                </div>
              </div>

              {/* Program Info */}
              <div className="text-center mb-8">
                <div className="flex items-center justify-center gap-2 text-gray-400 mb-2">
                  <Headphones className="w-4 h-4" />
                  <span className="text-sm uppercase tracking-wider">Ahora suena</span>
                </div>
              </div>

              {/* Volume Control */}
              <div className="flex items-center justify-center gap-4 max-w-md mx-auto">
                <button
                  onClick={toggleMute}
                  className="p-2 text-gray-400 hover:text-white transition-colors"
                >
                  {isMuted || volume === 0 ? (
                    <VolumeX className="w-5 h-5" />
                  ) : (
                    <Volume2 className="w-5 h-5" />
                  )}
                </button>
                <div className="flex-1">
                  <Slider
                    value={[isMuted ? 0 : volume]}
                    onValueChange={(value) => setVolume(value[0])}
                    max={100}
                    step={1}
                    className="w-full"
                  />
                </div>
                <span className="text-gray-400 text-sm w-10 text-right">
                  {isMuted ? 0 : volume}%
                </span>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex flex-wrap justify-center gap-3 mt-6">
            <Button variant="outline" className="border-white/20 text-white hover:bg-white/10">
              Contactar
            </Button>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes scroll-text {
          0%, 20% { transform: translateX(0); }
          80%, 100% { transform: translateX(-50%); }
        }
      `}</style>
    </section >
  );
}
