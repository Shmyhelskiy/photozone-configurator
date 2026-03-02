import React, { useState, useEffect } from "react";
import { validatePhoneInput, isPhoneInputCharsValid } from "@/helpers/validation";

import { ConfigState } from "@/helpers/calculator";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  total: number;
  config: ConfigState;
}

const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose, total, config }) => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [phoneError, setPhoneError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Clear fields and reset state when modal closes
  useEffect(() => {
    if (!isOpen) {
      setName("");
      setPhone("");
      setPhoneError(false);
      setIsSuccess(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const isFormValid = name.trim() !== "" && phone.trim() !== "" && !phoneError;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid || isSubmitting) return;

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone, total, config }),
      });

      if (response.ok) {
        setIsSuccess(true);
      } else {
        console.error("Помилка бронювання.");
      }
    } catch (error) {
      console.error("Помилка мережі.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center px-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-foreground/20 backdrop-blur-sm animate-in fade-in duration-300"
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className="relative w-full max-w-md bg-white rounded-[2.5rem] shadow-2xl p-8 md:p-10 animate-in zoom-in slide-in-from-bottom-4 duration-300 outline-none">
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 p-2 text-foreground/40 hover:text-muted-gold transition-colors"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {isSuccess ? (
          <div className="text-center py-6 animate-in zoom-in duration-500">
            <div className="w-20 h-20 bg-soft-pink/30 rounded-full flex items-center justify-center mx-auto mb-6 text-4xl">
              ✨
            </div>
            <h3 className="text-2xl font-display mb-3 text-foreground">Замовлення прийнято!</h3>
            <p className="text-foreground/60 text-sm mb-8 leading-relaxed">
              Вашу конфігурацію успішно збережено. Ми отримали ваш запит і зателефонуємо вам найближчим часом.
            </p>
            <button 
              onClick={onClose}
              className="w-full py-4 bg-muted-gold text-white rounded-2xl font-bold hover:bg-muted-gold/90 transition-all shadow-lg shadow-muted-gold/20"
            >
              Чудово
            </button>
          </div>
        ) : (
          <>
            <h3 className="text-2xl font-display mb-2 text-foreground">Забронювати дату</h3>
            <p className="text-foreground/60 text-sm mb-8">
              Залиште ваші контакти, і ми зв'яжемося з вами для підтвердження деталей.
            </p>

            <form className="space-y-5" onSubmit={handleSubmit}>
              <div>
                <label className="block text-xs font-medium mb-2 text-foreground/60 uppercase tracking-wider">Ваше ім'я</label>
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Іван Іванов"
                  required
                  className="w-full px-5 py-3.5 bg-soft-pink/30 border border-soft-pink rounded-2xl text-sm focus:ring-2 focus:ring-muted-gold/20 outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-2 text-foreground/60 uppercase tracking-wider">Телефон</label>
                <input 
                  type="tel" 
                  value={phone}
                  onChange={(e) => {
                    const rawValue = e.target.value;
                    setPhoneError(!isPhoneInputCharsValid(rawValue));
                    setPhone(validatePhoneInput(rawValue));
                  }}
                  placeholder="+38 (0__) ___-__-__"
                  required
                  className={`w-full px-5 py-3.5 bg-soft-pink/30 rounded-2xl text-sm focus:ring-2 outline-none transition-all border ${
                    phoneError ? 'border-red-500 focus:ring-red-200' : 'border-soft-pink focus:ring-muted-gold/20'
                  }`}
                />
              </div>

              <div className="pt-4">
                <div className="flex justify-between items-center mb-6 p-4 bg-soft-pink/20 rounded-2xl border border-soft-pink/50">
                  <span className="text-sm text-foreground/60">До сплати:</span>
                  <span className="text-xl font-display font-bold text-muted-gold">
                    {total.toLocaleString()} ₴
                  </span>
                </div>
                <button 
                  type="submit"
                  disabled={!isFormValid || isSubmitting}
                  className={`w-full py-4 rounded-2xl font-bold transition-all shadow-lg ${
                    isFormValid && !isSubmitting
                      ? "bg-muted-gold text-white shadow-muted-gold/20 hover:bg-muted-gold/90 cursor-pointer" 
                      : "bg-gray-200 text-gray-400 cursor-not-allowed shadow-none"
                  }`}
                >
                  {isSubmitting ? "Надсилаємо..." : "Підтвердити запит"}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default BookingModal;
