import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useRadio } from '@/hooks/useRadio';
import { Navbar } from '@/sections/Navbar';
import { Hero } from '@/sections/Hero';
import { RadioPlayer } from '@/sections/RadioPlayer';
import { VideoPlayer } from '@/sections/VideoPlayer';
import { NewsSection } from '@/sections/NewsSection';
import { Categories } from '@/sections/Categories';
import { Footer } from '@/sections/Footer';
import { NewsProvider } from '@/context/NewsContext';
import { AdminDashboard } from '@/pages/admin/AdminDashboard';
import { NewsDetail } from '@/pages/NewsDetail';
import './App.css';

function App() {
  // Determine the radio URL
  // On localhost, we can't use PHP proxy easily without a PHP server.
  // On Hostinger (Production), we should use /proxy.php to avoid Mixed Content (HTTPS site -> HTTP radio).
  // On GitHub Pages (Production), /proxy.php WON'T work (it downloads the file).
  // Strategy: Use the proxy by default in PROD. If on GitHub, user must accept it won't work or use an HTTPS stream.

  // Note: The original HTTPS stream was 'https://stream.zeno.fm/yn65fsaurfhvv'
  // The new HTTP stream is 'http://198.50.206.239:8058/2199' (Requires Proxy)

  const isDevelopment = import.meta.env.DEV;
  const radioUrl = isDevelopment
    ? 'https://stream.zeno.fm/yn65fsaurfhvv' // Use Zeno (HTTPS) for Dev/GitHub testing if possible
    : '/proxy.php'; // Use PHP Proxy for Hostinger

  const {
    isPlaying,
    volume,
    isMuted,
    currentProgram,
    togglePlay,
    setVolume,
    toggleMute,
  } = useRadio(radioUrl);

  return (
    <NewsProvider>
      <Router>
        <div className="min-h-screen bg-[#0f0f1a]">
          <Routes>
            <Route path="/" element={
              <>
                <Navbar
                  isPlaying={isPlaying}
                  volume={volume}
                  isMuted={isMuted}
                  togglePlay={togglePlay}
                  setVolume={setVolume}
                  toggleMute={toggleMute}
                  currentProgram={currentProgram}
                />
                <main>
                  <Hero />
                  <RadioPlayer
                    isPlaying={isPlaying}
                    volume={volume}
                    isMuted={isMuted}
                    currentProgram={currentProgram}
                    togglePlay={togglePlay}
                    setVolume={setVolume}
                    toggleMute={toggleMute}
                  />
                  <NewsSection />
                  <VideoPlayer />
                  <Categories />
                </main>
                <Footer />
              </>
            } />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/noticias/:id" element={
              <NewsDetail
                isPlaying={isPlaying}
                volume={volume}
                isMuted={isMuted}
                togglePlay={togglePlay}
                setVolume={setVolume}
                toggleMute={toggleMute}
                currentProgram={currentProgram}
              />
            } />
          </Routes>
        </div>
      </Router>
    </NewsProvider>
  );
}

export default App;
