import  { useState } from 'react';
import { Play } from 'lucide-react';

const LazyYouTube = ({ videoId, title }: { videoId: string; title: string }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  // جلب صورة الغلاف بجودة عالية من يوتيوب مباشرة
  const thumbnailUrl = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;

  return (
    <div className="relative w-full aspect-video bg-slate-900 rounded-xl overflow-hidden shadow-lg border border-slate-800">
      {!isLoaded ? (
        /* صورة الغلاف الخفيفة مع زر التشغيل */
        <button 
          onClick={() => setIsLoaded(true)}
          className="relative w-full h-full group flex items-center justify-center cursor-pointer"
          aria-label={`تشغيل ${title}`}
        >
          <img 
            src={thumbnailUrl} 
            alt={title} 
            loading="lazy" 
            className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
          />
          <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition" />
          <div className="absolute w-14 h-14 bg-red-600 group-hover:bg-red-700 text-white rounded-full flex items-center justify-center shadow-xl group-hover:scale-110 transition">
            <Play className="w-6 h-6 fill-white ml-0.5" />
          </div>
        </button>
      ) : (
        /* يتم تحميل التضمين فقط بعد الضغط */
        <iframe
          className="w-full h-full border-0"
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      )}
    </div>
  );
};

export default LazyYouTube;
