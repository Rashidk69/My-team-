/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Trophy, 
  Users, 
  Calendar, 
  Play, 
  Newspaper, 
  Star, 
  Settings, 
  ChevronRight, 
  Search, 
  Bell,
  Home,
  Plus,
  MoreVertical,
  ArrowLeft,
  Share2,
  Heart,
  Trash2,
  Edit2,
  Save,
  X,
  Lock,
  MapPin
} from 'lucide-react';
import { Player, Match, Highlight, NewsItem, Story } from './types';
import { PLAYERS, MATCHES, HIGHLIGHTS, NEWS, STORIES, CAROUSEL_IMAGES } from './constants';

// --- Components ---

const Logo = ({ className = "w-24 h-24", onLongPress }: { className?: string, onLongPress?: () => void }) => {
  const timerRef = useRef<any>(null);

  const handleStart = () => {
    if (onLongPress) {
      timerRef.current = setTimeout(onLongPress, 3000);
    }
  };

  const handleEnd = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
  };

  return (
    <div 
      className={`relative flex items-center justify-center cursor-pointer select-none group ${className}`}
      onMouseDown={handleStart}
      onMouseUp={handleEnd}
      onMouseLeave={handleEnd}
      onTouchStart={handleStart}
      onTouchEnd={handleEnd}
    >
      <div className="absolute inset-0 bg-primary rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition-opacity animate-pulse"></div>
      <div className="absolute inset-0 bg-primary/10 rounded-full scale-110 blur-md"></div>
      <img 
        src="https://i.ibb.co/n87hhjzJ/20250205-031515.png" 
        alt="Young Star Andarwali" 
        className="w-full h-full object-contain relative z-10 drop-shadow-[0_0_10px_rgba(250,204,21,0.5)]"
        referrerPolicy="no-referrer"
        onError={(e) => {
          (e.target as HTMLImageElement).src = 'https://picsum.photos/seed/cricket/200/200';
        }}
      />
    </div>
  );
};

const Button = ({ children, onClick, className = "", variant = "primary" }: any) => {
  const baseStyles = "px-6 py-3 rounded-xl font-black uppercase tracking-tighter transition-all duration-300 active:scale-95 flex items-center justify-center gap-2";
  const variants: any = {
    primary: "bg-primary text-black hover:bg-yellow-500 shadow-[0_0_20px_rgba(250,204,21,0.2)]",
    secondary: "bg-zinc-800 text-white hover:bg-zinc-700 border border-white/5",
    outline: "border-2 border-primary text-primary hover:bg-primary/10",
    ghost: "text-zinc-400 hover:text-primary"
  };
  
  return (
    <button onClick={onClick} className={`${baseStyles} ${variants[variant]} ${className}`}>
      {children}
    </button>
  );
};

const Card = ({ children, className = "", hover = false }: any) => (
  <div className={`bg-zinc-900/40 backdrop-blur-md border border-white/5 rounded-2xl p-4 transition-all duration-300 ${hover ? 'hover:border-primary/30 hover:bg-zinc-900/60' : ''} ${className}`}>
    {children}
  </div>
);

// --- Screens ---

