import { Clock, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useNews } from '@/context/NewsContext';

const categoryColors: Record<string, string> = {
  'Economía': 'bg-green-600',
  'Política': 'bg-blue-600',
  'Ciencia': 'bg-purple-600',
  'Deportes': 'bg-orange-600',
  'Tecnología': 'bg-cyan-600',
  'Entretenimiento': 'bg-pink-600',
};

export function Hero() {
  const { newsItems, loading } = useNews();
  // Get the latest news item as featured, if available
  const featured = newsItems.length > 0 ? newsItems[0] : null;

  if (loading) return <div className="pt-[70px] min-h-[600px] bg-[#1a1a2e] flex items-center justify-center text-white">Cargando...</div>;

  if (!featured) return <div className="pt-[70px] min-h-[400px] bg-[#1a1a2e] flex items-center justify-center text-white">No hay noticias destacadas.</div>;

  return (
    <section id="hero" className="relative pt-[70px] min-h-[600px] bg-[#1a1a2e]">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Live News Ticker */}
        <div className="flex items-center gap-3 mb-6 bg-red-600/20 border border-red-600/30 rounded-lg px-4 py-2">
          <div className="flex items-center gap-2">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
            </span>
            <span className="text-red-400 font-semibold text-sm uppercase tracking-wider">Última Hora</span>
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="text-gray-300 text-sm animate-pulse truncate">
              {featured.title}
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-1 gap-6">
          {/* Featured Article - Full Width */}
          <Link to={`/noticias/${featured.slug || featured.id}`} className="group block">
            <div className="relative h-[400px] lg:h-[500px] rounded-2xl overflow-hidden">
              <img
                src={featured.image}
                alt={featured.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-12">
                <Badge className={`${categoryColors[featured.category] || 'bg-gray-600'} text-white mb-3`}>
                  {featured.category}
                </Badge>
                <h1 className="text-2xl lg:text-5xl font-bold text-white mb-4 leading-tight max-w-4xl">
                  {featured.title}
                </h1>
                <p className="text-gray-300 text-sm lg:text-lg mb-6 line-clamp-2 max-w-3xl">
                  {featured.excerpt}
                </p>
                <div className="flex items-center justify-between max-w-3xl">
                  <div className="flex items-center gap-2 text-gray-400 text-sm">
                    <Clock className="w-4 h-4" />
                    <span>{new Date(featured.publishedAt).toLocaleDateString()}</span>
                  </div>
                  <Button
                    variant="ghost"
                    className="text-white hover:text-red-400 hover:bg-white/10 group/btn"
                  >
                    Leer más
                    <ChevronRight className="w-4 h-4 ml-1 transition-transform group-hover/btn:translate-x-1" />
                  </Button>
                </div>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
