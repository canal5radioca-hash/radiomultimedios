import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useNews } from '@/context/NewsContext';
import { Navbar } from '@/sections/Navbar';
import { Footer } from '@/sections/Footer';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Clock, ChevronLeft, Calendar } from 'lucide-react';
import type { NewsItem } from '@/types';

interface NewsDetailProps {
    isPlaying: boolean;
    volume: number;
    isMuted: boolean;
    togglePlay: () => void;
    setVolume: (volume: number) => void;
    toggleMute: () => void;
    currentProgram: string;
}

export function NewsDetail({
    isPlaying,
    volume,
    isMuted,
    togglePlay,
    setVolume,
    toggleMute,
    currentProgram,
}: NewsDetailProps) {
    const { id } = useParams<{ id: string }>(); // route param is named :id in App.tsx but we'll change it to :slug or just treat it as slug
    const { newsItems, loading } = useNews();
    const [news, setNews] = useState<NewsItem | null>(null);

    useEffect(() => {
        if (id && newsItems.length > 0) {
            // Try to find by slug first, then by ID (for backward compatibility or if URL is actually ID)
            const found = newsItems.find(n => n.slug === id || n.id === id);
            setNews(found || null);
        }
    }, [id, newsItems]);

    if (loading) {
        return (
            <div className="min-h-screen bg-[#0f0f1a] text-white flex items-center justify-center">
                Cargando noticia...
            </div>
        );
    }

    if (!news) {
        return (
            <div className="min-h-screen bg-[#0f0f1a] text-white flex flex-col items-center justify-center gap-4">
                <h2 className="text-2xl font-bold">Noticia no encontrada</h2>
                <Link to="/">
                    <Button variant="outline" className="border-white/20 text-white hover:bg-white/10">
                        <ChevronLeft className="w-4 h-4 mr-2" />
                        Volver al inicio
                    </Button>
                </Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#0f0f1a] text-white font-sans">
            <Navbar
                isPlaying={isPlaying}
                volume={volume}
                isMuted={isMuted}
                togglePlay={togglePlay}
                setVolume={setVolume}
                toggleMute={toggleMute}
                currentProgram={currentProgram}
            />

            <main className="pt-24 pb-16">
                <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Back Button */}
                    <Link to="/" className="inline-block mb-8">
                        <Button variant="ghost" className="text-gray-400 hover:text-white pl-0 hover:bg-transparent">
                            <ChevronLeft className="w-4 h-4 mr-2" />
                            Volver
                        </Button>
                    </Link>

                    {/* Header */}
                    <header className="mb-8">
                        <Badge className="bg-red-600 text-white mb-4 hover:bg-red-700">
                            {news.category}
                        </Badge>
                        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
                            {news.title}
                        </h1>

                        <div className="flex flex-wrap items-center gap-6 text-gray-400 border-b border-white/10 pb-8">
                            <div className="flex items-center gap-2">
                                <Calendar className="w-4 h-4" />
                                <span>{new Date(news.publishedAt).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Clock className="w-4 h-4" />
                                <span>{new Date(news.publishedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                            </div>
                        </div>
                    </header>

                    {/* Featured Image */}
                    <div className="relative aspect-video w-full rounded-2xl overflow-hidden mb-10 border border-white/5">
                        <img
                            src={news.image}
                            alt={news.title}
                            className="w-full h-full object-cover"
                        />
                    </div>

                    {/* Content */}
                    <div className="prose prose-invert prose-lg max-w-none">
                        <p className="text-xl text-gray-300 leading-relaxed mb-8 font-medium">
                            {news.excerpt}
                        </p>
                        {/* If you add a 'content' field to Supabase, render it here. For now, we use excerpt or mock body */}
                        <div className="text-gray-400 leading-relaxed space-y-6">
                            {/* Fallback content since we don't have a full body yet in the interface but table has it */}
                            {news.content ? (
                                <div dangerouslySetInnerHTML={{ __html: news.content }} />
                            ) : (
                                <p>
                                    {/* Placeholder text if no content field is present */}
                                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                                    Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                                </p>
                            )}
                        </div>
                    </div>
                </article>
            </main>

            <Footer />
        </div>
    );
}
