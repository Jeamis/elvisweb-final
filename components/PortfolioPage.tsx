import React from 'react';
import { Calculator, FileText, ArrowRight, Check, Layout, ShoppingBag, Utensils, Hammer, Plane, GraduationCap, Shield, Camera, ExternalLink, Globe } from 'lucide-react';
import TestimonialsSection from './TestimonialsSection';
import CTASection from './CTASection';

interface PortfolioPageProps {
  onNavigateContact: () => void;
  onNavigate: (page: any) => void;
}

export default function PortfolioPage({ onNavigateContact, onNavigate }: PortfolioPageProps) {
  
  const projects = [
    { 
      title: "Compagnons Couvreurs", 
      cat: "Artisanat & BTP", 
      desc: "Top 1 Google sur 'couvreur Épinal'. Stratégie SEO locale et design orienté conversion.",
      url: "https://compagnons-couvreurs.com",
      img: "https://i.postimg.cc/8cX4gPsm/Compagnons-couvreurs.jpg?auto=format&fit=crop&w=1200&q=80",
      tag: "Site Vitrine • SEO local"
    },
    { 
      title: "Conduite Apaisée", 
      cat: "Formation & Services", 
      desc: "Réservation de cours en ligne via plugin Amelia, gestion des plannings et paiements sécurisés.",
      url: "https://conduite-apaise.com",
      img: "https://i.postimg.cc/zDx0gppR/conduite-apaisee.jpg?auto=format&fit=crop&w=1200&q=80",
      tag: "Site de réservation • Auto-école"
    },
    { 
      title: "EasyStore APR", 
      cat: "E-Commerce", 
      desc: "Boutique en ligne de produits Apple. Catalogue Premium Reseller optimisé pour la performance.",
      url: "https://easystore-apr.fr",
      img: "https://i.postimg.cc/tC7DtPm8/Easy-store.jpg?auto=format&fit=crop&w=1200&q=80",
      tag: "E-commerce • WooCommerce"
    },
    { 
      title: "Motoculture Épinal", 
      cat: "E-Commerce", 
      desc: "Vente de matériel professionnel et outillage. Structuration complexe des catégories techniques.",
      url: "https://motoculture-epinal.fr",
      img: "https://i.postimg.cc/Hxp9J7y3/motoculture.jpg?auto=format&fit=crop&w=1200&q=80",
      tag: "E-commerce • Matériel Pro"
    },
    { 
      title: "Aigle des Neiges", 
      cat: "Tourisme & Location", 
      desc: "Plateforme de réservation de chalets de luxe. Expérience utilisateur immersive haut de gamme.",
      url: "https://aigledesneiges.fr",
      img: "https://i.postimg.cc/tRsVB5p5/aigle-des-neiges.jpg?auto=format&fit=crop&w=1200&q=80",
      tag: "Site de réservation • Chalets"
    },
    { 
      title: "April Archi", 
      cat: "Architecture & Création", 
      desc: "Mise en avant de portfolios architecturaux avec un design épuré, minimaliste et élégant.",
      url: "https://aprilarchi.fr",
      img: "https://i.postimg.cc/kGsZ6mGb/April.jpg?auto=format&fit=crop&w=1200&q=80",
      tag: "Site Vitrine • Architecte"
    },
    { 
      title: "Maison Brielle", 
      cat: "Marque Blanche • Gastronomie", 
      desc: "Artisan charcutier avec système Click & Collect complet pour commandes en magasin.",
      url: "https://maison-brielle.com",
      img: "https://i.postimg.cc/KzNQQ52d/Brielle.jpg?auto=format&fit=crop&w=1200&q=80",
      tag: "Site Vitrine + E-commerce"
    },
    { 
      title: "MBP France", 
      cat: "Marque Blanche • Automobile", 
      desc: "Vente de pièces auto d'occasion et catalogue garage. Optimisation de la recherche catalogue.",
      url: "https://mbp-france.fr",
      img: "https://i.postimg.cc/fb7vTvJV/MBP.jpg?auto=format&fit=crop&w=1200&q=80",
      tag: "Site Vitrine & Catalogue"
    },
    { 
      title: "La Marée Havraise", 
      cat: "Marque Blanche • Restauration", 
      desc: "Traiteur marin et bar à huîtres. Mise en valeur des plateaux et réservations privées.",
      url: "https://lamareehavraise.fr",
      img: "https://i.postimg.cc/6pv0FKws/havraise.jpg?auto=format&fit=crop&w=1200&q=80",
      tag: "Site Vitrine • Restauration"
    },
  ];

  const sectors = [
    { icon: Hammer, label: "Bâtiment" },
    { icon: Utensils, label: "Gastronomie" },
    { icon: ShoppingBag, label: "Mode" },
    { icon: Plane, label: "Tourisme" },
    { icon: GraduationCap, label: "Formation" },
    { icon: Shield, label: "Sécurité" },
  ];

  return (
    <div className="pt-24 bg-slate-50 min-h-screen">
      
      {/* Header */}
      <div className="bg-white pb-16 pt-10 mb-16 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-block py-1 px-3 rounded-full bg-blue-50 text-elvis-blue text-xs font-bold uppercase tracking-wider mb-4">
               Nos Réalisations
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-6">
                Des sites qui <span className="text-elvis-blue">propulsent votre business</span>
            </h1>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto mb-8">
                Nous ne faisons pas que de la décoration. Nous créons des outils performants qui génèrent des appels, des réservations et des ventes. 
                <br />
                <span className="text-green-600 font-bold text-sm block mt-2">✨ Cliquez sur une réalisation pour voir le site en direct.</span>
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button 
                  onClick={onNavigateContact}
                  className="flex items-center gap-2 bg-elvis-blue hover:bg-blue-600 text-white px-8 py-3.5 rounded-full font-bold transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                    <Calculator size={20} />
                    Obtenir un devis gratuit
                </button>
            </div>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-20">
            {projects.map((project, idx) => (
                <a key={idx} href={project.url} target="_blank" rel="noopener noreferrer" className="group block">
                    
                    {/* Visual Container */}
                    <div className="relative mb-6 pr-8 sm:pr-14 pt-4">
                         {/* Desktop Mockup */}
                         <div className="relative z-10 w-full bg-white rounded-xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.1)] overflow-hidden border border-slate-200 transition-transform duration-500 group-hover:-translate-y-1">
                             <div className="bg-white border-b border-slate-100 px-4 py-3 flex items-center gap-3">
                                 <div className="flex gap-1.5">
                                     <div className="w-2.5 h-2.5 rounded-full bg-slate-200"></div>
                                     <div className="w-2.5 h-2.5 rounded-full bg-slate-200"></div>
                                     <div className="w-2.5 h-2.5 rounded-full bg-slate-200"></div>
                                 </div>
                                 <div className="flex-1 bg-slate-50 h-5 rounded-full max-w-[60%] px-3 flex items-center overflow-hidden">
                                     <span className="text-[9px] text-slate-300 font-mono truncate">{project.url}</span>
                                 </div>
                             </div>
                             <div className="aspect-[4/3] bg-slate-100 relative overflow-hidden">
                                <img src={project.img} alt={project.title} className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                    <div className="bg-white/90 backdrop-blur px-6 py-2.5 rounded-full text-slate-900 font-bold text-sm shadow-xl flex items-center gap-2">
                                        <Globe size={16} /> Voir le site en live
                                    </div>
                                </div>
                             </div>
                         </div>

                         {/* Mobile Mockup Overlay */}
                         <div className="absolute -right-0 -bottom-6 z-20 w-[28%] sm:w-[25%] bg-slate-900 rounded-[1.5rem] p-1.5 shadow-[0_20px_40px_-12px_rgba(0,0,0,0.3)] border-[5px] border-slate-900 transform transition-transform duration-500 group-hover:translate-y-[-5px]">
                             <div className="aspect-[9/19] bg-white rounded-[1.2rem] overflow-hidden relative">
                                 <img src={project.img} alt="Mobile" className="w-full h-full object-cover object-center" />
                             </div>
                         </div>
                    </div>

                    {/* Content */}
                    <div className="mt-6">
                        <div className="flex items-center gap-2 mb-2">
                             <span className="px-2 py-0.5 rounded bg-blue-50 text-elvis-blue text-[10px] font-bold uppercase tracking-wider">{project.tag}</span>
                        </div>
                        <h3 className="text-2xl font-bold text-slate-900 mb-2 group-hover:text-elvis-blue transition-colors">{project.title}</h3>
                        <p className="text-slate-500 text-sm leading-relaxed max-w-lg">{project.desc}</p>
                    </div>

                </a>
            ))}
        </div>
      </div>

      {/* Sectors Stripe */}
      <div className="bg-white py-16 border-y border-gray-100 mb-0">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
             <h3 className="text-lg font-bold text-slate-800 mb-8">Nous accompagnons tous les secteurs d'activité</h3>
             <div className="flex flex-wrap justify-center gap-8 md:gap-16">
                {sectors.map((sector, idx) => (
                    <div key={idx} className="flex flex-col items-center gap-3 group">
                        <div className="w-16 h-16 bg-blue-50 text-elvis-blue rounded-2xl flex items-center justify-center text-2xl group-hover:bg-elvis-blue group-hover:text-white transition-all duration-300 shadow-sm">
                            <sector.icon size={28} />
                        </div>
                        <span className="text-sm font-medium text-slate-600">{sector.label}</span>
                    </div>
                ))}
             </div>
             <p className="text-slate-500 text-sm mt-8 max-w-2xl mx-auto">
                Chaque site est livré avec formation incluse. Vous êtes 100% autonome pour gérer votre business.
             </p>
         </div>
      </div>

      {/* Reuse Components */}
      <TestimonialsSection />
      
      <div className="bg-slate-50 pb-20 pt-10">
        <CTASection onNavigate={onNavigate as any} />
      </div>

    </div>
  );
}