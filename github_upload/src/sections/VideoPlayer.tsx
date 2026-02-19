import { useState, useRef, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX, Maximize, Minimize, Radio, Calendar, Clock, User } from 'lucide-react';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';

interface Program {
  id: string;
  name: string;
  host: string;
  time: string;
  description: string;
  isLive?: boolean;
}

const upcomingPrograms: Program[] = [
  {
    id: '1',
    name: 'Noticiero Matutino',
    host: 'Carlos Rodríguez',
    time: '06:00 - 09:00',
    description: 'Las noticias más importantes para comenzar tu día',
    isLive: true,
  },
  {
    id: '2',
    name: 'Deportes al Día',
    host: 'Ana Martínez',
    time: '09:00 - 11:00',
    description: 'Toda la información deportiva del momento',
  },
  {
    id: '3',
    name: 'Música y Entretenimiento',
    host: 'Pedro Sánchez',
    time: '11:00 - 14:00',
    description: 'Lo mejor de la música y el entretenimiento',
  },
  {
    id: '4',
    name: 'Noticiero de la Tarde',
    host: 'Laura Gómez',
    time: '14:00 - 16:00',
    description: 'Actualización de las noticias del día',
  },
];

export function VideoPlayer() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(80);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const controlsTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const togglePlay = () => {
    if (!videoRef.current) return;
    
    if (isPlaying) {
      videoRef.current.pause();
    } else {
      videoRef.current.play().catch(console.error);
    }
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  const toggleFullscreen = () => {
    if (!containerRef.current) return;

    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().catch(console.error);
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(console.error);
      setIsFullscreen(false);
    }
  };

  const handleMouseMove = () => {
    setShowControls(true);
    
    if (controlsTimeoutRef.current) {
      clearTimeout(controlsTimeoutRef.current);
    }

    controlsTimeoutRef.current = setTimeout(() => {
      if (isPlaying) {
        setShowControls(false);
      }
    }, 3000);
  };

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.volume = isMuted ? 0 : volume / 100;
    }
  }, [volume, isMuted]);

  useEffect(() => {
    return () => {
      if (controlsTimeoutRef.current) {
        clearTimeout(controlsTimeoutRef.current);
      }
    };
  }, []);

  return (
    <section id="video" className="relative py-16 bg-black">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-red-600/20 border border-red-600/30 rounded-full px-4 py-2 mb-4">
            <Radio className="w-5 h-5 text-red-500" />
            <span className="text-red-400 font-semibold text-sm uppercase tracking-wider">TV en Vivo</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-3">
            Transmisión en vivo
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Disfruta de nuestra programación televisiva las 24 horas del día
          </p>
        </div>

        {/* Video Player */}
        <div 
          ref={containerRef}
          className="relative max-w-5xl mx-auto rounded-2xl overflow-hidden bg-[#1a1a2e]"
          onMouseMove={handleMouseMove}
          onMouseLeave={() => isPlaying && setShowControls(false)}
        >
          {/* Video Element */}
          <video
            ref={videoRef}
            className="w-full aspect-video"
            poster="https://images.unsplash.com/photo-1578022761797-b8636ac1773c?w=1200&q=80"
            loop
            playsInline
          >
            <source src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" type="video/mp4" />
            Tu navegador no soporta el elemento de video.
          </video>

          {/* Live Badge */}
          <div className="absolute top-4 left-4 flex items-center gap-2">
            <Badge className="bg-red-600 text-white border-0 flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
              </span>
              EN VIVO
            </Badge>
          </div>

          {/* Quality Badge */}
          <div className="absolute top-4 right-4">
            <Badge variant="secondary" className="bg-black/50 text-white border-0">
              HD
            </Badge>
          </div>

          {/* Play Overlay (when paused) */}
          {!isPlaying && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/40">
              <button
                onClick={togglePlay}
                className="w-20 h-20 bg-red-600 hover:bg-red-700 rounded-full flex items-center justify-center transition-all hover:scale-110"
              >
                <Play className="w-10 h-10 text-white ml-1" />
              </button>
            </div>
          )}

          {/* Controls Overlay */}
          <div 
            className={`absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent transition-opacity duration-300 ${
              showControls || !isPlaying ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {/* Progress Bar */}
            <div className="px-4 pt-4">
              <div className="h-1 bg-white/20 rounded-full overflow-hidden">
                <div className="h-full w-1/3 bg-red-600 rounded-full" />
              </div>
            </div>

            {/* Control Buttons */}
            <div className="flex items-center justify-between px-4 py-3">
              <div className="flex items-center gap-3">
                <button
                  onClick={togglePlay}
                  className="p-2 text-white hover:bg-white/10 rounded-lg transition-colors"
                >
                  {isPlaying ? (
                    <Pause className="w-5 h-5" />
                  ) : (
                    <Play className="w-5 h-5" />
                  )}
                </button>

                <div className="flex items-center gap-2 group">
                  <button
                    onClick={toggleMute}
                    className="p-2 text-white hover:bg-white/10 rounded-lg transition-colors"
                  >
                    {isMuted || volume === 0 ? (
                      <VolumeX className="w-5 h-5" />
                    ) : (
                      <Volume2 className="w-5 h-5" />
                    )}
                  </button>
                  <div className="w-0 overflow-hidden group-hover:w-24 transition-all duration-300">
                    <Slider
                      value={[isMuted ? 0 : volume]}
                      onValueChange={(value) => setVolume(value[0])}
                      max={100}
                      step={1}
                      className="w-20"
                    />
                  </div>
                </div>

                <span className="text-white text-sm">
                  12:45 / 45:30
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={toggleFullscreen}
                  className="p-2 text-white hover:bg-white/10 rounded-lg transition-colors"
                >
                  {isFullscreen ? (
                    <Minimize className="w-5 h-5" />
                  ) : (
                    <Maximize className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Current Program Info */}
        <div className="max-w-5xl mx-auto mt-6">
          <div className="bg-[#1a1a2e] rounded-xl p-6 border border-white/10">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold text-white mb-1">
                  Noticiero Matutino
                </h3>
                <p className="text-gray-400">
                  Las noticias más importantes para comenzar tu día informado
                </p>
              </div>
              <div className="flex items-center gap-4 text-sm text-gray-400">
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  <span>Carlos Rodríguez</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>06:00 - 09:00</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Program Schedule */}
        <div className="max-w-5xl mx-auto mt-8">
          <div className="flex items-center gap-2 mb-4">
            <Calendar className="w-5 h-5 text-red-500" />
            <h3 className="text-white font-semibold text-lg">Programación del día</h3>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {upcomingPrograms.map((program) => (
              <div
                key={program.id}
                className={`relative p-4 rounded-xl border transition-all duration-300 ${
                  program.isLive
                    ? 'bg-red-600/10 border-red-600/30'
                    : 'bg-[#1a1a2e] border-white/10 hover:border-white/20'
                }`}
              >
                {program.isLive && (
                  <div className="absolute -top-2 left-4">
                    <Badge className="bg-red-600 text-white text-xs">
                      <span className="relative flex h-1.5 w-1.5 mr-1">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-white"></span>
                      </span>
                      EN VIVO
                    </Badge>
                  </div>
                )}
                
                <div className="flex items-center gap-2 text-gray-400 text-sm mb-2">
                  <Clock className="w-4 h-4" />
                  <span>{program.time}</span>
                </div>
                
                <h4 className="text-white font-semibold mb-1">{program.name}</h4>
                <p className="text-gray-500 text-sm mb-2">{program.description}</p>
                
                <div className="flex items-center gap-2 text-gray-400 text-sm">
                  <User className="w-4 h-4" />
                  <span>{program.host}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
