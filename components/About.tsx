const About = () => {
  return (
    <section id="about" className="py-20 px-6 lg:px-12 bg-background">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div className="relative aspect-square bg-soft-pink rounded-3xl overflow-hidden shadow-sm">
          {/* Placeholder for an image */}
          <div className="absolute inset-0 flex items-center justify-center text-muted-gold/40 font-display text-2xl">
            [ Професійне фото ]
          </div>
        </div>
        <div>
          <h2 className="text-4xl font-display mb-6 text-foreground">
            Про нашу філософію
          </h2>
          <p className="text-lg text-foreground/70 mb-6 leading-relaxed">
            Ми віримо, що краса в простоті. Наші фотозони розроблені так, щоб підкреслити атмосферу вашого свята, не перевантажуючи його зайвими деталями.
            Використовуємо лише преміальні матеріали: ніжний текстиль, живі та стабілізовані квіти, якісне освітлення.
          </p>
          <ul className="space-y-4">
            {['Ексклюзивний дизайн', 'Швидкий монтаж/демонтаж', 'Індивідуальний підхід'].map((item) => (
              <li key={item} className="flex items-center space-x-3">
                <div className="h-2 w-2 rounded-full bg-muted-gold" />
                <span className="font-medium text-foreground/80">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default About;
