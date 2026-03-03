"use client";

import  { useState, useMemo } from "react";
import { calculateTotal, FrameType, PhotoZoneSize } from "@/helpers/calculator";
import BookingModal from "./BookingModal";

const CalculatorPlaceholder = () => {
  const [frame, setFrame] = useState<FrameType>('rect');
  const [size, setSize] = useState<PhotoZoneSize>('2m');
  const [balloons, setBalloons] = useState(false);
  const [balloonDescription, setBalloonDescription] = useState('');
  const [balloonCount, setBalloonCount] = useState(1);
  const [flowers, setFlowers] = useState(false);
  const [flowerDescription, setFlowerDescription] = useState('');
  const [flowerCount, setFlowerCount] = useState(1);
  const [neonText, setNeonText] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const config = useMemo(() => ({
    frame,
    size,
    balloons,
    balloonDescription,
    balloonCount,
    flowers,
    flowerDescription,
    flowerCount,
    neonText,
  }), [frame, size, balloons, balloonDescription, balloonCount, flowers, flowerDescription, flowerCount, neonText]);

  const total = useMemo(() => calculateTotal(config), [config]);

  const resetConfig = () => {
    setFrame('rect');
    setSize('2m');
    setBalloons(false);
    setBalloonDescription('');
    setBalloonCount(1);
    setFlowers(false);
    setFlowerDescription('');
    setFlowerCount(1);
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

        <div className="flex justify-center">
          {/* Settings Section (Filter Controls) */}
          <div className="w-full max-w-xl bg-white p-8 md:p-10 rounded-[2.5rem] shadow-xl shadow-soft-pink/20 border border-soft-pink space-y-6">
            <div>
              <h3 className="text-xl font-display mb-6 text-foreground border-b border-soft-pink pb-4">
                Налаштування фотозони
              </h3>
              
              <div className="space-y-6">
                {/* Frame Type */}
                <div>
                  <label className="block text-xs font-semibold mb-3 text-foreground/50 uppercase tracking-widest">Тип каркасу</label>
                  <div className="grid grid-cols-2 gap-3">
                    {(['oval', 'rect'] as FrameType[]).map((type) => (
                      <button
                        key={type}
                        onClick={() => setFrame(type)}
                        className={`py-3 px-4 rounded-xl text-sm font-medium transition-all border ${
                          frame === type 
                            ? 'bg-muted-gold text-white border-muted-gold shadow-md shadow-muted-gold/20' 
                            : 'bg-soft-pink/20 text-foreground/70 border-soft-pink hover:border-muted-gold/30 cursor-pointer'
                        }`}
                      >
                        {type === 'oval' ? 'Овал' : 'Прямокутник'}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Size */}
                <div>
                  <label className="block text-xs font-semibold mb-3 text-foreground/50 uppercase tracking-widest">Розмір (висота)</label>
                  <div className="grid grid-cols-3 gap-3">
                    {(['2m', '2.5m', '3m'] as PhotoZoneSize[]).map((s) => (
                      <button
                        key={s}
                        onClick={() => setSize(s)}
                        className={`py-3 px-4 rounded-xl text-sm font-medium transition-all border ${
                          size === s 
                            ? 'bg-muted-gold text-white border-muted-gold shadow-md shadow-muted-gold/20' 
                            : 'bg-soft-pink/20 text-foreground/70 border-soft-pink hover:border-muted-gold/30 cursor-pointer'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Decorations */}
                <div className="space-y-4 pt-2">
                  {/* Balloons */}
                  <div className={`p-4 rounded-2xl transition-all border ${balloons ? 'bg-soft-pink/20 border-muted-gold/30' : 'bg-soft-pink/10 border-soft-pink/50 hover:bg-soft-pink/20'}`}>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-4">
                        <input 
                          type="checkbox" 
                          id="balloons"
                          checked={balloons}
                          onChange={(e) => setBalloons(e.target.checked)}
                          className="w-5 h-5 accent-muted-gold cursor-pointer"
                        />
                        <label htmlFor="balloons" className="text-base font-medium text-foreground/80 cursor-pointer">Кульки</label>
                      </div>
                    </div>
                    {balloons && (
                      <div className="flex gap-3 animate-in fade-in slide-in-from-top-2 duration-300">
                        <input 
                          type="text" 
                          value={balloonDescription}
                          onChange={(e) => setBalloonDescription(e.target.value)}
                          placeholder="Колір кульок..."
                          className="flex-1 px-4 py-2 bg-white border border-soft-pink rounded-xl text-sm outline-none focus:ring-2 focus:ring-muted-gold/20"
                        />
                        <input 
                          type="number" 
                          min="1"
                          value={balloonCount}
                          onChange={(e) => setBalloonCount(Number(e.target.value))}
                          placeholder="К-сть"
                          className="w-20 px-4 py-2 bg-white border border-soft-pink rounded-xl text-sm outline-none focus:ring-2 focus:ring-muted-gold/20"
                        />
                      </div>
                    )}
                  </div>

                  {/* Flowers */}
                  <div className={`p-4 rounded-2xl transition-all border ${flowers ? 'bg-soft-pink/20 border-muted-gold/30' : 'bg-soft-pink/10 border-soft-pink/50 hover:bg-soft-pink/20'}`}>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-4">
                        <input 
                          type="checkbox" 
                          id="flowers"
                          checked={flowers}
                          onChange={(e) => setFlowers(e.target.checked)}
                          className="w-5 h-5 accent-muted-gold cursor-pointer"
                        />
                        <label htmlFor="flowers" className="text-base font-medium text-foreground/80 cursor-pointer">Квіти</label>
                      </div>
                    </div>
                    {flowers && (
                      <div className="flex gap-3 animate-in fade-in slide-in-from-top-2 duration-300">
                        <input 
                          type="text" 
                          value={flowerDescription}
                          onChange={(e) => setFlowerDescription(e.target.value)}
                          placeholder="Назва квітів..."
                          className="flex-1 px-4 py-2 bg-white border border-soft-pink rounded-xl text-sm outline-none focus:ring-2 focus:ring-muted-gold/20"
                        />
                        <input 
                          type="number" 
                          min="1"
                          value={flowerCount}
                          onChange={(e) => setFlowerCount(Number(e.target.value))}
                          placeholder="К-сть"
                          className="w-20 px-4 py-2 bg-white border border-soft-pink rounded-xl text-sm outline-none focus:ring-2 focus:ring-muted-gold/20"
                        />
                      </div>
                    )}
                  </div>
                </div>

                {/* Neon Text */}
                <div>
                  <label className="block text-xs font-semibold mb-3 text-foreground/50 uppercase tracking-widest">Неоновий напис</label>
                  <div className="relative">
                    <input 
                      type="text" 
                      value={neonText}
                      onChange={(e) => setNeonText(e.target.value)}
                      placeholder="Ваш текст (напр: Happy Birthday)"
                      className="w-full px-5 py-4 bg-soft-pink/10 border border-soft-pink/50 rounded-xl text-sm focus:ring-2 focus:ring-muted-gold/20 focus:border-muted-gold outline-none transition-all placeholder:text-foreground/20"
                    />
                    <div className="mt-2 flex justify-between items-center text-[11px] text-foreground/40 italic">
                      <span>* Додає шарму вашій зоні</span>
                      <span className="font-semibold text-muted-gold">+ 500 ₴</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-soft-pink">
              <div className="flex justify-between items-center mb-8">
                <span className="text-foreground/50 font-medium">Разом:</span>
                <span className="text-4xl font-display font-bold text-muted-gold">
                  {total.toLocaleString()} ₴
                </span>
              </div>
              <button 
                onClick={() => setIsModalOpen(true)}
                className="w-full py-5 bg-muted-gold text-white rounded-2xl font-bold text-lg hover:bg-muted-gold/90 transition-all shadow-xl shadow-muted-gold/20 active:scale-[0.98] cursor-pointer"
              >
                Забронювати зараз
              </button>
              
              <button 
                onClick={resetConfig}
                className="w-full mt-4 py-2 text-xs text-foreground/30 hover:text-muted-gold transition-colors font-medium flex items-center justify-center gap-2"
              >
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                Скинути налаштування
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CalculatorPlaceholder;
