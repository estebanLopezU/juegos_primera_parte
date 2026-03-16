import React from 'react';

const Logo: React.FC = () => {
  return (
    <div className="flex items-center gap-4 group cursor-pointer select-none">
      {/* Hexagon Icon */}
      <div className="relative w-12 h-12 flex-shrink-0 animate-float">
        <div className="absolute inset-0 bg-cyan-500/20 border border-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.5)] [clip-path:polygon(30%_0%,70%_0%,100%_30%,100%_70%,70%_100%,30%_100%,0%_70%,0%_30%)] group-hover:shadow-[0_0_25px_rgba(6,182,212,0.8)] transition-all duration-300" />
        <div className="absolute inset-1 bg-slate-950 [clip-path:polygon(30%_0%,70%_0%,100%_30%,100%_70%,70%_100%,30%_100%,0%_70%,0%_30%)] flex items-center justify-center overflow-hidden">
          {/* Rotating inner ring */}
          <div className="absolute inset-0 border border-dashed border-cyan-500/30 rounded-full animate-[spin_10s_linear_infinite]" />
          
          {/* Robot-like icon simplified */}
          <svg className="w-6 h-6 text-cyan-400 relative z-10" viewBox="0 0 100 100" fill="currentColor">
            <rect x="25" y="20" width="50" height="35" rx="8" />
            <circle cx="40" cy="35" r="5" fill="#ff0080" className="animate-pulse" />
            <circle cx="60" cy="35" r="5" fill="#ff0080" className="animate-pulse" />
            <rect x="30" y="60" width="40" height="25" rx="4" />
          </svg>
        </div>
      </div>

      {/* LabGIT Text with Glitch Effect */}
      <div className="flex flex-col">
        <div className="relative">
          <h1 className="text-3xl font-black tracking-widest text-white uppercase font-orbitron relative z-10">
            LabGIT
          </h1>
          {/* Glitch layers */}
          <span className="absolute top-0 left-0 -z-10 text-purple-500 opacity-0 group-hover:opacity-70 group-hover:animate-[glitch_0.3s_infinite] translate-x-[2px] translate-y-[-1px] font-orbitron text-3xl font-black tracking-widest uppercase">
            LabGIT
          </span>
          <span className="absolute top-0 left-0 -z-20 text-cyan-500 opacity-0 group-hover:opacity-70 group-hover:animate-[glitch_0.3s_infinite_reverse] translate-x-[-2px] translate-y-[1px] font-orbitron text-3xl font-black tracking-widest uppercase">
            LabGIT
          </span>
        </div>
        <p className="text-[10px] uppercase tracking-[0.3em] text-cyan-400 font-rajdhani font-semibold mt-[-4px] opacity-80">
          Gestión e Innovación
        </p>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes glitch {
          0% { transform: translate(0); clip-path: inset(0 0 0 0); }
          20% { transform: translate(-2px, 2px); clip-path: inset(10% 0 40% 0); }
          40% { transform: translate(-2px, -2px); clip-path: inset(30% 0 20% 0); }
          60% { transform: translate(2px, 2px); clip-path: inset(50% 0 10% 0); }
          80% { transform: translate(2px, -2px); clip-path: inset(15% 0 60% 0); }
          100% { transform: translate(0); clip-path: inset(0 0 0 0); }
        }
      `}} />
    </div>
  );
};

export default Logo;
