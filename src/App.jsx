import React, { useState, useEffect } from 'react';
import { supabase } from './lib/supabaseClient';
import {
  Crosshair, Shield, Swords, Trophy, Zap,
  X, ExternalLink, Gamepad2, Radio, Flame
} from 'lucide-react';

const KARL_DEFAULT_WORKS = [
  {
    id: 1,
    title: '5-Man Ranked Draft & Macro Callout Tracker',
    category: 'Esports_Ops',
    tools: 'React • Tailwind CSS • Match Analytics',
    description: 'Tactical match-review and composition board built for coordinating Mobile Legends scrims, objective timers, and lane rotations.',
    image_url: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 2,
    title: 'Campus Esports Bracket & Roster Portal',
    category: 'Web_App',
    tools: 'React • Supabase • Tournament UI',
    description: 'Web-based bracket and team roster dashboard designed for smooth squad registration, match schedules, and live standings.',
    image_url: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 3,
    title: 'Low-Latency Scrim Lobby & Comms Setup',
    category: 'Infrastructure',
    tools: 'Network Routing • Voice Comms • Packet Tuning',
    description: 'Configured stable local routing and bandwidth prioritization to keep ping consistent during high-stakes Mobile Legends matches.',
    image_url: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=1000&q=80',
  },
];