export default function App() {
  const [screen, setScreen] = useState<'splash' | 'welcome' | 'dashboard' | 'matches' | 'squad' | 'highlights' | 'news' | 'favorite-xi' | 'settings' | 'admin-pin' | 'admin-panel'>('splash');
  const [favoriteXI, setFavoriteXI] = useState<Player[]>([]);
  
  // Persistence State
  const [players, setPlayers] = useState<Player[]>(() => JSON.parse(localStorage.getItem('ys_players') || '[]'));
  const [matches, setMatches] = useState<Match[]>(() => JSON.parse(localStorage.getItem('ys_matches') || '[]'));
  const [highlights, setHighlights] = useState<Highlight[]>(() => JSON.parse(localStorage.getItem('ys_highlights') || '[]'));
  const [news, setNews] = useState<NewsItem[]>(() => JSON.parse(localStorage.getItem('ys_news') || '[]'));
  const [stories, setStories] = useState<Story[]>(() => JSON.parse(localStorage.getItem('ys_stories') || '[]'));
  const [carouselImages, setCarouselImages] = useState<string[]>(() => JSON.parse(localStorage.getItem('ys_carousel') || '[]'));

  useEffect(() => {
    localStorage.setItem('ys_players', JSON.stringify(players));
    localStorage.setItem('ys_matches', JSON.stringify(matches));
    localStorage.setItem('ys_highlights', JSON.stringify(highlights));
    localStorage.setItem('ys_news', JSON.stringify(news));
    localStorage.setItem('ys_stories', JSON.stringify(stories));
    localStorage.setItem('ys_carousel', JSON.stringify(carouselImages));
  }, [players, matches, highlights, news, stories, carouselImages]);

  useEffect(() => {
    if (screen === 'splash') {
      const timer = setTimeout(() => setScreen('welcome'), 3000);
      return () => clearTimeout(timer);
    }
  }, [screen]);

  const toggleFavorite = (player: Player) => {
    if (favoriteXI.find(p => p.id === player.id)) {
      setFavoriteXI(favoriteXI.filter(p => p.id !== player.id));
    } else if (favoriteXI.length < 11) {
      setFavoriteXI([...favoriteXI, player]);
    }
  };

  const renderScreen = () => {
    switch (screen) {
      case 'splash': return <SplashScreen />;
      case 'welcome': return <WelcomeScreen onStart={() => setScreen('dashboard')} />;
      case 'dashboard': return <Dashboard setScreen={setScreen} players={players} matches={matches} stories={stories} carouselImages={carouselImages} />;
      case 'matches': return <MatchesScreen setScreen={setScreen} matches={matches} />;
      case 'squad': return <SquadScreen setScreen={setScreen} toggleFavorite={toggleFavorite} favoriteXI={favoriteXI} players={players} />;
      case 'highlights': return <HighlightsScreen setScreen={setScreen} highlights={highlights} />;
      case 'news': return <NewsScreen setScreen={setScreen} news={news} />;
      case 'favorite-xi': return <FavoriteXIScreen setScreen={setScreen} favoriteXI={favoriteXI} />;
      case 'settings': return <SettingsScreen setScreen={setScreen} onAdminPress={() => setScreen('admin-pin')} />;
      case 'admin-pin': return <AdminPinScreen onUnlock={() => setScreen('admin-panel')} onCancel={() => setScreen('dashboard')} />;
      case 'admin-panel': return (
        <AdminPanel 
          setScreen={setScreen}
          players={players} setPlayers={setPlayers}
          matches={matches} setMatches={setMatches}
          highlights={highlights} setHighlights={setHighlights}
          news={news} setNews={setNews}
          stories={stories} setStories={setStories}
          carouselImages={carouselImages} setCarouselImages={setCarouselImages}
        />
      );
      default: return <Dashboard setScreen={setScreen} players={players} matches={matches} stories={stories} carouselImages={carouselImages} />;
    }
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-yellow-400 selection:text-black">
      <AnimatePresence mode="wait">
        <motion.div
          key={screen}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className="max-w-md mx-auto min-h-screen relative overflow-hidden"
        >
          {renderScreen()}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

// --- Screen Implementations ---

function SplashScreen() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8 bg-gradient-to-b from-zinc-900 to-black">
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <Logo className="w-48 h-48" />
      </motion.div>
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-8 text-center"
      >
        <h1 className="text-3xl font-black tracking-tighter text-yellow-400 uppercase">Young Star</h1>
        <p className="text-zinc-500 font-medium tracking-widest uppercase text-sm">Andarwali Cricket Club</p>
      </motion.div>
      <div className="absolute bottom-12">
        <div className="w-12 h-1 bg-zinc-800 rounded-full overflow-hidden">
          <motion.div 
            initial={{ x: "-100%" }}
            animate={{ x: "100%" }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="w-full h-full bg-yellow-400"
          />
        </div>
      </div>
    </div>
  );
}

function WelcomeScreen({ onStart }: { onStart: () => void }) {
  return (
    <div className="flex flex-col min-h-screen p-8 bg-black relative overflow-hidden">
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=1200&q=80" 
          alt="Cricket Background" 
          className="w-full h-full object-cover opacity-40 scale-110 animate-pulse-slow"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-transparent"></div>
      </div>
      
      <div className="mt-auto relative z-10 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Logo className="w-24 h-24 mb-8" />
          <h2 className="text-6xl font-display tracking-tight leading-[0.85] mb-6">
            MANAGE YOUR <br />
            <span className="text-primary">CRICKET TEAM</span> <br />
            LIKE A PRO
          </h2>
          <p className="text-zinc-400 text-lg mb-10 max-w-xs font-medium leading-relaxed">
            The ultimate management tool for Young Star Andarwali. Track stats, matches, and build your dream team.
          </p>
          <Button onClick={onStart} className="w-full py-5 text-xl group">
            GET STARTED 
            <motion.div
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <ChevronRight size={24} />
            </motion.div>
          </Button>
        </motion.div>
      </div>
    </div>
  );
}

function Dashboard({ setScreen, players, matches, stories, carouselImages }: { setScreen: (s: any) => void, players: Player[], matches: Match[], stories: Story[], carouselImages: string[] }) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (carouselImages.length === 0) return;
    const interval = setInterval(() => {
      if (scrollRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
        if (scrollLeft + clientWidth >= scrollWidth - 10) {
          scrollRef.current.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          scrollRef.current.scrollBy({ left: clientWidth, behavior: 'smooth' });
        }
      }
    }, 4000);
    return () => clearInterval(interval);
  }, [carouselImages]);

  const topBatsmen = [...players].sort((a, b) => (b.stats.runs || 0) - (a.stats.runs || 0)).slice(0, 3);
  const topBowlers = [...players].sort((a, b) => (b.stats.wickets || 0) - (a.stats.wickets || 0)).slice(0, 3);
  const mostSixes = [...players].sort((a, b) => (b.stats.sixes || 0) - (a.stats.sixes || 0))[0];
  const mostWickets = [...players].sort((a, b) => (b.stats.wickets || 0) - (a.stats.wickets || 0))[0];

  return (
    <div className="pb-24">
      {/* Header */}
      <header className="p-6 flex items-center justify-between sticky top-0 bg-black/60 backdrop-blur-xl z-50 border-b border-white/5">
        <div className="flex items-center gap-3">
          <Logo className="w-10 h-10" onLongPress={() => setScreen('admin-pin')} />
          <div>
            <h1 className="font-display text-xl leading-none tracking-tight">YOUNG STAR</h1>
            <p className="text-[10px] text-zinc-500 font-black uppercase tracking-[0.2em]">Andarwali Club</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="p-2.5 bg-zinc-900/80 rounded-full text-zinc-400 hover:text-primary transition-colors border border-white/5">
            <Search size={18} />
          </button>
          <button className="p-2.5 bg-zinc-900/80 rounded-full text-zinc-400 hover:text-primary transition-colors border border-white/5 relative">
            <Bell size={18} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full ring-2 ring-black"></span>
          </button>
        </div>
      </header>

      {/* Stories */}
      <section className="px-6 mb-8 mt-4">
        <div className="flex gap-4 overflow-x-auto pb-2 no-scrollbar">
          <div className="flex flex-col items-center gap-2 flex-shrink-0">
            <div className="w-16 h-16 rounded-full bg-zinc-900 border-2 border-dashed border-zinc-800 flex items-center justify-center text-zinc-600 hover:border-primary/50 hover:text-primary transition-all cursor-pointer">
              <Plus size={24} />
            </div>
            <span className="text-[10px] font-black text-zinc-500 uppercase tracking-tighter">Your Story</span>
          </div>
          {stories.map(story => (
            <div key={story.id} className="flex flex-col items-center gap-2 flex-shrink-0 cursor-pointer group">
              <div className="w-16 h-16 rounded-full p-[2.5px] bg-gradient-to-tr from-primary to-yellow-600 group-hover:scale-105 transition-transform">
                <div className="w-full h-full rounded-full p-[2px] bg-black">
                  <img src={story.userImage} alt={story.userName} className="w-full h-full rounded-full object-cover brightness-110 contrast-110" referrerPolicy="no-referrer" />
                </div>
              </div>
              <span className="text-[10px] font-black text-zinc-400 uppercase tracking-tighter group-hover:text-white transition-colors">{story.userName.split(' ')[0]}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Auto Scrolling Carousel */}
      {carouselImages.length > 0 && (
        <section className="px-6 mb-8">
          <div 
            ref={scrollRef}
            className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar rounded-3xl border border-white/5"
          >
            {carouselImages.map((img, i) => (
              <div key={i} className="flex-shrink-0 w-full aspect-[16/10] snap-center relative group overflow-hidden">
                <img src={img} alt={`Slide ${i}`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
                <div className="absolute bottom-6 left-6">
                  <motion.span 
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="bg-primary text-black text-[10px] font-black px-2.5 py-1 rounded-md mb-2 inline-block shadow-lg"
                  >
                    FEATURED NEWS
                  </motion.span>
                  <motion.h3 
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-2xl font-display leading-none tracking-tight"
                  >
                    VICTORY IN <br /> THE FINALS
                  </motion.h3>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Quick Stats */}
      {players.length > 0 && (
        <section className="px-6 mb-8 grid grid-cols-2 gap-4">
          <Card hover className="flex flex-col items-center text-center py-6">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-4 border border-primary/20">
              <Trophy className="text-primary" size={24} />
            </div>
            <span className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] mb-1">Most Sixes</span>
            <p className="font-display text-xl tracking-tight mb-1">{mostSixes?.name.toUpperCase() || '-'}</p>
            <div className="bg-primary/20 px-3 py-1 rounded-full border border-primary/30">
              <p className="text-primary font-black text-xs uppercase tracking-tighter">{mostSixes?.stats.sixes || 0} Sixes</p>
            </div>
          </Card>
          <Card hover className="flex flex-col items-center text-center py-6">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-4 border border-primary/20">
              <Star className="text-primary" size={24} />
            </div>
            <span className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] mb-1">Most Wickets</span>
            <p className="font-display text-xl tracking-tight mb-1">{mostWickets?.name.toUpperCase() || '-'}</p>
            <div className="bg-primary/20 px-3 py-1 rounded-full border border-primary/30">
              <p className="text-primary font-black text-xs uppercase tracking-tighter">{mostWickets?.stats.wickets || 0} Wickets</p>
            </div>
          </Card>
        </section>
      )}

      {/* Top Players */}
      <section className="px-6 mb-8">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-display text-2xl tracking-tight">TOP PERFORMERS</h3>
          <button onClick={() => setScreen('squad')} className="text-primary text-[10px] font-black uppercase tracking-widest hover:underline">VIEW ALL</button>
        </div>
        
        <div className="space-y-6">
          <Card className="p-5 border-white/5 bg-zinc-900/20">
            <div className="text-[10px] font-black text-zinc-500 uppercase mb-5 flex items-center gap-3">
              <div className="w-1.5 h-1.5 bg-primary rounded-full shadow-[0_0_8px_rgba(250,204,21,0.5)]"></div> 
              Top 3 Batsmen
              <div className="h-[1px] flex-1 bg-white/5"></div>
            </div>
            <div className="space-y-5">
              {topBatsmen.map((p, i) => (
                <motion.div 
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  key={p.id} 
                  className="flex items-center justify-between group"
                >
                  <div className="flex items-center gap-4">
                    <span className="text-zinc-800 font-display text-3xl leading-none group-hover:text-primary/20 transition-colors">0{i+1}</span>
                    <div className="relative">
                      <div className="w-12 h-12 rounded-2xl overflow-hidden border border-white/10 group-hover:border-primary/50 transition-colors">
                        <img src={p.image} className="w-full h-full object-cover brightness-110 contrast-110 saturate-110" alt={p.name} referrerPolicy="no-referrer" />
                      </div>
                      <div className="absolute inset-0 rounded-2xl shadow-[inset_0_0_12px_rgba(0,0,0,0.6)]"></div>
                    </div>
                    <div>
                      <p className="font-display text-lg tracking-tight leading-none mb-1">{p.name.toUpperCase()}</p>
                      <p className="text-[9px] text-zinc-500 font-black uppercase tracking-widest">{p.role}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-display text-xl text-primary leading-none mb-1">{p.stats.runs}</p>
                    <p className="text-[8px] text-zinc-600 font-black uppercase tracking-tighter">RUNS</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>

          <Card className="p-5 border-white/5 bg-zinc-900/20">
            <div className="text-[10px] font-black text-zinc-500 uppercase mb-5 flex items-center gap-3">
              <div className="w-1.5 h-1.5 bg-primary rounded-full shadow-[0_0_8px_rgba(250,204,21,0.5)]"></div> 
              Top 3 Bowlers
              <div className="h-[1px] flex-1 bg-white/5"></div>
            </div>
            <div className="space-y-5">
              {topBowlers.map((p, i) => (
                <motion.div 
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  key={p.id} 
                  className="flex items-center justify-between group"
                >
                  <div className="flex items-center gap-4">
                    <span className="text-zinc-800 font-display text-3xl leading-none group-hover:text-primary/20 transition-colors">0{i+1}</span>
                    <div className="relative">
                      <div className="w-12 h-12 rounded-2xl overflow-hidden border border-white/10 group-hover:border-primary/50 transition-colors">
                        <img src={p.image} className="w-full h-full object-cover brightness-110 contrast-110 saturate-110" alt={p.name} referrerPolicy="no-referrer" />
                      </div>
                      <div className="absolute inset-0 rounded-2xl shadow-[inset_0_0_12px_rgba(0,0,0,0.6)]"></div>
                    </div>
                    <div>
                      <p className="font-display text-lg tracking-tight leading-none mb-1">{p.name.toUpperCase()}</p>
                      <p className="text-[9px] text-zinc-500 font-black uppercase tracking-widest">{p.role}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-display text-xl text-primary leading-none mb-1">{p.stats.wickets}</p>
                    <p className="text-[8px] text-zinc-600 font-black uppercase tracking-tighter">WICKETS</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>
        </div>
      </section>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-black/60 backdrop-blur-xl border-t border-white/5 px-8 py-4 flex justify-between items-center z-50 rounded-t-[2rem] shadow-[0_-10px_30px_rgba(0,0,0,0.5)]">
        <NavButton icon={<Home size={22} />} active label="Home" onClick={() => setScreen('dashboard')} />
        <NavButton icon={<Calendar size={22} />} label="Matches" onClick={() => setScreen('matches')} />
        <NavButton icon={<Users size={22} />} label="Squad" onClick={() => setScreen('squad')} />
        <NavButton icon={<Play size={22} />} label="Video" onClick={() => setScreen('highlights')} />
        <NavButton icon={<Settings size={22} />} label="Menu" onClick={() => setScreen('settings')} />
      </nav>
    </div>
  );
}

function NavButton({ icon, active, label, onClick }: any) {
  return (
    <button 
      onClick={onClick} 
      className={`flex flex-col items-center gap-1.5 transition-all duration-300 relative group ${active ? 'text-primary' : 'text-zinc-500 hover:text-zinc-300'}`}
    >
      {active && (
        <motion.div 
          layoutId="nav-active"
          className="absolute -top-4 w-8 h-1 bg-primary rounded-full shadow-[0_0_10px_rgba(250,204,21,0.5)]"
        />
      )}
      <div className={`transition-transform duration-300 ${active ? 'scale-110' : 'group-hover:scale-110'}`}>
        {icon}
      </div>
      <span className={`text-[9px] font-black uppercase tracking-widest transition-all ${active ? 'opacity-100' : 'opacity-50 group-hover:opacity-100'}`}>{label}</span>
    </button>
  );
}

function MatchesScreen({ setScreen, matches }: { setScreen: (s: any) => void, matches: Match[] }) {
  return (
    <div className="pb-24">
      <ScreenHeader title="MATCHES" onBack={() => setScreen('dashboard')} />
      <div className="p-6 space-y-6">
        {matches.length === 0 && (
          <div className="text-center py-20 text-zinc-600 font-black uppercase tracking-widest">No matches scheduled yet.</div>
        )}
        {matches.map(match => (
          <Card key={match.id} hover className="relative overflow-hidden border-white/5 bg-zinc-900/20">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${match.status === 'Live' ? 'bg-red-500 animate-pulse' : 'bg-zinc-600'}`}></div>
                <span className={`text-[10px] font-black uppercase tracking-widest ${
                  match.status === 'Live' ? 'text-red-500' : 
                  match.status === 'Upcoming' ? 'text-primary' : 'text-zinc-500'
                }`}>
                  {match.status}
                </span>
              </div>
              <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">{match.date} • {match.time}</span>
            </div>
            
            <div className="flex items-center justify-between gap-4 mb-8">
              <div className="flex flex-col items-center gap-3 flex-1">
                <div className="w-16 h-16 rounded-2xl bg-zinc-800/50 p-3 border border-white/5 shadow-xl">
                  <Logo className="w-full h-full" />
                </div>
                <span className="font-display text-sm text-center uppercase tracking-tight">YOUNG STAR</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <div className="text-zinc-800 font-display text-4xl italic leading-none">VS</div>
                <div className="h-8 w-[1px] bg-gradient-to-b from-transparent via-zinc-800 to-transparent"></div>
              </div>
              <div className="flex flex-col items-center gap-3 flex-1">
                <div className="w-16 h-16 rounded-2xl bg-zinc-800/50 p-3 border border-white/5 shadow-xl">
                  <img src={match.opponentLogo} className="w-full h-full object-contain" alt={match.opponent} referrerPolicy="no-referrer" />
                </div>
                <span className="font-display text-sm text-center uppercase tracking-tight">{match.opponent}</span>
              </div>
            </div>

            {match.score && (
              <div className="text-center mb-6 bg-black/40 py-3 rounded-2xl border border-white/5">
                <p className="text-3xl font-display text-primary tracking-tight">{match.score}</p>
              </div>
            )}

            <div className="flex items-center justify-center gap-3 text-[10px] font-black text-zinc-500 uppercase tracking-widest">
              <MapPin size={14} className="text-primary" /> {match.venue}
            </div>

            {match.result && (
              <div className="mt-6 pt-6 border-t border-white/5 text-center">
                <p className="text-primary font-black text-xs uppercase tracking-[0.2em]">{match.result}</p>
              </div>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}

function SquadScreen({ setScreen, toggleFavorite, favoriteXI, players }: { setScreen: (s: any) => void, toggleFavorite: (p: Player) => void, favoriteXI: Player[], players: Player[] }) {
  const [filter, setFilter] = useState<string>('All');
  const roles = ['All', 'Batsman', 'Bowler', 'All-rounder', 'Wicketkeeper'];

  const filteredPlayers = filter === 'All' ? players : players.filter(p => p.role === filter);

  return (
    <div className="pb-24">
      <ScreenHeader title="SQUAD" onBack={() => setScreen('dashboard')} />
      
      <div className="px-6 py-4 flex gap-2 overflow-x-auto no-scrollbar sticky top-16 bg-black/80 backdrop-blur-md z-40 border-b border-white/5">
        {roles.map(role => (
          <button
            key={role}
            onClick={() => setFilter(role)}
            className={`px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest whitespace-nowrap transition-all duration-300 ${
              filter === role ? 'bg-primary text-black shadow-[0_0_15px_rgba(250,204,21,0.3)]' : 'bg-zinc-900/50 text-zinc-500 border border-white/5'
            }`}
          >
            {role}
          </button>
        ))}
      </div>

      {players.length === 0 && (
        <div className="text-center py-20 text-zinc-600 font-black uppercase tracking-widest">No players in squad yet.</div>
      )}

      <div className="p-6 grid grid-cols-2 gap-4">
        {filteredPlayers.map(player => (
          <Card key={player.id} className="p-0 overflow-hidden group border-white/10 hover:border-primary/50">
            <div className="relative aspect-[3/4] overflow-hidden">
              <img 
                src={player.image} 
                className="w-full h-full object-cover brightness-105 contrast-110 saturate-110 group-hover:scale-110 transition-all duration-700 ease-out" 
                alt={player.name} 
                referrerPolicy="no-referrer" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80"></div>
              <div className="absolute inset-0 ring-1 ring-inset ring-white/10"></div>
              <button 
                onClick={() => toggleFavorite(player)}
                className={`absolute top-3 right-3 p-2.5 rounded-full backdrop-blur-md transition-all duration-300 ${
                  favoriteXI.find(p => p.id === player.id) ? 'bg-primary text-black scale-110' : 'bg-black/40 text-white hover:bg-black/60'
                }`}
              >
                <Heart size={16} fill={favoriteXI.find(p => p.id === player.id) ? 'currentColor' : 'none'} />
              </button>
              <div className="absolute bottom-4 left-4">
                <p className="font-display text-lg leading-none mb-1 tracking-tight">{player.name.toUpperCase()}</p>
                <div className="inline-block bg-primary/20 backdrop-blur-md px-2 py-0.5 rounded border border-primary/30">
                  <p className="text-primary text-[8px] font-black uppercase tracking-widest">{player.role}</p>
                </div>
              </div>
            </div>
            <div className="p-3 grid grid-cols-4 gap-1 bg-zinc-900/80 border-t border-white/5">
              <div className="text-center">
                <p className="text-[7px] text-zinc-500 font-black uppercase tracking-tighter">Runs</p>
                <p className="font-display text-xs text-white">{player.stats.runs || '0'}</p>
              </div>
              <div className="text-center">
                <p className="text-[7px] text-zinc-500 font-black uppercase tracking-tighter">Wkts</p>
                <p className="font-display text-xs text-white">{player.stats.wickets || '0'}</p>
              </div>
              <div className="text-center">
                <p className="text-[7px] text-zinc-500 font-black uppercase tracking-tighter">Avg</p>
                <p className="font-display text-xs text-white">{player.stats.average || '0'}</p>
              </div>
              <div className="text-center">
                <p className="text-[7px] text-zinc-500 font-black uppercase tracking-tighter">S/R</p>
                <p className="font-display text-xs text-white">{player.stats.strikeRate || '0'}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="fixed bottom-24 right-6 z-50">
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setScreen('favorite-xi')}
          className="bg-primary text-black px-6 py-4 rounded-full shadow-[0_10px_30px_rgba(250,204,21,0.4)] flex items-center gap-3 font-black text-sm uppercase tracking-tighter"
        >
          <div className="relative">
            <Star size={20} fill="currentColor" />
            <motion.div 
              animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute inset-0 bg-black rounded-full"
            />
          </div>
          MY XI <span className="bg-black/10 px-2 py-0.5 rounded-full">{favoriteXI.length}</span>
        </motion.button>
      </div>
    </div>
  );
}

function HighlightsScreen({ setScreen, highlights }: { setScreen: (s: any) => void, highlights: Highlight[] }) {
  return (
    <div className="pb-24">
      <ScreenHeader title="HIGHLIGHTS" onBack={() => setScreen('dashboard')} />
      <div className="p-6 space-y-8">
        {highlights.length === 0 && (
          <div className="text-center py-20 text-zinc-600 font-black uppercase tracking-widest">No highlights available yet.</div>
        )}
        {highlights.map(item => (
          <div key={item.id} className="group cursor-pointer">
            <div className="relative aspect-video rounded-3xl overflow-hidden mb-4 border border-white/5 shadow-2xl">
              <img src={item.thumbnail} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out" alt={item.title} referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div 
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-black shadow-[0_0_30px_rgba(250,204,21,0.4)] scale-90 group-hover:scale-100 transition-all duration-300"
                >
                  <Play size={32} fill="currentColor" className="ml-1" />
                </motion.div>
              </div>
              <div className="absolute bottom-4 right-4 bg-black/80 backdrop-blur-md px-3 py-1 rounded-lg text-[10px] font-black tracking-widest border border-white/10">
                {item.duration}
              </div>
            </div>
            <h3 className="font-display text-xl leading-tight mb-2 group-hover:text-primary transition-colors tracking-tight">{item.title}</h3>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
              <p className="text-zinc-500 text-[10px] font-black uppercase tracking-widest">{item.date} • Cricket Highlights</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function NewsScreen({ setScreen, news }: { setScreen: (s: any) => void, news: NewsItem[] }) {
  return (
    <div className="pb-24">
      <ScreenHeader title="LATEST NEWS" onBack={() => setScreen('dashboard')} />
      <div className="p-6 space-y-10">
        {news.length === 0 && (
          <div className="text-center py-20 text-zinc-600 font-black uppercase tracking-widest">No news updates yet.</div>
        )}
        {news.map(item => (
          <div key={item.id} className="flex flex-col gap-6 group">
            <div className="relative overflow-hidden rounded-3xl border border-white/5">
              <img src={item.image} className="w-full aspect-[16/10] object-cover group-hover:scale-105 transition-transform duration-700" alt={item.title} referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            </div>
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="bg-primary/20 text-primary text-[9px] font-black uppercase tracking-[0.2em] px-2.5 py-1 rounded-md border border-primary/20">TEAM UPDATE</span>
                <div className="h-[1px] flex-1 bg-white/5"></div>
              </div>
              <h3 className="text-3xl font-display leading-[0.9] mb-4 tracking-tight group-hover:text-primary transition-colors">{item.title}</h3>
              <p className="text-zinc-400 text-sm leading-relaxed mb-6 font-medium">{item.summary}</p>
              <div className="flex items-center justify-between pt-4 border-t border-white/5">
                <div className="flex items-center gap-2">
                  <Calendar size={12} className="text-zinc-600" />
                  <p className="text-zinc-600 text-[10px] font-black uppercase tracking-widest">{item.date}</p>
                </div>
                <button className="text-primary text-xs font-black flex items-center gap-2 group/btn uppercase tracking-tighter">
                  READ ARTICLE 
                  <ChevronRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function FavoriteXIScreen({ setScreen, favoriteXI }: { setScreen: (s: any) => void, favoriteXI: Player[] }) {
  return (
    <div className="pb-24">
      <ScreenHeader title="FAVORITE XI" onBack={() => setScreen('squad')} />
      
      <div className="p-6">
        <div className="relative aspect-[2/3] bg-zinc-900/50 rounded-[2.5rem] border-4 border-zinc-800/50 overflow-hidden mb-10 shadow-2xl backdrop-blur-sm">
          {/* Pitch Markings */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 right-0 h-1/2 border-b-2 border-white/50"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 border-2 border-white/50 rounded-full"></div>
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-64 h-32 border-t-2 border-l-2 border-r-2 border-white/50"></div>
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 border-b-2 border-l-2 border-r-2 border-white/50"></div>
          </div>
          
          <div className="absolute inset-0 p-6 flex flex-col justify-between z-10">
            <div className="flex justify-center gap-8">
              {favoriteXI.slice(0, 2).map(p => <div key={p.id}><XIPlayer player={p} /></div>)}
            </div>
            <div className="flex justify-around">
              {favoriteXI.slice(2, 5).map(p => <div key={p.id}><XIPlayer player={p} /></div>)}
            </div>
            <div className="flex justify-around">
              {favoriteXI.slice(5, 8).map(p => <div key={p.id}><XIPlayer player={p} /></div>)}
            </div>
            <div className="flex justify-center gap-8">
              {favoriteXI.slice(8, 11).map(p => <div key={p.id}><XIPlayer player={p} /></div>)}
            </div>
          </div>

          {favoriteXI.length === 0 && (
            <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center bg-black/40 backdrop-blur-sm">
              <div className="w-20 h-20 rounded-full bg-zinc-800/50 flex items-center justify-center mb-6 border border-white/5">
                <Star size={40} className="text-zinc-600" />
              </div>
              <p className="text-zinc-400 font-black uppercase tracking-widest text-sm leading-relaxed">No players selected yet.<br /><span className="text-zinc-600 text-xs">Go to Squad to pick your Favorite XI.</span></p>
            </div>
          )}
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-display text-2xl tracking-tight">SELECTED SQUAD</h3>
            <span className="bg-primary text-black px-3 py-1 rounded-lg font-black text-xs">{favoriteXI.length}/11</span>
          </div>
          {favoriteXI.map(p => (
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              key={p.id} 
              className="flex items-center justify-between bg-zinc-900/40 p-4 rounded-2xl border border-white/5 group hover:border-primary/30 transition-all"
            >
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className="w-12 h-12 rounded-2xl overflow-hidden border border-white/10">
                    <img src={p.image} className="w-full h-full object-cover brightness-110 contrast-110 saturate-110" alt={p.name} />
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-primary rounded-full flex items-center justify-center border-2 border-black">
                    <Star size={10} fill="black" />
                  </div>
                </div>
                <div>
                  <p className="font-display text-lg tracking-tight leading-none mb-1">{p.name.toUpperCase()}</p>
                  <p className="text-[10px] text-zinc-500 font-black uppercase tracking-widest">{p.role}</p>
                </div>
              </div>
              <div className="flex flex-col items-end">
                <p className="text-primary font-display text-lg leading-none">{p.stats.runs || '0'}</p>
                <p className="text-[8px] text-zinc-600 font-black uppercase tracking-tighter">TOTAL RUNS</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

function XIPlayer({ player }: { player: Player }) {
  return (
    <motion.div 
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      className="flex flex-col items-center gap-2 group"
    >
      <div className="relative">
        <div className="w-14 h-14 rounded-2xl border-2 border-primary p-[2.5px] bg-black shadow-[0_0_20px_rgba(250,204,21,0.2)] group-hover:shadow-[0_0_30px_rgba(250,204,21,0.4)] transition-all duration-500 overflow-hidden">
          <img src={player.image} className="w-full h-full rounded-xl object-cover brightness-110 contrast-110 saturate-110 group-hover:scale-110 transition-transform duration-500" alt={player.name} referrerPolicy="no-referrer" />
        </div>
        <div className="absolute -top-2 -right-2 w-6 h-6 bg-primary rounded-lg flex items-center justify-center border-2 border-black shadow-lg">
          <Star size={12} fill="black" />
        </div>
      </div>
      <div className="bg-black/80 backdrop-blur-md border border-white/10 px-2 py-0.5 rounded-md shadow-xl">
        <span className="text-[9px] font-black text-white truncate max-w-[60px] uppercase tracking-tighter">{player.name.split(' ')[0]}</span>
      </div>
    </motion.div>
  );
}

function SettingsScreen({ setScreen, onAdminPress }: { setScreen: (s: any) => void, onAdminPress: () => void }) {
  return (
    <div className="pb-24">
      <ScreenHeader title="SETTINGS" onBack={() => setScreen('dashboard')} />
      <div className="p-6 space-y-6">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-20 h-20 rounded-2xl bg-yellow-400 p-1">
            <img src="https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=200&h=200&fit=crop" className="w-full h-full rounded-xl object-cover" alt="Profile" referrerPolicy="no-referrer" />
          </div>
          <div>
            <h3 className="text-xl font-black">Rashid Khan</h3>
            <p className="text-zinc-500 text-sm font-bold">Team Manager</p>
            <button className="text-yellow-400 text-xs font-bold mt-1">Edit Profile</button>
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-[10px] font-bold text-zinc-500 uppercase px-2 mb-2">Account</p>
          <SettingsItem icon={<Bell size={20} />} label="Notifications" />
          <SettingsItem icon={<Heart size={20} />} label="My Favorites" />
          <SettingsItem icon={<Calendar size={20} />} label="Match Reminders" />
        </div>

        <div className="space-y-2">
          <p className="text-[10px] font-bold text-zinc-500 uppercase px-2 mb-2">App Settings</p>
          <SettingsItem icon={<Play size={20} />} label="Video Quality" />
          <SettingsItem icon={<Share2 size={20} />} label="Share App" />
          <SettingsItem icon={<Star size={20} />} label="Rate Us" />
          <SettingsItem icon={<Lock size={20} />} label="Admin Access" onClick={onAdminPress} />
        </div>

        <Button variant="secondary" className="w-full text-red-500 hover:bg-red-500/10 hover:text-red-500 border border-transparent hover:border-red-500/20">
          LOGOUT
        </Button>

        <div className="text-center pt-8">
          <Logo className="w-12 h-12 mx-auto mb-2 opacity-20" />
          <p className="text-zinc-700 text-[10px] font-bold">VERSION 2.4.0 (BUILD 102)</p>
          <p className="text-zinc-800 text-[8px] font-bold mt-1">© 2026 YOUNG STAR ANDARWALI</p>
        </div>
      </div>
    </div>
  );
}

function SettingsItem({ icon, label, onClick }: any) {
  return (
    <button onClick={onClick} className="w-full flex items-center justify-between p-4 bg-zinc-900/50 rounded-2xl border border-zinc-800 hover:bg-zinc-800 transition-colors">
      <div className="flex items-center gap-3">
        <div className="text-zinc-400">{icon}</div>
        <span className="font-bold text-sm">{label}</span>
      </div>
      <ChevronRight size={18} className="text-zinc-700" />
    </button>
  );
}

function ScreenHeader({ title, onBack }: { title: string, onBack: () => void }) {
  return (
    <header className="p-6 flex items-center gap-4 sticky top-0 bg-black/80 backdrop-blur-md z-50">
      <button onClick={onBack} className="p-2 bg-zinc-900 rounded-full text-zinc-400 hover:text-yellow-400">
        <ArrowLeft size={20} />
      </button>
      <h1 className="font-black text-xl tracking-tighter">{title}</h1>
    </header>
  );
}

function AdminPinScreen({ onUnlock, onCancel }: { onUnlock: () => void, onCancel: () => void }) {
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);

  const handlePin = (val: string) => {
    if (pin.length < 4) {
      const newPin = pin + val;
      setPin(newPin);
      if (newPin === '1036') {
        onUnlock();
      } else if (newPin.length === 4) {
        setError(true);
        setTimeout(() => {
          setPin('');
          setError(false);
        }, 1000);
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 bg-black">
      <Logo className="w-24 h-24 mb-8" />
      <h2 className="text-2xl font-black mb-2">ADMIN ACCESS</h2>
      <p className="text-zinc-500 text-sm mb-8">Enter PIN to unlock control panel</p>
      
      <div className="flex gap-4 mb-12">
        {[0, 1, 2, 3].map(i => (
          <div 
            key={i} 
            className={`w-4 h-4 rounded-full border-2 transition-all ${
              error ? 'bg-red-500 border-red-500' : 
              pin.length > i ? 'bg-yellow-400 border-yellow-400' : 'border-zinc-800'
            }`}
          />
        ))}
      </div>

      <div className="grid grid-cols-3 gap-6">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => (
          <button 
            key={n} 
            onClick={() => handlePin(n.toString())}
            className="w-16 h-16 rounded-full bg-zinc-900 flex items-center justify-center text-xl font-bold active:bg-yellow-400 active:text-black transition-colors"
          >
            {n}
          </button>
        ))}
        <div />
        <button 
          onClick={() => handlePin('0')}
          className="w-16 h-16 rounded-full bg-zinc-900 flex items-center justify-center text-xl font-bold active:bg-yellow-400 active:text-black transition-colors"
        >
          0
        </button>
        <button onClick={onCancel} className="w-16 h-16 rounded-full flex items-center justify-center text-zinc-600 font-bold active:text-white">
          <X size={24} />
        </button>
      </div>
    </div>
  );
}

function AdminPanel({ 
  setScreen, 
  players, setPlayers, 
  matches, setMatches,
  highlights, setHighlights,
  news, setNews,
  stories, setStories,
  carouselImages, setCarouselImages
}: any) {
  const [tab, setTab] = useState<'players' | 'matches' | 'stories' | 'news' | 'carousel'>('players');
  const [editing, setEditing] = useState<any>(null);

  const save = (type: string, item: any) => {
    if (type === 'players') {
      if (item.id) setPlayers(players.map((p: any) => p.id === item.id ? item : p));
      else setPlayers([...players, { ...item, id: Date.now().toString() }]);
    } else if (type === 'matches') {
      if (item.id) setMatches(matches.map((m: any) => m.id === item.id ? item : m));
      else setMatches([...matches, { ...item, id: Date.now().toString() }]);
    } else if (type === 'stories') {
      if (item.id) setStories(stories.map((s: any) => s.id === item.id ? item : s));
      else setStories([...stories, { ...item, id: Date.now().toString() }]);
    } else if (type === 'news') {
      if (item.id) setNews(news.map((n: any) => n.id === item.id ? item : n));
      else setNews([...news, { ...item, id: Date.now().toString() }]);
    }
    setEditing(null);
  };

  const remove = (type: string, id: string) => {
    if (type === 'players') setPlayers(players.filter((p: any) => p.id !== id));
    if (type === 'matches') setMatches(matches.filter((m: any) => m.id !== id));
    if (type === 'stories') setStories(stories.filter((s: any) => s.id !== id));
    if (type === 'news') setNews(news.filter((n: any) => n.id !== id));
  };

  return (
    <div className="pb-24">
      <header className="p-6 flex items-center justify-between sticky top-0 bg-black/80 backdrop-blur-md z-50">
        <div className="flex items-center gap-3">
          <Logo className="w-10 h-10" />
          <h1 className="font-black text-xl tracking-tighter">ADMIN PANEL</h1>
        </div>
        <button onClick={() => setScreen('dashboard')} className="p-2 bg-zinc-900 rounded-full text-zinc-400">
          <X size={20} />
        </button>
      </header>

      <div className="px-6 py-4 flex gap-2 overflow-x-auto no-scrollbar border-b border-zinc-800">
        {['players', 'matches', 'stories', 'news', 'carousel'].map((t: any) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2 rounded-full text-xs font-bold uppercase transition-colors ${
              tab === t ? 'bg-yellow-400 text-black' : 'bg-zinc-900 text-zinc-500'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="p-6">
        {tab === 'players' && (
          <div className="space-y-4">
            <Button onClick={() => setEditing({ name: '', role: 'Batsman', image: '', stats: { matches: 0, runs: 0, wickets: 0, sixes: 0, average: 0, strikeRate: 0 } })} className="w-full">
              <Plus size={20} /> ADD NEW PLAYER
            </Button>
            {players.map((p: any) => (
              <div key={p.id} className="flex items-center justify-between bg-zinc-900 p-4 rounded-2xl">
                <div className="flex items-center gap-3">
                  <img src={p.image} className="w-10 h-10 rounded-full object-cover" alt="" referrerPolicy="no-referrer" />
                  <div>
                    <p className="font-bold">{p.name}</p>
                    <p className="text-[10px] text-zinc-500 uppercase">{p.role}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => setEditing(p)} className="p-2 text-zinc-400 hover:text-yellow-400"><Edit2 size={18} /></button>
                  <button onClick={() => remove('players', p.id)} className="p-2 text-zinc-400 hover:text-red-500"><Trash2 size={18} /></button>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === 'matches' && (
          <div className="space-y-4">
            <Button onClick={() => setEditing({ opponent: '', opponentLogo: '', date: '', time: '', venue: '', status: 'Upcoming' })} className="w-full">
              <Plus size={20} /> CREATE MATCH
            </Button>
            {matches.map((m: any) => (
              <div key={m.id} className="bg-zinc-900 p-4 rounded-2xl">
                <div className="flex justify-between items-start mb-2">
                  <p className="font-black">{m.opponent.toUpperCase()}</p>
                  <span className="text-[10px] bg-yellow-400 text-black px-2 py-1 rounded font-bold">{m.status}</span>
                </div>
                <p className="text-xs text-zinc-500">{m.date} • {m.time}</p>
                <div className="flex justify-end gap-2 mt-2">
                  <button onClick={() => setEditing(m)} className="p-2 text-zinc-400 hover:text-yellow-400"><Edit2 size={18} /></button>
                  <button onClick={() => remove('matches', m.id)} className="p-2 text-zinc-400 hover:text-red-500"><Trash2 size={18} /></button>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === 'stories' && (
          <div className="space-y-4">
            <Button onClick={() => setEditing({ userName: '', userImage: '', storyImage: '' })} className="w-full">
              <Plus size={20} /> ADD STORY
            </Button>
            {stories.map((s: any) => (
              <div key={s.id} className="flex items-center justify-between bg-zinc-900 p-4 rounded-2xl">
                <div className="flex items-center gap-3">
                  <img src={s.userImage} className="w-10 h-10 rounded-full object-cover" alt="" referrerPolicy="no-referrer" />
                  <p className="font-bold">{s.userName}</p>
                </div>
                <button onClick={() => remove('stories', s.id)} className="p-2 text-zinc-400 hover:text-red-500"><Trash2 size={18} /></button>
              </div>
            ))}
          </div>
        )}

        {tab === 'news' && (
          <div className="space-y-4">
            <Button onClick={() => setEditing({ title: '', summary: '', image: '', date: '' })} className="w-full">
              <Plus size={20} /> CREATE NEWS
            </Button>
            {news.map((n: any) => (
              <div key={n.id} className="bg-zinc-900 p-4 rounded-2xl">
                <p className="font-bold mb-1">{n.title}</p>
                <p className="text-xs text-zinc-500">{n.date}</p>
                <div className="flex justify-end gap-2 mt-2">
                  <button onClick={() => setEditing(n)} className="p-2 text-zinc-400 hover:text-yellow-400"><Edit2 size={18} /></button>
                  <button onClick={() => remove('news', n.id)} className="p-2 text-zinc-400 hover:text-red-500"><Trash2 size={18} /></button>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === 'carousel' && (
          <div className="space-y-4">
            <div className="flex gap-2">
              <input 
                id="carousel-input"
                type="text" 
                placeholder="Image URL" 
                className="flex-1 bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-2 text-sm focus:border-yellow-400 outline-none"
              />
              <Button onClick={() => {
                const input = document.getElementById('carousel-input') as HTMLInputElement;
                if (input.value) {
                  setCarouselImages([...carouselImages, input.value]);
                  input.value = '';
                }
              }}>ADD</Button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {carouselImages.map((img: string, i: number) => (
                <div key={i} className="relative aspect-video rounded-xl overflow-hidden group">
                  <img src={img} className="w-full h-full object-cover" alt="" referrerPolicy="no-referrer" />
                  <button 
                    onClick={() => setCarouselImages(carouselImages.filter((_: any, idx: number) => idx !== i))}
                    className="absolute top-2 right-2 p-1 bg-black/50 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Editor Modal */}
      {editing && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-md z-[100] p-6 overflow-y-auto">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-black uppercase">EDIT {tab.slice(0, -1)}</h2>
            <button onClick={() => setEditing(null)} className="p-2 bg-zinc-900 rounded-full"><X size={20} /></button>
          </div>
          
          <div className="space-y-6">
            {tab === 'players' && (
              <>
                <Input label="Player Name" value={editing.name} onChange={(v: any) => setEditing({...editing, name: v})} />
                <div className="grid grid-cols-2 gap-4">
                  <Select label="Role" value={editing.role} options={['Batsman', 'Bowler', 'All-rounder', 'Wicketkeeper']} onChange={(v: any) => setEditing({...editing, role: v})} />
                  <Input label="Image URL" value={editing.image} onChange={(v: any) => setEditing({...editing, image: v})} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <Input label="Runs" type="number" value={editing.stats.runs} onChange={(v: any) => setEditing({...editing, stats: {...editing.stats, runs: parseInt(v)}})} />
                  <Input label="Wickets" type="number" value={editing.stats.wickets} onChange={(v: any) => setEditing({...editing, stats: {...editing.stats, wickets: parseInt(v)}})} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <Input label="Sixes" type="number" value={editing.stats.sixes} onChange={(v: any) => setEditing({...editing, stats: {...editing.stats, sixes: parseInt(v)}})} />
                  <Input label="Matches" type="number" value={editing.stats.matches} onChange={(v: any) => setEditing({...editing, stats: {...editing.stats, matches: parseInt(v)}})} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <Input label="Average" type="number" step="0.01" value={editing.stats.average} onChange={(v: any) => setEditing({...editing, stats: {...editing.stats, average: parseFloat(v)}})} />
                  <Input label="Strike Rate" type="number" step="0.01" value={editing.stats.strikeRate} onChange={(v: any) => setEditing({...editing, stats: {...editing.stats, strikeRate: parseFloat(v)}})} />
                </div>
              </>
            )}

            {tab === 'matches' && (
              <>
                <Input label="Opponent Name" value={editing.opponent} onChange={(v: any) => setEditing({...editing, opponent: v})} />
                <Input label="Opponent Logo URL" value={editing.opponentLogo} onChange={(v: any) => setEditing({...editing, opponentLogo: v})} />
                <div className="grid grid-cols-2 gap-4">
                  <Input label="Date" value={editing.date} onChange={(v: any) => setEditing({...editing, date: v})} />
                  <Input label="Time" value={editing.time} onChange={(v: any) => setEditing({...editing, time: v})} />
                </div>
                <Input label="Venue" value={editing.venue} onChange={(v: any) => setEditing({...editing, venue: v})} />
                <Select label="Status" value={editing.status} options={['Upcoming', 'Live', 'Completed']} onChange={(v: any) => setEditing({...editing, status: v})} />
                {editing.status !== 'Upcoming' && (
                  <>
                    <Input label="Score (e.g. 145/4)" value={editing.score} onChange={(v: any) => setEditing({...editing, score: v})} />
                    <Input label="Result (e.g. Won by 20 runs)" value={editing.result} onChange={(v: any) => setEditing({...editing, result: v})} />
                  </>
                )}
              </>
            )}

            {tab === 'stories' && (
              <>
                <Input label="User Name" value={editing.userName} onChange={(v: any) => setEditing({...editing, userName: v})} />
                <Input label="User Image URL" value={editing.userImage} onChange={(v: any) => setEditing({...editing, userImage: v})} />
                <Input label="Story Image URL" value={editing.storyImage} onChange={(v: any) => setEditing({...editing, storyImage: v})} />
              </>
            )}

            {tab === 'news' && (
              <>
                <Input label="Title" value={editing.title} onChange={(v: any) => setEditing({...editing, title: v})} />
                <Input label="Summary" value={editing.summary} onChange={(v: any) => setEditing({...editing, summary: v})} />
                <Input label="Image URL" value={editing.image} onChange={(v: any) => setEditing({...editing, image: v})} />
                <Input label="Date" value={editing.date} onChange={(v: any) => setEditing({...editing, date: v})} />
              </>
            )}

            <Button onClick={() => save(tab, editing)} className="w-full py-4">
              <Save size={20} /> SAVE CHANGES
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

function Input({ label, value, onChange, type = "text", step }: any) {
  return (
    <div className="space-y-1">
      <label className="text-[10px] font-bold text-zinc-500 uppercase px-1">{label}</label>
      <input 
        type={type}
        step={step}
        value={value} 
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-sm focus:border-yellow-400 outline-none transition-colors" 
      />
    </div>
  );
}

function Select({ label, value, options, onChange }: any) {
  return (
    <div className="space-y-1">
      <label className="text-[10px] font-bold text-zinc-500 uppercase px-1">{label}</label>
      <select 
        value={value} 
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-sm focus:border-yellow-400 outline-none transition-colors appearance-none"
      >
        {options.map((o: any) => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  );
}
