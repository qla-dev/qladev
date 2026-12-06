import React, { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { BlogPost, Language, Translations } from '../types';

interface NewsProps {
  t: Translations['news'];
  lang: Language;
  onNavigateToPost: (slug: string) => void;
}

const formatDate = (date: string, lang: Language) =>
  new Intl.DateTimeFormat(lang === 'bs' ? 'bs-BA' : 'en-US', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
    .format(new Date(date))
    .toUpperCase();

export const News: React.FC<NewsProps> = ({ t, lang, onNavigateToPost }) => {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');

  useEffect(() => {
    const controller = new AbortController();

    fetch('/api/blog-posts', { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error('News request failed');
        return response.json() as Promise<BlogPost[]>;
      })
      .then((data) => {
        setPosts(data);
        setStatus('ready');
      })
      .catch((error) => {
        if (error.name !== 'AbortError') setStatus('error');
      });

    return () => controller.abort();
  }, []);

  return (
    <section id="news" className="scroll-mt-20 border-t border-[#263a55] bg-[#080e19] py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-6 mb-16" data-reveal>
          <h2 className="text-3xl font-bold tracking-tight text-white md:text-5xl">
            {t.title}
          </h2>
          <div className="techpark-accent-line h-px flex-grow opacity-70" />
        </div>

        {status === 'loading' ? (
          <p className="text-sm text-gray-400" role="status" data-reveal>{lang === 'bs' ? 'Učitavanje vijesti…' : 'Loading news…'}</p>
        ) : status === 'error' ? (
          <p className="text-sm text-gray-400" role="status" data-reveal>{lang === 'bs' ? 'Vijesti su privremeno nedostupne.' : 'News is temporarily unavailable.'}</p>
        ) : posts.length === 0 ? (
          <p className="text-sm text-gray-400" data-reveal>{lang === 'bs' ? 'Još nema objavljenih vijesti.' : 'No news published yet.'}</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {posts.map((post) => (
              <button
                key={post.id}
                type="button"
                onClick={() => onNavigateToPost(post.slug)}
                className="group text-left"
                data-reveal
              >
                {post.imageUrl ? (
                  <div className="mb-5 aspect-[16/9] overflow-hidden bg-white/5">
                    <img
                      src={post.imageUrl}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.03]"
                    />
                  </div>
                ) : null}
                <div className="border-l-2 border-white/10 pl-6 py-2 transition-colors duration-300 group-hover:border-blue-500">
                  <span className="mb-2 block font-mono text-xs text-gray-400">{formatDate(post.publishedAt, lang)}</span>
                  <h3 className="text-xl font-bold text-white mb-3 transition-colors group-hover:text-blue-400">
                    {post.title}
                  </h3>
                  <p className="text-gray-400 text-sm mb-4 line-clamp-3">{post.excerpt}</p>
                  <div className="flex items-center gap-2 text-xs font-bold tracking-widest text-white">
                    {t.readMore}<ArrowRight className="h-4 w-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-1" aria-hidden="true" />
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

    </section>
  );
};
