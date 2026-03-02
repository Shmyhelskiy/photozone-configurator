"use client";

import React from "react";

interface SuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  message?: string;
}

const SuccessModal: React.FC<SuccessModalProps> = ({ 
  isOpen, 
  onClose, 
  title = "Дякуємо!", 
  message = "Ми отримали ваш запит і скоро зв'яжемося з вами для уточнення деталей."
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-foreground/10 backdrop-blur-md animate-in fade-in duration-500"
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className="relative w-full max-w-sm bg-white rounded-[3rem] shadow-2xl p-10 text-center animate-in zoom-in slide-in-from-bottom-8 duration-500 outline-none border border-soft-pink/30">
        <div className="w-24 h-24 bg-soft-pink/30 rounded-full flex items-center justify-center mx-auto mb-8 text-5xl animate-bounce">
          ✨
        </div>
        
        <h3 className="text-3xl font-display mb-4 text-foreground leading-tight">
          {title}
        </h3>
        
        <p className="text-foreground/60 mb-10 text-lg leading-relaxed">
          {message}
        </p>

        <button 
          onClick={onClose}
          className="w-full py-5 bg-muted-gold text-white rounded-[1.5rem] font-bold text-lg hover:bg-muted-gold/90 transition-all shadow-lg shadow-muted-gold/10 active:scale-[0.98]"
        >
          Зрозуміло
        </button>
      </div>
    </div>
  );
};

export default SuccessModal;
