"use client";

import  { useState, useMemo } from "react";
import { calculateTotal, FrameType, PhotoZoneSize } from "@/helpers/calculator";
import Visualizer from "./Visualizer";
import BookingModal from "./BookingModal";

const CalculatorPlaceholder = () => {
  const [frame, setFrame] = useState<FrameType>('rect');
  const [size, setSize] = useState<PhotoZoneSize>('2m');
  const [balloons, setBalloons] = useState(false);
  const [balloonColor, setBalloonColor] = useState('#86b4e7ff');
  const [flowers, setFlowers] = useState(false);
  const [flowerColor, setFlowerColor] = useState('#ce7272ff');
  const [neonText, setNeonText] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const config = useMemo(() => ({
    frame,
    size,
    balloons,
    balloonColor,
    flowers,
    flowerColor,
    neonText,
  }), [frame, size, balloons, balloonColor, flowers, flowerColor, neonText]);

  const total = useMemo(() => calculateTotal(config), [config]);

  const resetConfig = () => {
    setFrame('rect');
    setSize('2m');
    setBalloons(false);
    setBalloonColor('#86b4e7ff');
    setFlowers(false);
    setFlowerColor('#ce7272ff');
    setNeonText('');
  };

  return (
    <section id="calculator" className="py-20 px-6 lg:px-12 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Modal */}
        <BookingModal 
          isOpen={isModalOpen} 
          onClose={() => setIsModalOpen(false)} 
          total={total} 
          config={config}
        />

        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display mb-6 text-foreground">
            Конструктор вашої <span className="text-muted-gold">ідеальної</span> фотозони
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Оберіть параметри та миттєво побачте результат. Ми врахуємо кожен нюанс, щоб ваше свято було незабутнім.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Settings Section (Filter Controls) */}
          <div className="lg:col-span-4 bg-white p-6 rounded-[2rem] shadow-sm border border-soft-pink space-y-5">
            <div>
              <h3 className="text-lg font-display mb-4 text-foreground border-b border-soft-pink pb-3">
                Налаштування
              </h3>
              
              <div className="space-y-4">
                {/* Frame Type */}
                <div>
                  <label className="block text-xs font-medium mb-2 text-foreground/60 uppercase tracking-wider">Тип каркасу</label>
                  <div className="grid grid-cols-3 gap-2">
                    {(['oval', 'rect', 'square'] as FrameType[]).map((type) => (
                      <button
                        key={type}
                        onClick={() => setFrame(type)}
                        className={`py-2 px-2 rounded-xl text-xs font-medium transition-all border ${
                          frame === type 
                            ? 'bg-muted-gold text-white border-muted-gold' 
                            : 'bg-soft-pink/30 text-foreground/70 border-soft-pink hover:border-muted-gold/30'
                        }`}
                      >
                        {type === 'oval' ? 'Овал' : type === 'rect' ? 'Прямокутник' : 'Квадрат'}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Size */}
                <div>
                  <label className="block text-xs font-medium mb-2 text-foreground/60 uppercase tracking-wider">Розмір (висота)</label>
                  <div className="grid grid-cols-3 gap-2">
                    {(['2m', '2.5m', '3m'] as PhotoZoneSize[]).map((s) => (
                      <button
                        key={s}
                        onClick={() => setSize(s)}
                        className={`py-2 px-2 rounded-xl text-xs font-medium transition-all border ${
                          size === s 
                            ? 'bg-muted-gold text-white border-muted-gold' 
                            : 'bg-soft-pink/30 text-foreground/70 border-soft-pink hover:border-muted-gold/30'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Decorations */}
                <div className="space-y-3 pt-1">
                  {/* Balloons */}
                  <div className="p-3 rounded-2xl bg-soft-pink/20 border border-soft-pink">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <input 
                          type="checkbox" 
                          id="balloons"
                          checked={balloons}
                          onChange={(e) => setBalloons(e.target.checked)}
                          className="w-4 h-4 accent-muted-gold"
                        />
                        <label htmlFor="balloons" className="text-sm font-medium text-foreground/80">Кульки</label>
                      </div>
                      {balloons && (
                        <input 
                          type="color" 
                          value={balloonColor}
                          onChange={(e) => setBalloonColor(e.target.value)}
                          className="w-6 h-6 rounded-lg cursor-pointer border-none bg-transparent"
                        />
                      )}
                    </div>
                  </div>

                  {/* Flowers */}
                  <div className="p-3 rounded-2xl bg-soft-pink/20 border border-soft-pink">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <input 
                          type="checkbox" 
                          id="flowers"
                          checked={flowers}
                          onChange={(e) => setFlowers(e.target.checked)}
                          className="w-4 h-4 accent-muted-gold"
                        />
                        <label htmlFor="flowers" className="text-sm font-medium text-foreground/80">Квіти</label>
                      </div>
                      {flowers && (
                        <input 
                          type="color" 
                          value={flowerColor}
                          onChange={(e) => setFlowerColor(e.target.value)}
                          className="w-6 h-6 rounded-lg cursor-pointer border-none bg-transparent"
                        />
                      )}
                    </div>
                  </div>
                </div>

                {/* Neon Text */}
                <div>
                  <label className="block text-xs font-medium mb-2 text-foreground/60 uppercase tracking-wider">Неоновий напис</label>
                  <input 
                    type="text" 
                    value={neonText}
                    onChange={(e) => setNeonText(e.target.value)}
                    placeholder="Ваш текст..."
                    className="w-full px-4 py-2.5 bg-soft-pink/30 border border-soft-pink rounded-xl text-sm focus:ring-2 focus:ring-muted-gold/20 outline-none transition-all placeholder:text-foreground/30"
                  />
                  <p className="mt-1 text-[10px] text-foreground/40 italic">* Додатково 500 ₴</p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-soft-pink">
              <div className="flex justify-between items-end mb-6">
                <span className="text-foreground/60">Попередня вартість:</span>
                <span className="text-3xl font-display font-bold text-muted-gold">
                  {total.toLocaleString()} ₴
                </span>
              </div>
              <button 
                onClick={() => setIsModalOpen(true)}
                className="w-full py-5 bg-muted-gold text-white rounded-2xl font-bold hover:bg-muted-gold/90 transition-all shadow-lg shadow-muted-gold/10 active:scale-[0.98] cursor-pointer"
              >
                Забронювати на дату
              </button>
            </div>
          </div>

          {/* Visualization Section (Preview) */}
          <div className="lg:col-span-8 sticky top-32">
            <div className="aspect-[16/10] bg-soft-pink/20 border border-soft-pink rounded-[3rem] relative overflow-hidden flex items-center justify-center p-8">
              <Visualizer config={config} />
              
              {/* Reset Controls */}
              <button 
                onClick={resetConfig}
                className="absolute top-6 right-6 p-3 bg-white/50 backdrop-blur-sm rounded-full text-foreground/40 hover:text-muted-gold transition-colors"
                title="Скинути налаштування"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </button>
            </div>

            <p className="mt-6 text-center text-sm text-foreground/40 flex items-center justify-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              Прев'ю оновлюється в реальному часі
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CalculatorPlaceholder;
