import { useState } from 'react';
import { Clock, ChevronRight, Bookmark, Share2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useNews } from '@/context/NewsContext';
import type { Category } from '@/types';

const categories: Category[] = [
  { id: 'all', name: 'Todas', icon: 'newspaper', count: 156, color: 'bg-gray-600' },
  { id: 'politica', name: 'Política', icon: 'landmark', count: 42, color: 'bg-blue-600' },
  { id: 'deportes', name: 'Deportes', icon: 'trophy', count: 38, color: 'bg-orange-600' },
  { id: 'tecnologia', name: 'Tecnología', icon: 'cpu', count: 29, color: 'bg-cyan-600' },
  { id: 'economia', name: 'Economía', icon: 'trending-up', count: 24, color: 'bg-green-600' },
  { id: 'entretenimiento', name: 'Entretenimiento', icon: 'film', count: 23, color: 'bg-pink-600' },
];

const categoryColors: Record<string, string> = {
  'Política': 'bg-blue-600',
  'Deportes': 'bg-orange-600',
  'Tecnología': 'bg-cyan-600',
  'Economía': 'bg-green-600',
  'Entretenimiento': 'bg-pink-600',
  'Ciencia': 'bg-purple-600',
};

export function NewsSection() {
  const { newsItems, loading, error } = useNews();
  const [activeCategory, setActiveCategory] = useState('all');
  const [savedNews, setSavedNews] = useState<string[]>([]);

  const filteredNews = activeCategory === 'all'
    ? newsItems
    : newsItems.filter(news => news.category.toLowerCase() === activeCategory.toLowerCase());

  const toggleSave = (id: string) => {
    setSavedNews(prev =>
      prev.includes(id) ? prev.filter(n => n !== id) : [...prev, id]
    );
  };

  if (loading) return <div className="py-16 text-center text-white">Cargando noticias...</div>;
  if (error) return <div className="py-16 text-center text-red-500">Error: {error}</div>;

  return (
    <section id="news" className="relative py-16 bg-[#0f0f1a]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-1 h-8 bg-red-600 rounded-full" />
            <div>
              <h2 className="text-2xl lg:text-3xl font-bold text-white">Últimas Noticias</h2>
              <p className="text-gray-400 text-sm mt-1">Mantente informado con las noticias más relevantes</p>
            </div>
          </div>
          <Button variant="outline" className="border-white/20 text-white hover:bg-white/10 self-start md:self-auto">
            Ver todas
            <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </div>

        {/* Category Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-4 mb-6 scrollbar-hide">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap transition-all duration-300 ${activeCategory === category.id
                ? 'bg-red-600 text-white'
                : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
                }`}
            >
              <span>{category.name}</span>
              <span className={`text-xs px-2 py-0.5 rounded-full ${activeCategory === category.id ? 'bg-white/20' : 'bg-white/10'
                }`}>
                {category.count}
              </span>
            </button>
          ))}
        </div>

        {/* News Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredNews.map((news, index) => (
            <Link to={`/noticias/${news.slug || news.id}`} key={news.id} className="block group">
              <article
                className="bg-[#1a1a2e] rounded-2xl overflow-hidden border border-white/5 hover:border-white/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl h-full flex flex-col"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={news.image}
                    alt={news.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a2e] to-transparent opacity-60" />

                  {/* Category Badge */}
                  <Badge className={`absolute top-3 left-3 ${categoryColors[news.category] || 'bg-gray-600'} text-white`}>
                    {news.category}
                  </Badge>

                  {/* Action Buttons */}
                  <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        toggleSave(news.id);
                      }}
                      className={`p-2 rounded-full transition-colors ${savedNews.includes(news.id)
                        ? 'bg-red-600 text-white'
                        : 'bg-black/50 text-white hover:bg-black/70'
                        }`}
                    >
                      <Bookmark className="w-4 h-4" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        // share logic
                      }}
                      className="p-2 bg-black/50 text-white rounded-full hover:bg-black/70 transition-colors"
                    >
                      <Share2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="text-white font-semibold text-lg mb-2 line-clamp-2 group-hover:text-red-400 transition-colors">
                    {news.title}
                  </h3>
                  <p className="text-gray-400 text-sm mb-4 line-clamp-2 flex-1">
                    {news.excerpt}
                  </p>

                  <div className="flex items-center justify-between mt-auto">
                    <div className="flex items-center gap-2 text-gray-500 text-sm">
                      <Clock className="w-4 h-4" />
                      <span>{new Date(news.publishedAt).toLocaleDateString()}</span>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-red-400 hover:text-red-300 hover:bg-red-400/10 p-0 h-auto"
                    >
                      Leer más
                      <ChevronRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-10">
          <Button
            variant="outline"
            size="lg"
            className="border-white/20 text-white hover:bg-white/10 px-8"
          >
            Cargar más noticias
          </Button>
        </div>
      </div>
    </section>
  );
}
