import React from "react";
import { ConfigState } from "@/helpers/calculator";

interface VisualizerProps {
  config: ConfigState;
}

const Visualizer: React.FC<VisualizerProps> = ({ config }) => {
  return (
    <div className="w-full h-full relative border-2 border-dashed border-muted-gold/30 rounded-[2rem] overflow-hidden bg-white/50 flex items-center justify-center p-8 transition-all duration-500">
      {/* Dynamic Background/Stage based on Frame */}
      <div className={`
        relative z-0 transition-all duration-700 ease-in-out shadow-2xl
        ${config.frame === 'oval' ? 'rounded-full' : config.frame === 'square' ? 'rounded-3xl' : 'rounded-lg'}
        bg-soft-pink border-4 border-white
      `}
      style={{
        width: config.frame === 'square' ? '55%' : '80%',
        height: '80%',
        aspectRatio: config.frame === 'square' ? '1/1' : '2/3'
      }}
      >
        {/* Frame Label */}
        <div className="absolute inset-0 flex items-center justify-center text-muted-gold/20 font-display text-2xl uppercase tracking-widest text-center px-4">
          {config.frame}
        </div>

        {/* Balloons Layer */}
        {config.balloons && (
          <div className="absolute -top-8 -right-8 w-1/2 h-1/2 flex flex-wrap gap-1 animate-in fade-in zoom-in duration-500">
            {[...Array(6)].map((_, i) => (
              <div 
                key={i} 
                className="w-8 h-8 rounded-full shadow-sm" 
                style={{ backgroundColor: config.balloonColor }}
              />
            ))}
          </div>
        )}

        {config.flowers && (
          <div className="absolute -bottom-4 -left-4 w-1/2 h-1/2 flex flex-wrap gap-1 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {[...Array(8)].map((_, i) => (
              <div 
                key={i} 
                className="w-6 h-6 rotate-45" 
                style={{ backgroundColor: config.flowerColor, borderRadius: '50% 0 50% 0' }}
              />
            ))}
          </div>
        )}

        {config.neonText && (
          <div className="absolute inset-0 flex items-center justify-center z-10 p-4">
            <span 
              className="text-white font-display font-bold text-center drop-shadow-[0_0_10px_rgba(255,255,255,0.8)] animate-pulse text-xl md:text-2xl"
            >
              {config.neonText}
            </span>
          </div>
        )}
      </div>

      <div className="absolute bottom-8 w-1/2 h-4 bg-black/5 blur-xl rounded-full -z-10" />
    </div>
  );
};

export default Visualizer;
