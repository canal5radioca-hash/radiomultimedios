import { Landmark, Trophy, Cpu, TrendingUp, Film, Globe, Music, Heart, BookOpen, Car } from 'lucide-react';

const categories = [
  { id: 'politica', name: 'Política', icon: Landmark, count: 42, color: 'from-blue-600 to-blue-800' },
  { id: 'deportes', name: 'Deportes', icon: Trophy, count: 38, color: 'from-orange-500 to-orange-700' },
  { id: 'tecnologia', name: 'Tecnología', icon: Cpu, count: 29, color: 'from-cyan-500 to-cyan-700' },
  { id: 'economia', name: 'Economía', icon: TrendingUp, count: 24, color: 'from-green-500 to-green-700' },
  { id: 'entretenimiento', name: 'Entretenimiento', icon: Film, count: 23, color: 'from-pink-500 to-pink-700' },
  { id: 'internacional', name: 'Internacional', icon: Globe, count: 31, color: 'from-purple-500 to-purple-700' },
  { id: 'cultura', name: 'Cultura', icon: Music, count: 18, color: 'from-amber-500 to-amber-700' },
  { id: 'salud', name: 'Salud', icon: Heart, count: 15, color: 'from-rose-500 to-rose-700' },
  { id: 'educacion', name: 'Educación', icon: BookOpen, count: 12, color: 'from-indigo-500 to-indigo-700' },
  { id: 'autos', name: 'Autos', icon: Car, count: 9, color: 'from-red-500 to-red-700' },
];

export function Categories() {
  return (
    <section id="programs" className="relative py-16 bg-[#1a1a2e]">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
          backgroundSize: '32px 32px'
        }} />
      </div>

      <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-2xl lg:text-3xl font-bold text-white mb-3">
            Explora por Categorías
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Encuentra las noticias que más te interesan organizadas por temas
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <button
                key={category.id}
                className="group relative p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg overflow-hidden"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                {/* Gradient Background on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-20 transition-opacity duration-300`} />
                
                <div className="relative flex flex-col items-center text-center">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center mb-4 transform transition-transform group-hover:scale-110 group-hover:rotate-3`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  
                  <h3 className="text-white font-semibold mb-1 group-hover:text-red-400 transition-colors">
                    {category.name}
                  </h3>
                  
                  <span className="text-gray-500 text-sm">
                    {category.count} artículos
                  </span>
                </div>

                {/* Corner Accent */}
                <div className={`absolute -bottom-4 -right-4 w-16 h-16 bg-gradient-to-br ${category.color} opacity-20 rounded-full blur-xl group-hover:opacity-40 transition-opacity`} />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
