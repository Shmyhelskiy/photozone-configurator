const Gallery = () => {
  const items = [1, 2, 3, 4, 5, 6];

  return (
    <section id="gallery" className="py-20 px-6 lg:px-12 bg-soft-pink/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-display mb-4 text-foreground">Галерея робіт</h2>
          <p className="text-foreground/60 max-w-xl mx-auto">
            Надихніться нашими останніми проектами та оберіть ідеальний варіант для себе.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {items.map((i) => (
            <div key={i} className="aspect-[4/5] bg-background rounded-3xl p-4 shadow-sm hover:shadow-md transition-shadow group cursor-pointer">
              <div className="w-full h-full bg-soft-pink rounded-2xl flex items-center justify-center text-muted-gold/30">
                [ Фотозона #{i} ]
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
