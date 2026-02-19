import React, { useState } from 'react';
import { useNews } from '../../context/NewsContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Trash2, Edit, Plus, Save } from 'lucide-react';
import type { NewsItem } from '@/types';

export const AdminDashboard: React.FC = () => {
    const { newsItems, addNews, updateNews, deleteNews, loading, error } = useNews();
    const [isEditing, setIsEditing] = useState(false);
    const [currentNews, setCurrentNews] = useState<Partial<NewsItem>>({});

    const handleEdit = (news: NewsItem) => {
        setCurrentNews(news);
        setIsEditing(true);
    };

    const handleAdd = () => {
        setCurrentNews({});
        setIsEditing(true);
    };

    const handleSave = async () => {
        // Validation
        if (!currentNews.title) {
            alert('El título es obligatorio');
            return;
        }

        try {
            if (currentNews.id) {
                await updateNews(currentNews.id, currentNews);
            } else {
                await addNews(currentNews as Omit<NewsItem, 'id' | 'publishedAt'>);
            }
            setIsEditing(false);
            setCurrentNews({});
        } catch (err: any) {
            console.error('Full error:', err);
            alert(`Error al guardar: ${err.message || 'Ver consola para detalles'}`);
        }
    };

    const handleDelete = async (id: string) => {
        if (confirm('Are you sure you want to delete this news?')) {
            await deleteNews(id);
        }
    };

    if (loading) return <div className="p-8 text-white">Loading...</div>;

    return (
        <div className="min-h-screen bg-[#0f0f1a] text-white p-8">
            <div className="max-w-6xl mx-auto">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold">Admin Dashboard - News Manager</h1>
                    <Button onClick={handleAdd} className="bg-red-600 hover:bg-red-700">
                        <Plus className="w-4 h-4 mr-2" /> Add News
                    </Button>
                </div>

                {error && <div className="bg-red-500/10 border border-red-500 text-red-500 p-4 rounded mb-6">{error}</div>}

                {isEditing && (
                    <Card className="mb-8 bg-[#1a1a2e] border-white/10">
                        <CardHeader>
                            <CardTitle className="text-white">{currentNews.id ? 'Edit News' : 'Add New News'}</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <label className="block text-sm text-gray-400 mb-1">Title</label>
                                <Input
                                    value={currentNews.title || ''}
                                    onChange={(e) => setCurrentNews({ ...currentNews, title: e.target.value })}
                                    className="bg-black/20 border-white/10 text-white"
                                />
                            </div>
                            <div>
                                <label className="block text-sm text-gray-400 mb-1">Category</label>
                                <select
                                    value={currentNews.category || 'Política'}
                                    onChange={(e) => setCurrentNews({ ...currentNews, category: e.target.value })}
                                    className="w-full bg-black/20 border border-white/10 text-white rounded-md p-2"
                                >
                                    <option value="Política">Política</option>
                                    <option value="Deportes">Deportes</option>
                                    <option value="Tecnología">Tecnología</option>
                                    <option value="Economía">Economía</option>
                                    <option value="Entretenimiento">Entretenimiento</option>
                                    <option value="Ciencia">Ciencia</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm text-gray-400 mb-1">Image URL</label>
                                <Input
                                    value={currentNews.image || ''}
                                    onChange={(e) => setCurrentNews({ ...currentNews, image: e.target.value })}
                                    className="bg-black/20 border-white/10 text-white"
                                    placeholder="https://..."
                                />
                            </div>
                            <div>
                                <label className="block text-sm text-gray-400 mb-1">Excerpt</label>
                                <Textarea
                                    value={currentNews.excerpt || ''}
                                    onChange={(e) => setCurrentNews({ ...currentNews, excerpt: e.target.value })}
                                    className="bg-black/20 border-white/10 text-white"
                                />
                            </div>
                            <div className="flex gap-2 justify-end">
                                <Button variant="ghost" onClick={() => setIsEditing(false)} className="text-gray-400 hover:text-white">
                                    Cancel
                                </Button>
                                <Button onClick={handleSave} className="bg-green-600 hover:bg-green-700">
                                    <Save className="w-4 h-4 mr-2" /> Save
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                )}

                <div className="grid gap-4">
                    {newsItems.map((item) => (
                        <div key={item.id} className="bg-[#1a1a2e] p-4 rounded-lg border border-white/5 flex justify-between items-center">
                            <div className="flex gap-4 items-center">
                                <img src={item.image} alt={item.title} className="w-16 h-16 object-cover rounded" />
                                <div>
                                    <h3 className="font-semibold text-lg">{item.title}</h3>
                                    <div className="text-sm text-gray-400">
                                        <span className="bg-white/10 px-2 py-0.5 rounded text-xs mr-2">{item.category}</span>
                                        {new Date(item.publishedAt).toLocaleDateString()}
                                    </div>
                                </div>
                            </div>
                            <div className="flex gap-2">
                                <Button variant="ghost" size="icon" onClick={() => handleEdit(item)} className="hover:bg-blue-500/10 hover:text-blue-400">
                                    <Edit className="w-4 h-4" />
                                </Button>
                                <Button variant="ghost" size="icon" onClick={() => handleDelete(item.id)} className="hover:bg-red-500/10 hover:text-red-400">
                                    <Trash2 className="w-4 h-4" />
                                </Button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};
