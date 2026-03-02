'use client'
import { useState } from "react";
import { validatePhoneInput, isPhoneInputCharsValid } from "@/helpers/validation";
import SuccessModal from "./SuccessModal";

const ContactUs = () => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [phoneError, setPhoneError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const isFormValid = name.trim() !== "" && phone.trim() !== "" && message.trim() !== "";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid || isSubmitting) return;

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone, message }),
      });

      if (response.ok) {
        setIsSuccess(true);
        setName("");
        setPhone("");
        setMessage("");
      } else {
        console.error("Помилка при відправці.");
      }
    } catch (error) {
      console.error("Сталася помилка.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 px-6 lg:px-12 bg-background relative overflow-hidden">
      <SuccessModal 
        isOpen={isSuccess} 
        onClose={() => setIsSuccess(false)} 
      />
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="text-4xl font-display mb-6 text-foreground">Зв'яжіться з нами</h2>
            <p className="text-lg text-foreground/70 mb-8">
              Маєте запитання або хочете забронювати дату? Заповніть форму, і ми перезвонимо вам протягом години.
            </p>
            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-soft-pink rounded-full text-muted-gold">
                  {/* Icon placeholder */}
                  <span>📍</span>
                </div>
                <span className="font-medium">м. Київ, вул. Квіткова, 12</span>
              </div>
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-soft-pink rounded-full text-muted-gold">
                  <span>📞</span>
                </div>
                <span className="font-medium">+38 (099) 123-45-67</span>
              </div>
            </div>
          </div>
          
          <form className="space-y-6 bg-white p-10 rounded-[2.5rem] shadow-sm border border-soft-pink" onSubmit={handleSubmit}>
            <div>
              <label className="block text-sm font-medium mb-2">Ваше ім'я</label>
              <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full px-6 py-4 bg-soft-pink/30 border-none rounded-2xl focus:ring-2 focus:ring-muted-gold/20 outline-none transition-all" 
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Телефон</label>
              <input 
                type="tel" 
                value={phone}
                onChange={(e) => {
                  const rawValue = e.target.value;
                  setPhoneError(!isPhoneInputCharsValid(rawValue));
                  setPhone(validatePhoneInput(rawValue));
                }}
                required
                className={`w-full px-6 py-4 bg-soft-pink/30 rounded-2xl focus:ring-2 outline-none transition-all border ${
                  phoneError ? 'border-red-500 focus:ring-red-200' : 'border-none focus:ring-muted-gold/20'
                }`}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Повідомлення</label>
              <textarea 
                rows={4} 
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                className="w-full px-6 py-4 bg-soft-pink/30 border-none rounded-2xl focus:ring-2 focus:ring-muted-gold/20 outline-none transition-all" 
              />
            </div>
            <button 
              type="submit"
              disabled={!isFormValid || isSubmitting}
              className={`w-full py-5 rounded-2xl font-bold transition-all shadow-lg ${
                isFormValid && !isSubmitting
                  ? "bg-muted-gold text-white shadow-muted-gold/10 hover:bg-muted-gold/90 cursor-pointer" 
                  : "bg-gray-200 text-gray-400 cursor-not-allowed shadow-none"
              }`}
            >
              {isSubmitting ? "Відправка..." : "Надіслати запит"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactUs;
