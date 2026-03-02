const Hero = () => {
  return (
    <section className="pt-32 pb-20 px-6 lg:px-12 bg-gradient-to-b from-soft-pink to-background">
      <div className="max-w-7xl mx-auto text-center">
        <h1 className="text-5xl md:text-7xl font-display mb-6 text-foreground">
          Створюємо <span className="text-muted-gold">магію</span> <br /> для ваших моментів
        </h1>
        <p className="text-lg md:text-xl text-foreground/70 max-w-2xl mx-auto mb-10 font-sans">
          Елегантні фотозони в стилі 'Airy & Minimalist' для весіль, днів народжень та корпоративів.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <button className="px-8 py-4 bg-muted-gold text-white rounded-full font-medium hover:bg-muted-gold/90 transition-all shadow-lg shadow-muted-gold/20">
            Переглянути каталог
          </button>
          <button className="px-8 py-4 border-2 border-muted-gold text-muted-gold rounded-full font-medium hover:bg-muted-gold/5 transition-all">
            Розрахувати вартість
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
