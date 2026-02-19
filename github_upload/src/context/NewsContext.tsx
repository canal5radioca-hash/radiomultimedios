import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../lib/supabaseClient';
import type { NewsItem } from '../types';

interface NewsContextType {
    newsItems: NewsItem[];
    loading: boolean;
    error: string | null;
    addNews: (news: Omit<NewsItem, 'id' | 'publishedAt'>) => Promise<void>;
    updateNews: (id: string, news: Partial<NewsItem>) => Promise<void>;
    deleteNews: (id: string) => Promise<void>;
    refreshNews: () => Promise<void>;
}

const NewsContext = createContext<NewsContextType | undefined>(undefined);

export const useNews = () => {
    const context = useContext(NewsContext);
    if (!context) {
        throw new Error('useNews must be used within a NewsProvider');
    }
    return context;
};

// Fallback data in case database is empty or connection fails initially
const initialNewsItems: NewsItem[] = [];

export const NewsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [newsItems, setNewsItems] = useState<NewsItem[]>(initialNewsItems);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchNews = async () => {
        try {
            setLoading(true);
            const { data, error } = await supabase
                .from('news')
                .select('*')
                .order('created_at', { ascending: false });

            if (error) throw error;

            // If table is empty or doesn't exist yet, we might want to default to nothing or keep local state?
            // For now, if data is empty, we set empty. 
            // If table doesn't exist, it throws error.
            setNewsItems(data || []);
            setError(null);
        } catch (err: any) {
            console.error('Error fetching news:', err.message);
            setError(err.message);
            // Fallback to local if error (e.g. table doesn't exist yet)
            if (newsItems.length === 0) {
                // Optionally set dummy data if specific error like "relation does not exist"
                if (err.message.includes('relation "public.news" does not exist')) {
                    console.log('Table does not exist, using fallback data for UI preview.');
                }
            }
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchNews();
    }, []);

    const generateSlug = (title: string) => {
        return title
            .toLowerCase()
            .normalize('NFD') // Decompose accented characters
            .replace(/[\u0300-\u036f]/g, '') // Remove diacritics
            .replace(/[^a-z0-9]+/g, '-') // Replace non-alphanumeric with hyphens
            .replace(/^-+|-+$/g, ''); // Remove leading/trailing hyphens
    };

    const addNews = async (news: Omit<NewsItem, 'id' | 'publishedAt'>) => {
        try {
            const slug = generateSlug(news.title);
            // Check for uniqueness could be done here or handled by DB unique constraint
            // For simplicity, we just append a timestamp if needed, but let's trust title for now or add random string purely to avoid collision
            // Actually, let's keep it simple.

            const { error } = await supabase.from('news').insert([
                {
                    ...news,
                    slug,
                    created_at: new Date().toISOString(),
                },
            ]);
            if (error) throw error;
            await fetchNews();
        } catch (err: any) {
            console.error('Error adding news:', JSON.stringify(err, null, 2));
            throw err;
        }
    };

    const updateNews = async (id: string, news: Partial<NewsItem>) => {
        try {
            const updates: any = { ...news };
            if (news.title) {
                updates.slug = generateSlug(news.title);
            }

            const { error } = await supabase
                .from('news')
                .update(updates)
                .eq('id', id);
            if (error) throw error;
            await fetchNews();
        } catch (err: any) {
            console.error('Error updating news:', err);
            throw err;
        }
    };

    const deleteNews = async (id: string) => {
        try {
            const { error } = await supabase.from('news').delete().eq('id', id);
            if (error) throw error;
            await fetchNews();
        } catch (err: any) {
            console.error('Error deleting news:', err);
            throw err;
        }
    };

    return (
        <NewsContext.Provider value={{ newsItems, loading, error, addNews, updateNews, deleteNews, refreshNews: fetchNews }}>
            {children}
        </NewsContext.Provider>
    );
};
