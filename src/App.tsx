import React, { useState, lazy, Suspense } from 'react';
import { Play, CheckCircle, Mail, Sparkles, Compass, ShieldAlert } from 'lucide-react';

// مكون خفيف لتأجيل تحميل مشغل يوتيوب لحين ضغط الزائر عليه لضمان سرعة فائقة
const LazyYouTube = ({ videoId, title }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const thumbnailUrl = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;

  return (
    <div className="relative w-full h-full bg-slate-950 flex items-center justify-center overflow-hidden">
      {!isLoaded ? (
        <button 
          onClick={() => setIsLoaded(true)}
          className="relative w-full h-full group flex items-center justify-center cursor-pointer"
          aria-label={`تشغيل ${title}`}
        >
          <img 
            src={thumbnailUrl} 
            alt={title} 
            loading="lazy" 
            className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
          />
          <div className="absolute inset-0 bg-slate-950/40 group-hover:bg-slate-950/20 transition" />
          <div className="absolute w-14 h-14 bg-red-600 group-hover:bg-red-700 text-white rounded-full flex items-center justify-center shadow-xl group-hover:scale-110 transition z-10">
            <Play className="w-6 h-6 fill-white ml-0.5" />
          </div>
        </button>
      ) : (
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

export default function App() {
  // بيانات أجزاء المقاطع القصيرة (ضع معرّف فيديو يوتيوب YouTube Video ID الخاص بكل مقطع)
  const videoClips = [
    { 
      id: "1IISasZ6uZo", 
      title: "لماذا يعتبر الدولفين من اذكى كائنات المجيط؟", 
      category: "عالم البحار", 
      duration: "0:30"
    },
    { 
      id: "iWPKWERs6p4", 
      title:" القروش في مواجهه المفترسات", 
      category: "الحيوانات البرية", 
      duration: "0:45"
    }, 
    { 
      id: "wy5xNhNOElA", 
      title: "   البطاريق في خطر", 
      category: "عالم البحار", 
      duration: "0:25"
    },
  ];

  // بيانات الفيديوهات الوثائقية الكاملة
  const featuredVideos = [
    
    { 
      id: "c7pFgKFSnws", 
      title: "اشجار المانجروف : حماه الشواطئ المصريه", 
      views: "150K", 
      desc: "اكتشف كيف تحمي أشجار المانجروف الشواطئ المصرية من التآكل وتوفر موائل حيوية للكائنات البحرية."
    },
    { 
      id: "z00BMh3MOa4", 
      title: "بدون شعاب مرجانيه لن توجد حياه بحريه", 
      views: "220K", 
      desc: "تعرف على أهمية الشعاب المرجانية في دعم التنوع البيولوجي البحري وكيفية الحفاظ عليها من التهديدات البيئية."
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-cyan-500 selection:text-slate-950" dir="rtl">
      
      


{/* 1. Hero Section - شاشة الهيرو المضيئة */}
<section className="relative min-h-screen flex items-center justify-center overflow-hidden py-20 px-4">
  
  {/* 💡 طبقات الإضاءة الخلفية الملونة (Glow Effects) */}
  <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-cyan-500/25 blur-[140px] rounded-full pointer-events-none -z-10" />
  <div className="absolute bottom-10 right-10 w-[400px] h-[300px] bg-amber-500/15 blur-[120px] rounded-full pointer-events-none -z-10" />

  {/* 💡 طبقة التعتيم الخفيفة (تم تقليل التعتيم لتكون الشاشة منورة أكثر) */}
  <div className="absolute inset-0 bg-gradient-to-b from-slate-950/30 via-slate-950/40 to-slate-950 z-10 pointer-events-none" />

  {/* 🎥 فيديو الخلفية - تم زيادة النسبة إلى opacity-60 ليكون واضحاً ومشرقاً */}
  <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden opacity-60">
    <iframe 
      className="w-[300%] h-[300%] -top-[100%] -left-[100%] absolute object-cover"
      src="https://www.youtube.com/embed/k5KmAsPPF34?autoplay=1&mute=1&loop=1&playlist=yKWaSOHpBks&controls=0&showinfo=0&autohide=1&modestbranding=1&enablejsapi=1" 
      title="Header Background Video"
      allow="autoplay; encrypted-media"
      frameBorder="0"
    />
  </div>

  {/* محتوى الهيدر والترويسة */}
  <div className="relative z-20 text-center max-w-4xl mx-auto">
    <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/20 text-cyan-300 text-sm font-semibold border border-cyan-400/30 mb-6 backdrop-blur-md shadow-lg shadow-cyan-500/10">
      <Compass className="w-4 h-4" /> عالم البحار & 🦁 الحيوانات البرية
    </span>
    
    <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-tight mb-6 drop-shadow-md">
      استكشف أسرار الطبيعة من <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-cyan-400 to-blue-400">أعماق المحيط</span> إلى <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-orange-400">أدغال البرية</span>
    </h1>
    
    <p className="text-lg md:text-xl text-slate-100 mb-8 max-w-2xl mx-auto leading-relaxed font-medium drop-shadow-sm">
      وثائقيات أسبوعية تأخذك في رحلة بصريّة مذهلة لاكتشاف أغرب الكائنات ولحظات الصيد النادرة بدقة عالية.
    </p>
    
    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
      <a 
        href="https://youtube.com/@pure_scienceyt?si=TGzHaIOa6Af88yiC" 
        target="_blank" 
        rel="noreferrer"
        className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-red-600 hover:bg-red-500 text-white font-bold text-lg px-8 py-4 rounded-full shadow-xl shadow-red-600/40 transition hover:scale-105"
      >
        <CheckCircle className="w-6 h-6" />
        اشترك في القناة مجاناً
      </a>
    </div>
  </div>
</section>

      {/* 2. أجزاء المقاطع التشويقية (Video Clips) */}
      <section className="py-20 px-4 max-w-7xl mx-auto border-t border-slate-900">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-3 flex items-center justify-center gap-2">
            <Sparkles className="w-6 h-6 text-amber-400" />
            مقاطع سريعة خاطفة
          </h2>
          <p className="text-slate-400">أجزاء من أحمس اللحظات التي تم تصويرها في القناة</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {videoClips.map((clip, index) => (
            <div key={index} className="bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 hover:border-slate-700 transition flex flex-col">
              <div className="relative aspect-[9/16] w-full">
                <LazyYouTube videoId={clip.id} title={clip.title} />
                <span className="absolute top-3 right-3 bg-slate-950/80 backdrop-blur text-xs px-2.5 py-1 rounded-md text-slate-300 z-10 pointer-events-none">
                  {clip.duration}
                </span>
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <span className={`inline-block text-xs font-semibold px-2.5 py-1 rounded mb-2 ${clip.category === 'عالم البحار' ? 'bg-cyan-950 text-cyan-400 border border-cyan-800/40' : 'bg-amber-950 text-amber-400 border border-amber-800/40'}`}>
                    {clip.category}
                  </span>
                  <h3 className="font-bold text-lg text-slate-100">{clip.title}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. الفيديوهات الوثائقية الكاملة */}
      <section className="py-20 bg-slate-900/40 border-y border-slate-900 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center md:text-right mb-12">
            <h2 className="text-3xl font-bold mb-2">أبرز الوثائقيات 🎬</h2>
            <p className="text-slate-400">شاهد أفلامنا الكاملة الأعلى مشاهدة على يوتيوب</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {featuredVideos.map((video, index) => (
              <div key={index} className="bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 flex flex-col">
                <div className="aspect-video w-full">
                  <LazyYouTube videoId={video.id} title={video.title} />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <h3 className="font-bold text-xl text-slate-100">{video.title}</h3>
                      <span className="text-xs text-slate-400 bg-slate-800 px-2.5 py-1 rounded-full">
                        👁️ {video.views}
                      </span>
                    </div>
                    <p className="text-slate-400 text-sm mb-6">{video.desc}</p>
                  </div>
                  <a 
                    href={`https://youtube.com/watch?v=${video.id}`} 
                    target="_blank" 
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-semibold py-3 px-4 rounded-xl transition w-full"
                  >
                    متابعة على يوتيوب
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. النشرة البريدية */}
      <section className="py-20 px-4 max-w-4xl mx-auto text-center">
        <div className="bg-gradient-to-br from-cyan-950/30 to-slate-900 p-8 md:p-12 rounded-3xl border border-cyan-500/20">
          <Mail className="w-12 h-12 text-cyan-400 mx-auto mb-4" />
          <h2 className="text-3xl font-bold mb-3">لا تفوّت مغامرة واحدة!</h2>
          <p className="text-slate-300 mb-6 max-w-lg mx-auto text-sm md:text-base">
            احصل على إشعار أسبوعي بأحدث الفيديوهات مع دليل مجاني مصور (PDF) لحيوانات الأعماق.
          </p>
          
          <form onSubmit={(e) => e.preventDefault()} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="أدخل بريدك الإلكتروني" 
              className="bg-slate-950 border border-slate-800 text-white px-4 py-3 rounded-xl focus:outline-none focus:border-cyan-500 flex-1 text-sm"
            />
            <button className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold px-6 py-3 rounded-xl transition text-sm">
              انضم إلينا
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center text-slate-500 text-sm border-t border-slate-900">
        <p>© 2026 جميع الحقوق محفوظة لقناة عالم البحار والبرية.</p>
      </footer>

    </div>
  );
}