export default function App() {
  const [works, setWorks] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeProject, setActiveProject] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPortfolioData();
  }, []);

  async function loadPortfolioData() {
    setLoading(true);
    const { data, error } = await supabase
      .from('portfolio_items')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error && data && data.length > 0) {
      setWorks(data);
    } else {
      setWorks(KARL_DEFAULT_WORKS);
    }
    setLoading(false);
  }

  const displayedWorks = selectedCategory === 'All'
    ? works
    : works.filter((w) => w.category === selectedCategory);

  return (
    <div className="min-h-screen bg-[#09090D] text-zinc-100 font-sans selection:bg-rose-600 selection:text-white flex flex-col lg:flex-row">
      
      {/* LEFT ESPORTS SIDEBAR */}
      <aside className="lg:w-80 xl:w-96 lg:h-screen lg:sticky lg:top-0 bg-gradient-to-b from-[#140B10] via-[#0F0F16] to-[#09090D] border-b lg:border-b-0 lg:border-r border-rose-500/20 p-8 flex flex-col justify-between z-30">
        <div className="space-y-8">
          {/* PLAYER TAG & STATUS */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-lg bg-gradient-to-br from-rose-600 to-amber-500 text-white font-black flex items-center justify-center text-base shadow-lg shadow-rose-600/30 skew-x-[-6deg]">
                KLP
              </div>
              <div>
                <span className="block text-xs font-mono text-amber-400 uppercase tracking-wider">
                  MLBB_Roster // Core
                </span>
                <span className="text-[11px] font-mono text-zinc-400">BSIT-3B-SMP • Arena Ready</span>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 text-[10px] font-mono px-2.5 py-1 rounded-full bg-rose-500/15 text-rose-400 border border-rose-500/40">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping" />
              IN_GAME
            </span>
          </div>

          {/* PLAYER IDENTITY */}
          <div className="space-y-3">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-amber-500/10 border border-amber-500/30 text-amber-400 font-mono text-[11px] uppercase tracking-wider">
              <Trophy className="w-3.5 h-3.5" />
              <span>Mythic Grind &amp; Tech Builds</span>
            </div>
            <h1 className="text-3xl font-black tracking-tight text-white leading-tight uppercase">
              Karl Llorence <br />
              <span className="bg-gradient-to-r from-rose-500 via-amber-400 to-amber-300 bg-clip-text text-transparent">
                Palma
              </span>
            </h1>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Mobile Legends competitor and IT student combining sharp map awareness, clutch team coordination, and clean web/system builds.
            </p>
          </div>

          {/* SIDEBAR NAVIGATION */}
          <nav className="hidden lg:flex flex-col space-y-2 pt-2 font-mono text-xs">
            <a href="#overview" className="flex items-center justify-between px-3.5 py-2.5 rounded-lg bg-rose-500/10 text-amber-400 border border-rose-500/30">
              <span>01 // Player_Stats</span>
              <span>&rarr;</span>
            </a>
            <a href="#deployments" className="flex items-center justify-between px-3.5 py-2.5 rounded-lg text-zinc-400 hover:bg-zinc-900/80 hover:text-white transition">
              <span>02 // Match_Builds_&_Labs</span>
              <span>&rarr;</span>
            </a>
          </nav>

          {/* ROLE & TECH LOADOUT */}
          <div className="space-y-2.5 pt-2">
            <p className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">
              Loadout_&_Roles
            </p>
            <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
              {[
                'Mobile Legends',
                'Macro & Shotcalling',
                'Draft Analysis',
                'React.js',
                'Supabase',
                'Tailwind CSS',
                'Git',
              ].map((item) => (
                <span
                  key={item}
                  className="px-2.5 py-1 rounded bg-zinc-900/90 border border-zinc-800 hover:border-amber-500/40 text-zinc-300 transition"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* BOTTOM ARENA STATUS */}
        <div className="pt-8 mt-8 border-t border-zinc-800/80 space-y-2">
          <div className="flex items-center justify-between font-mono text-xs text-zinc-400">
            <span className="flex items-center gap-1.5 text-amber-400">
              <Radio className="w-3.5 h-3.5 text-rose-500" />
              Scrim &amp; Tourney Mode
            </span>
            <span className="text-zinc-500">5v5</span>
          </div>
          <p className="text-[11px] font-mono text-zinc-500">
            Karl Llorence Palma • Portfolio Showcase
          </p>
        </div>
      </aside>

      {/* RIGHT MAIN ARENA WORKSPACE */}
      <main className="flex-1 p-6 sm:p-10 lg:p-12 max-w-6xl mx-auto w-full space-y-14">
        
        {/* ESPORTS BENTO STATS */}
        <section id="overview" className="space-y-4">
          <div className="flex items-center gap-2 font-mono text-xs text-amber-400 uppercase tracking-widest">
            <Swords className="w-4 h-4 text-rose-500" />
            <span>Arena_Telemetry</span>
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            <div className="p-5 rounded-xl bg-[#12121A] border border-zinc-800/90 hover:border-rose-500/40 transition flex flex-col justify-between">
              <div className="flex items-center justify-between text-zinc-400 mb-4">
                <span className="font-mono text-xs">MAIN_GAME</span>
                <Gamepad2 className="w-4 h-4 text-rose-500" />
              </div>
              <div>
                <p className="text-lg font-bold text-white">Mobile Legends: Bang Bang</p>
                <p className="text-xs text-zinc-400 mt-1">5v5 ranked, scrims &amp; objective play</p>
              </div>
            </div>

            <div className="p-5 rounded-xl bg-[#12121A] border border-zinc-800/90 hover:border-amber-500/40 transition flex flex-col justify-between">
              <div className="flex items-center justify-between text-zinc-400 mb-4">
                <span className="font-mono text-xs">PLAYSTYLE</span>
                <Crosshair className="w-4 h-4 text-amber-400" />
              </div>
              <div>
                <p className="text-lg font-bold text-white">Tactical &amp; Clutch</p>
                <p className="text-xs text-zinc-400 mt-1">Map awareness, timing &amp; team sync</p>
              </div>
            </div>

            <div className="p-5 rounded-xl bg-gradient-to-br from-rose-600/20 via-amber-500/10 to-[#12121A] border border-amber-500/40 flex flex-col justify-between">
              <div className="flex items-center justify-between text-amber-400 mb-4">
                <span className="font-mono text-xs">ACTIVE_SHOWCASE</span>
                <Flame className="w-4 h-4 text-amber-400" />
              </div>
              <div>
                <p className="text-2xl font-black text-white">{works.length} Entries</p>
                <p className="text-xs text-amber-200/80 mt-1">Synced with Supabase PostgreSQL</p>
              </div>
            </div>
          </div>
        </section>

        {/* MATCH BUILDS & PROJECTS LIST */}
        <section id="deployments" className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-zinc-800">
            <div>
              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-amber-400" />
                <h2 className="text-2xl font-black uppercase tracking-tight text-white">
                  Esports &amp; Project Builds
                </h2>
              </div>
              <p className="text-xs font-mono text-zinc-400 mt-1">
                Select any card to inspect match/project breakdown &amp; preview
              </p>
            </div>

            {/* CATEGORY FILTER */}
            <div className="flex flex-wrap gap-1.5 font-mono text-xs">
              {[
                { id: 'All', label: 'All' },
                { id: 'Esports_Ops', label: 'MLBB / Esports' },
                { id: 'Web_App', label: 'Web Apps' },
                { id: 'Infrastructure', label: 'Network / Setup' },
              ].map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3.5 py-1.5 rounded-lg transition cursor-pointer ${
                    selectedCategory === cat.id
                      ? 'bg-gradient-to-r from-rose-600 to-amber-500 text-white font-bold shadow-md shadow-rose-600/25'
                      : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* PROJECT / BUILD ROWS */}
          {loading ? (
            <div className="p-12 rounded-xl bg-[#12121A] border border-zinc-800 text-center font-mono text-xs text-amber-400">
              LOADING_ARENA_DATA...
            </div>
          ) : (
            <div className="space-y-4">
              {displayedWorks.map((project, idx) => (
                <div
                  key={project.id}
                  onClick={() => setActiveProject(project)}
                  className="group cursor-pointer rounded-xl bg-[#12121A] border border-zinc-800/90 hover:border-amber-500/70 p-4 sm:p-5 transition flex flex-col md:flex-row gap-6 items-center"
                >
                  <div className="w-full md:w-64 aspect-video rounded-lg overflow-hidden bg-black shrink-0 border border-zinc-800">
                    <img
                      src={project.image_url}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  <div className="flex-1 space-y-2.5 w-full">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] px-2.5 py-0.5 rounded bg-rose-500/15 text-amber-400 border border-rose-500/30">
                        {project.category}
                      </span>
                      <span className="font-mono text-xs text-zinc-500">
                        SLOT_#0{idx + 1}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-white group-hover:text-amber-400 transition flex items-center justify-between">
                      <span>{project.title}</span>
                      <ExternalLink className="w-4 h-4 text-zinc-500 group-hover:text-amber-400 shrink-0" />
                    </h3>

                    <p className="text-sm text-zinc-400 leading-relaxed line-clamp-2">
                      {project.description}
                    </p>

                    <div className="pt-2 flex items-center justify-between font-mono text-xs text-zinc-300">
                      <span className="text-zinc-500">
                        Stack / Focus: <strong className="text-zinc-300 font-normal">{project.tools}</strong>
                      </span>
                      <span className="text-amber-400 group-hover:translate-x-1 transition-transform font-semibold">
                        Inspect &rarr;
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      {/* INSPECTOR MODAL */}
      {activeProject && (
        <div
          onClick={() => setActiveProject(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#12121A] border border-amber-500/50 rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl"
          >
            <div className="bg-black aspect-video max-h-[50vh] w-full flex items-center justify-center border-b border-zinc-800">
              <img
                src={activeProject.image_url}
                alt={activeProject.title}
                className="w-full h-full object-contain"
              />
            </div>
            <div className="p-6 sm:p-8 space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs px-3 py-1 rounded-full bg-gradient-to-r from-rose-600 to-amber-500 text-white font-bold">
                  {activeProject.category}
                </span>
                <button
                  onClick={() => setActiveProject(null)}
                  className="p-1.5 rounded-lg bg-zinc-900 text-zinc-400 hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <h3 className="text-2xl font-bold text-white">{activeProject.title}</h3>
              <p className="text-xs font-mono text-amber-400">
                BUILD_SPEC // {activeProject.tools}
              </p>
              <p className="text-sm text-zinc-300 leading-relaxed">
                {activeProject.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}