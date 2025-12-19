import React, { useState, useEffect } from 'react';
import { Menu, X, Globe, Phone, ChevronDown, ChevronRight, Puzzle } from 'lucide-react';
import { ServicePack } from '../types';

interface NavbarProps {
  onNavigate: (page: 'home' | 'web' | 'portfolio' | 'contact' | 'plugins') => void;
  currentPage: 'home' | 'web' | 'portfolio' | 'contact' | 'plugins';
  packs?: ServicePack[];
  onPackSelect?: (pack: ServicePack) => void;
}

export default function Navbar({ onNavigate, currentPage, packs = [], onPackSelect }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileWebSubmenuOpen, setIsMobileWebSubmenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent, page: any, hash?: string) => {
    e.preventDefault();
    onNavigate(page);
    setIsMobileMenuOpen(false);
    
    if (hash) {
      setTimeout(() => {
        const element = document.querySelector(hash);
        element?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
       window.scrollTo(0, 0);
    }
  };

  const handlePackClick = (pack: ServicePack) => {
    if (onPackSelect) {
        onPackSelect(pack);
        setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-lg py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center cursor-pointer group" onClick={(e) => handleLinkClick(e, 'home')}>
            {/* Logo Icon */}
            <Globe className="h-8 w-8 text-elvis-blue" strokeWidth={1.5} />
            
            {/* Vertical Separator */}
            <div className="h-8 w-[2px] bg-elvis-blue mx-3"></div>

            {/* Logo Text */}
            <div className="flex flex-col justify-center leading-none">
              <span className="text-xl font-bold tracking-tight text-elvis-blue">ELVIS</span>
              <span className="text-xl font-bold tracking-tight text-elvis-blue">WEB</span>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center space-x-6 xl:space-x-8">
             
             {/* WEB Dropdown */}
             <div className="relative group/web">
                <a 
                    href="#packs-web"
                    onClick={(e) => handleLinkClick(e, 'web')}
                    className={`flex items-center gap-1 text-sm uppercase tracking-wide font-medium transition-colors ${currentPage === 'web' ? 'text-elvis-blue' : 'text-slate-600 hover:text-elvis-blue'}`}
                >
                    Création de site web
                    <ChevronDown size={14} className="group-hover/web:rotate-180 transition-transform duration-300" />
                </a>

                {/* The Dropdown Panel */}
                <div className="absolute top-full -left-4 w-72 pt-4 opacity-0 invisible group-hover/web:opacity-100 group-hover/web:visible transition-all duration-300 transform group-hover/web:translate-y-0 translate-y-2">
                    <div className="bg-white rounded-xl shadow-xl border border-slate-100 overflow-hidden py-2">
                        {packs.map((pack) => (
                            <div 
                                key={pack.id}
                                onClick={() => handlePackClick(pack)}
                                className="block px-4 py-3 hover:bg-slate-50 cursor-pointer group/item border-l-4 border-transparent hover:border-elvis-blue transition-all"
                            >
                                <div className="text-sm font-bold text-slate-800 group-hover/item:text-elvis-blue">{pack.title}</div>
                                <div className="text-xs text-slate-500 mt-0.5 truncate">{pack.description.substring(0, 40)}...</div>
                            </div>
                        ))}
                         <div className="border-t border-slate-100 mt-2 pt-2 px-4 pb-2">
                             <a 
                                href="#" 
                                onClick={(e) => handleLinkClick(e, 'web')}
                                className="text-xs font-bold text-elvis-blue hover:underline flex items-center justify-center gap-1"
                             >
                                Voir toutes les offres <ChevronRight size={12}/>
                             </a>
                         </div>
                    </div>
                </div>
             </div>

              {/* Plugins Link (New) */}
              <a 
                href="#plugins"
                onClick={(e) => handleLinkClick(e, 'plugins')}
                className={`flex items-center gap-1 text-sm uppercase tracking-wide font-medium transition-colors ${currentPage === 'plugins' ? 'text-elvis-blue' : 'text-slate-600 hover:text-elvis-blue'}`}
              >
                Plugins Sur-Mesure
              </a>

              <a 
                href="#portfolio"
                onClick={(e) => handleLinkClick(e, 'portfolio')}
                className={`text-sm uppercase tracking-wide font-medium transition-colors ${currentPage === 'portfolio' ? 'text-elvis-blue' : 'text-slate-600 hover:text-elvis-blue'}`}
              >
                Réalisations
              </a>
          </div>

          {/* Primary CTA Only (Phones removed for aesthetics) */}
          <div className="hidden md:flex items-center">
            <button 
              onClick={(e) => handleLinkClick(e, 'contact')}
              className="bg-elvis-blue hover:bg-blue-600 text-white px-7 py-3 rounded-full font-bold text-sm transition-all shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 transform hover:-translate-y-0.5"
            >
              Devis sur mesure
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center">
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-slate-700 p-2">
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white absolute w-full shadow-xl border-t h-screen overflow-y-auto pb-20">
          <div className="px-4 pt-4 pb-6 space-y-2">
            
            {/* Phones kept in Mobile Menu for utility (hidden from sticky header) */}
            <div className="bg-slate-50 p-4 rounded-xl mb-4 space-y-2 border border-slate-100">
              <div className="flex items-center justify-between text-sm">
                <span className="font-bold text-elvis-blue">Bureau France :</span>
                <a href="tel:+33177628102" className="text-slate-600 hover:text-elvis-blue font-medium">+33 1 77 62 81 02</a>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="font-bold text-elvis-blue">Bureau Madagascar :</span>
                <a href="tel:+261330657507" className="text-slate-600 hover:text-elvis-blue font-medium">+261 33 06 575 07</a>
              </div>
            </div>

            {/* Mobile Nav Links */}
            <div>
                 <div className="flex items-center justify-between px-3 py-3 text-base font-medium text-slate-700 hover:bg-blue-50 rounded-md transition-colors">
                     <a
                        href="#packs-web"
                        onClick={(e) => handleLinkClick(e, 'web')}
                        className="flex-1"
                      >
                        Création de site web
                    </a>
                    <button 
                        onClick={(e) => { e.stopPropagation(); setIsMobileWebSubmenuOpen(!isMobileWebSubmenuOpen); }}
                        className="p-2"
                    >
                        <ChevronDown size={16} className={`transition-transform ${isMobileWebSubmenuOpen ? 'rotate-180' : ''}`} />
                    </button>
                 </div>
                 
                 {isMobileWebSubmenuOpen && (
                    <div className="bg-slate-50 rounded-lg mx-3 mb-2 overflow-hidden border border-slate-100">
                        {packs.map(pack => (
                            <button
                                key={pack.id}
                                onClick={() => handlePackClick(pack)}
                                className="block w-full text-left px-4 py-3 text-sm text-slate-600 hover:text-elvis-blue hover:bg-slate-100 border-b border-slate-100 last:border-0"
                            >
                                {pack.title}
                            </button>
                        ))}
                    </div>
                 )}
            </div>

            <a
                href="#plugins"
                onClick={(e) => handleLinkClick(e, 'plugins')}
                className="block px-3 py-3 text-base font-medium text-slate-700 hover:text-elvis-blue hover:bg-blue-50 rounded-md flex items-center gap-2 transition-colors"
              >
                <Puzzle size={18} /> Plugins Sur-Mesure
            </a>

            <a
                href="#portfolio"
                onClick={(e) => handleLinkClick(e, 'portfolio')}
                className="block px-3 py-3 text-base font-medium text-slate-700 hover:text-elvis-blue hover:bg-blue-50 rounded-md transition-colors"
              >
                Réalisations
            </a>
            
            <div className="pt-6 mt-6 border-t border-gray-100">
               <button 
                onClick={(e) => handleLinkClick(e as any, 'contact')}
                className="w-full bg-elvis-blue text-white py-4 rounded-xl font-bold shadow-lg shadow-blue-500/20"
               >
                 Demander un devis gratuit
               </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}