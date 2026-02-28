export default function Navbar() {
  return (
    <header className="w-full relative z-50">
      {/* Main Nav */}
      <nav className="bg-white/90 backdrop-blur-md border-b border-black/5 sticky top-0">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary-blue flex items-center justify-center">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2 12h20" />
                <path d="M12 2v20" />
                <path d="m4.93 4.93 14.14 14.14" />
                <path d="m4.93 19.07 14.14-14.14" />
              </svg>
            </div>
            <span className="font-serif font-semibold text-xl tracking-tight text-dark-base">Neighborhood Pool</span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-dark-base/80">
            <a href="#about" className="hover:text-primary-blue transition-colors">About</a>
            <a href="#services" className="hover:text-primary-blue transition-colors">Services</a>
            <a href="#testimonials" className="hover:text-primary-blue transition-colors">Testimonials</a>
            <a href="#contact" className="hover:text-primary-blue transition-colors">Contact</a>
          </div>

          <a href="#contact" className="hidden md:inline-flex items-center justify-center px-6 py-2.5 bg-primary-blue text-white text-sm font-medium rounded-full hover:bg-primary-blue/90 transition-all shadow-sm shadow-primary-blue/20">
            Get a Free Quote
          </a>
        </div>
      </nav>
    </header>
  );
}
