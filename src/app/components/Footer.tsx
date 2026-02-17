export const Footer = () => {
  return (
    <footer className="bg-transparent text-white py-20 border-t border-white/10 relative z-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-3xl font-light tracking-tighter mb-6">
              SmartPSS <span className="font-bold">Lite</span>
            </h2>
            <p className="text-neutral-500 max-w-sm font-light leading-relaxed">
              La solution de surveillance ultime pour ceux qui exigent l'excellence sans compromis sur l'esthétique.
            </p>
          </div>
          
          <div>
            <h3 className="text-sm uppercase tracking-widest text-white mb-6">Navigation</h3>
            <ul className="space-y-4 text-neutral-500 font-light">
              <li><a href="#" className="hover:text-white transition-colors">Accueil</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Fonctionnalités</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Support</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm uppercase tracking-widest text-white mb-6">Légal</h3>
            <ul className="space-y-4 text-neutral-500 font-light">
              <li><a href="#" className="hover:text-white transition-colors">Confidentialité</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Conditions</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Cookies</a></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-neutral-600 text-xs uppercase tracking-widest">
          <p>© {new Date().getFullYear()} SmartPSS Lite. Tous droits réservés.</p>
          <div className="flex gap-6">
            <span>Twitter</span>
            <span>LinkedIn</span>
            <span>Instagram</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
