import { useState, useRef, useCallback, useEffect } from 'react';
import type { RadioState } from '@/types';

export function useRadio(streamUrl: string = 'https://stream.zeno.fm/yn65fsaurfhvv') {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [state, setState] = useState<RadioState>({
    isPlaying: false,
    volume: 70,
    isMuted: false,
    currentProgram: 'Programación en Vivo',
  });

  useEffect(() => {
    audioRef.current = new Audio(streamUrl);
    audioRef.current.volume = state.volume / 100;
    
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, [streamUrl]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = state.isMuted ? 0 : state.volume / 100;
    }
  }, [state.volume, state.isMuted]);

  const togglePlay = useCallback(() => {
    if (!audioRef.current) return;

    if (state.isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(console.error);
    }

    setState(prev => ({ ...prev, isPlaying: !prev.isPlaying }));
  }, [state.isPlaying]);

  const setVolume = useCallback((volume: number) => {
    setState(prev => ({ ...prev, volume, isMuted: volume === 0 }));
  }, []);

  const toggleMute = useCallback(() => {
    setState(prev => ({ ...prev, isMuted: !prev.isMuted }));
  }, []);

  const setCurrentProgram = useCallback((program: string) => {
    setState(prev => ({ ...prev, currentProgram: program }));
  }, []);

  return {
    ...state,
    togglePlay,
    setVolume,
    toggleMute,
    setCurrentProgram,
    audioRef,
  };
}
