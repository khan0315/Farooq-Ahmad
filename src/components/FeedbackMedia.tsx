import React, { useState } from "react";
import {
  Play,
  Heart,
  MessageSquare,
  Sparkles,
  Award,
  BookOpen,
  FolderLock
} from "lucide-react";
import { useApp } from "../context/AppContext";
import { translations } from "../translations";

export const FeedbackMedia: React.FC = () => {
  const { language } = useApp();
  const t = translations[language];

  const [activeMediaTab, setActiveMediaTab] = useState<"training" | "portfolio" | "feedback">("training");

  // Simulated Masterclass tutorials
  const tutorials = [
    {
      id: "tut_1",
      title: "Peshawar UPS repair course: MOSFET card gate signals replacement TL494 driver",
      duration: "18:40",
      views: "12K views",
      date: "2 weeks ago",
      instructor: "Farooq Warsak",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" // standard compliant embed mockup fallback
    },
    {
      id: "tut_2",
      title: "Solar setup installation workshop: Fitting 540W monocrystalline plates on angular profiles",
      duration: "24:15",
      views: "24K views",
      date: "1 month ago",
      instructor: "Naveed Khan",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    },
    {
      id: "tut_3",
      title: "Troubleshooting Error 09 in hybrid solar inverter: Bus voltage control capacitors replacement guide",
      duration: "14:50",
      views: "8K views",
      date: "3 days ago",
      instructor: "Farooq Warsak",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    }
  ];

  const portfolio = [
    {
      id: "port_1",
      project: "Warsak Central Peshawar Market System",
      scope: "Completed fitting of 48x 540W Mono PERC solar arrays coupled to parallel 3x6kW offgrid inverters.",
      date: "April 2026",
      image: "https://picsum.photos/400/220?random=1"
    },
    {
      id: "port_2",
      project: "Hayatabad Domestic Multi-Storey Backup",
      scope: "Integrated premium 12kVA hybrid solar system with automated voltage stabilizers and smart DB board routing.",
      date: "May 2026",
      image: "https://picsum.photos/405/220?random=2"
    }
  ];

  const feedback = [
    {
      id: "feed_1",
      client: "Khan Bahadur",
      stars: "⭐⭐⭐⭐⭐",
      text: "Warsak Electronics is the absolute best UPS repair center in Peshawar. They analyzed my micro-controller gate signal line and fixed the continuous overload issue on my 1.5kW UPS within hours!",
      urduText: "وارثک الیکٹرانکس پشاور میں یو پی ایس کی بہترین دکان ہے۔ میرا اوورلوڈ کا مسئلہ انہوں نے چند گھنٹوں میں حل کر دیا!"
    },
    {
      id: "feed_2",
      client: "Muhammad Ali Peshawar",
      stars: "⭐⭐⭐⭐⭐",
      text: "Highly professional solar installation layout and neat home piping work. Clean calculations on load distribution.",
      urduText: "بہت ہی صاف ستھرا سولر کام اور بہترین لو ڈ کا حساب کتاب بتا یا۔"
    }
  ];

  return (
    <div className="flex flex-col h-full bg-[#0f172a] text-white overflow-y-auto pb-10">
      
      {/* Selection row */}
      <div className="bg-[#1e293b] px-4 pt-4 pb-2 border-b border-[#334155] sticky top-0 z-10">
        <div className="grid grid-cols-3 bg-[#0f172a] p-1 rounded-xl text-[10px] font-mono border border-[#334155]/60">
          <button
            onClick={() => setActiveMediaTab("training")}
            className={`py-2 rounded-lg transition-all cursor-pointer ${
              activeMediaTab === "training"
                ? "bg-[#1e3a8a] text-[#fbbf24] font-bold border border-[#fbbf24]/20"
                : "text-slate-400 hover:text-white"
            }`}
          >
            {language === "ur" ? "ویڈیو کورس" : "Tutorials"}
          </button>
          <button
            onClick={() => setActiveMediaTab("portfolio")}
            className={`py-2 rounded-lg transition-all cursor-pointer ${
              activeMediaTab === "portfolio"
                ? "bg-[#1e3a8a] text-[#fbbf24] font-bold border border-[#fbbf24]/20"
                : "text-slate-400 hover:text-white"
            }`}
          >
            {language === "ur" ? "پروجیکٹس گیلری" : "Portfolio"}
          </button>
          <button
            onClick={() => setActiveMediaTab("feedback")}
            className={`py-2 rounded-lg transition-all cursor-pointer ${
              activeMediaTab === "feedback"
                ? "bg-[#1e3a8a] text-[#fbbf24] font-bold border border-[#fbbf24]/20"
                : "text-slate-400 hover:text-white"
            }`}
          >
            {language === "ur" ? "کسٹمر ریویو" : "Feedback"}
          </button>
        </div>
      </div>

      <div className="p-4 space-y-4">
        
        {/* Tab 1: Video classes tutorials */}
        {activeMediaTab === "training" && (
          <div className="space-y-4 font-sans animate-fade-in">
            <div className="flex items-center gap-1.5 text-slate-400 text-[10px] uppercase tracking-wider font-mono">
              <BookOpen className="w-4 h-4 text-blue-450" />
              <span>{t.youtubeTutorials}</span>
            </div>

            {tutorials.map(tut => (
              <div key={tut.id} className="bg-[#1e293b] border border-[#334155] rounded-2xl overflow-hidden shadow-md">
                
                {/* Simulated video embed panel wrapper */}
                <div className="relative bg-[#0f172a] aspect-video flex items-center justify-center p-1 border-b border-[#334155] select-none">
                  {/* Mock high-fidelity visual layout simulating active play */}
                  <div className="absolute inset-0 bg-radial-[circle_at_center,rgba(251,191,36,0.06),transparent_70%] pointer-events-none" />
                  <div className="text-center z-10">
                    <button className="p-4 bg-[#fbbf24] text-slate-950 hover:bg-yellow-350 hover:scale-105 active:scale-95 transition-all rounded-full cursor-pointer flex justify-center items-center shadow-lg shadow-[#fbbf24]/20">
                      <Play className="w-5 h-5 fill-slate-950 ml-0.5" />
                    </button>
                    <span className="text-[10px] font-mono text-slate-400 block mt-2.5">Simulated Chapter Player</span>
                  </div>
                </div>

                <div className="p-4 space-y-2 text-xs">
                  <h4 className="font-bold text-slate-200 hover:text-[#fbbf24] leading-snug">
                    {tut.title}
                  </h4>
                  
                  <div className="flex gap-2.5 text-[10px] text-slate-400 font-mono">
                    <span className="text-[#fbbf24] font-bold">Inst: {tut.instructor}</span>
                    <span>•</span>
                    <span>{tut.views}</span>
                    <span>•</span>
                    <span>{tut.date}</span>
                  </div>
                </div>

              </div>
            ))}
          </div>
        )}

        {/* Tab 2: Architectural Project portfolios */}
        {activeMediaTab === "portfolio" && (
          <div className="space-y-4 font-sans animate-fade-in">
            <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-slate-404 font-mono">
              <Award className="w-4 h-4 text-[#fbbf24]" />
              <span>{t.galleryTitle}</span>
            </div>

            {portfolio.map(port => (
              <div key={port.id} className="bg-[#1e293b] border border-[#334155] rounded-2xl overflow-hidden shadow-md">
                <img
                  src={port.image}
                  alt={port.project}
                  className="w-full h-44 object-cover border-b border-[#334155] text-xs text-slate-400 bg-slate-950"
                  referrerPolicy="no-referrer"
                />

                <div className="p-4 space-y-1.5">
                  <div className="flex justify-between items-center text-[10px] font-mono text-slate-400">
                    <span className="text-blue-400 font-bold uppercase">WARSAK CENTRAL PROJECT</span>
                    <span>{port.date}</span>
                  </div>

                  <h4 className="font-bold text-sm text-[#fbbf24]">{port.project}</h4>
                  <p className="text-slate-300 text-xs leading-relaxed">{port.scope}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 3: Testimonials */}
        {activeMediaTab === "feedback" && (
          <div className="space-y-4 font-sans animate-fade-in">
            <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-slate-400 font-mono">
              <MessageSquare className="w-4 h-4 text-emerald-400" />
              <span>{t.feedbackTitle}</span>
            </div>

            {feedback.map(feed => (
              <div key={feed.id} className="bg-[#1e293b] border border-[#334155] rounded-2xl p-4 space-y-2 relative shadow-md">
                <div className="flex justify-between items-center bg-[#0f172a] py-1.5 px-3 rounded-lg border border-[#334155]/60">
                  <span className="font-bold text-xs text-slate-200">{feed.client}</span>
                  <span className="font-mono text-xs">{feed.stars}</span>
                </div>

                <div className="space-y-2 text-xs text-slate-300 pl-0.5 pt-1">
                  <p className="italic leading-relaxed">"{feed.text}"</p>
                  <p className="font-urdu text-[#fbbf24] leading-relaxed text-right border-t border-[#334155]/45 pt-2.5 pr-1">
                    "{feed.urduText}"
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>

    </div>
  );
};
