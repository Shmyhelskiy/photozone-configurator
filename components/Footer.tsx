import { getCurrentYear } from "@/helpers/date";

const Footer = () => {
  return (
    <footer className="py-12 bg-soft-pink/20 border-t border-soft-pink">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col md:row justify-between items-center gap-8">
        <div className="text-2xl font-display font-bold text-muted-gold">
          PhotoZone
        </div>
        <div className="flex space-x-6 text-foreground/60 text-sm">
          <a href="#" className="hover:text-muted-gold transition-colors">Instagram</a>
          <a href="#" className="hover:text-muted-gold transition-colors">Facebook</a>
          <a href="#" className="hover:text-muted-gold transition-colors">Telegram</a>
        </div>
        <div className="text-foreground/40 text-xs">
          © {getCurrentYear()} PhotoZone. Всі права захищені.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
