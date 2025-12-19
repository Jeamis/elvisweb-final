import React from 'react';
import { Check, Star, Calculator, FileText, Search, PenTool, Code, Rocket, ArrowRight, Server, Mail, Lock, Video, MousePointerClick, BarChart3, Layout, ExternalLink } from 'lucide-react';
import { ServicePack } from '../types';
import TestimonialsSection from './TestimonialsSection';
import FAQSection from './FAQSection';

interface WebCreationPageProps {
  onOrder: (pack: ServicePack) => void;
  packs: ServicePack[];
  onNavigate?: (page: any) => void;
}

export default function WebCreationPage({ onOrder, packs, onNavigate }: WebCreationPageProps) {
  
  const processSteps = [
    {
        icon: <Search size={24} />,
        title: "1. Audit & Brief",
        desc: "Nous analysons votre activité, vos concurrents et vos objectifs pour définir la meilleure structure."
    },
    {
        icon: <PenTool size={24} />,
        title: "2. Webdesign UI/UX",
        desc: "Création d'une maquette moderne et persuasive, validée ensemble avant le développement."
    },
    {
        icon: <Code size={24} />,
        title: "3. Développement",
        desc: "Intégration technique sur WordPress, optimisation SEO et configuration responsive."
    },
    {
        icon: <Rocket size={24} />,
        title: "4. Mise en ligne",
        desc: "Tests finaux, formation à l'administration et lancement officiel de votre site."
    }
  ];

  const inclusions = [
      {
          icon: <Server size={24} />,
          title: "Hébergement LWS Offert",
          desc: "Serveurs haute performance basés en France. Inclus gratuitement la 1ère année."
      },
      {
          icon: <Mail size={24} />,
          title: "Adresses Emails Pro",
          desc: "Créez jusqu'à 10 adresses (ex: contact@votre-site.com) pour crédibiliser vos échanges."
      },
      {
          icon: <Lock size={24} />,
          title: "Sécurité SSL (HTTPS)",
          desc: "Le cadenas vert est inclus pour sécuriser les données de vos visiteurs et rassurer Google."
      },
      {
          icon: <Video size={24} />,
          title: "Formation Vidéo",
          desc: "1h de coaching visio ou tutoriels vidéos pour apprendre à modifier vos textes et images."
      },
      {
          icon: <MousePointerClick size={24} />,
          title: "Interface Intuitive",
          desc: "Un constructeur de page visuel (Elementor/Divi) pour tout modifier sans toucher au code."
      },
      {
          icon: <BarChart3 size={24} />,
          title: "Statistiques Visiteurs",
          desc: "Connexion à Google Analytics pour suivre votre trafic et vos performances."
      }
  ];

  const scrollToPacks = () => {
    document.getElementById('packs-grid')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="pt-24 bg-slate-50 min-h-screen">
      
      {/* Header Specific */}
      <div className="bg-white pb-16 pt-10 mb-16 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-block py-1 px-3 rounded-full bg-blue-50 text-elvis-blue text-xs font-bold uppercase tracking-wider mb-4">
               Site Web
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-6">
                Création de site web <span className="text-elvis-blue">professionnelle</span>
            </h1>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto mb-8">
                Choisissez le pack qui correspond à votre activité et bénéficiez d'un site moderne, optimisé et livré clé en main. 
                <br />
                <span className="text-red-500 font-medium text-sm block mt-2">🎯 Nos offres incluent : développement complet, intégration des contenus, référencement de base et accompagnement personnalisé.</span>
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button 
                  onClick={scrollToPacks}
                  className="flex items-center gap-2 bg-elvis-blue hover:bg-blue-600 text-white px-8 py-3.5 rounded-full font-bold transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                    <Layout size={20} />
                    Voir nos offres & tarifs
                </button>
                <button 
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="flex items-center gap-2 bg-white hover:bg-gray-50 text-slate-800 border border-slate-200 px-8 py-3.5 rounded-full font-bold transition-all shadow-sm hover:shadow-md"
                >
                    <FileText size={20} />
                    Demander un devis
                </button>
            </div>
        </div>
      </div>

      {/* Packs Grid */}
      <div id="packs-grid" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24 scroll-mt-32">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {packs.map((pack) => (
                <div key={pack.id} className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col relative group">
                    
                    {/* Mockup Container with Gradient */}
                    <div className={`h-56 relative overflow-hidden p-6 flex items-center justify-center ${pack.isPopular ? 'bg-gradient-to-br from-blue-600 to-indigo-600' : 'bg-gradient-to-br from-blue-50 to-indigo-100'}`}>
                         <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
                         <img 
                            src={pack.image} 
                            alt={pack.title}
                            className="relative z-10 w-full h-full object-cover rounded-xl shadow-2xl transform group-hover:scale-105 group-hover:-rotate-1 transition-transform duration-500"
                         />
                         {pack.isPopular && (
                            <div className="absolute top-4 left-4 bg-white/20 backdrop-blur-md text-white px-3 py-1 rounded-full text-xs font-bold border border-white/30">
                                Best Seller
                            </div>
                         )}
                    </div>

                    <div className="p-8 flex-1 flex flex-col text-center">
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Création de sites web</span>
                        <h3 className="text-2xl font-bold text-slate-900 mb-2">{pack.title}</h3>
                        <div className="text-3xl font-extrabold text-elvis-blue mb-6">
                            {pack.price.toLocaleString('fr-FR')} €
                        </div>

                        <p className="text-slate-600 text-sm leading-relaxed mb-6 min-h-[60px]">
                            {pack.description}
                        </p>

                        <div className="border-t border-slate-100 pt-6 mb-8 flex-1">
                             <ul className="space-y-3 text-left">
                                {pack.features.map((feature, idx) => (
                                    <li key={idx} className="flex items-start gap-3 text-sm text-slate-700">
                                        <Check size={16} className="text-green-500 mt-0.5 shrink-0" strokeWidth={3} />
                                        <span>{feature}</span>
                                    </li>
                                ))}
                             </ul>
                        </div>

                        <button 
                            onClick={() => onOrder(pack)}
                            className="w-full bg-elvis-blue hover:bg-blue-600 text-white py-4 rounded-xl font-bold shadow-lg shadow-blue-500/30 transition-all transform hover:-translate-y-1"
                        >
                            Configurer mon site
                        </button>
                    </div>
                </div>
            ))}
        </div>
      </div>

      {/* NEW SECTION: What's included detailed */}
      <section className="py-20 bg-white border-y border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                  <h2 className="text-3xl font-extrabold text-slate-900 mb-4">Tout est inclus pour votre réussite</h2>
                  <p className="text-slate-600 max-w-2xl mx-auto">
                      Pas de frais cachés. Nos packs comprennent tous les outils techniques indispensables pour démarrer sereinement.
                  </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {inclusions.map((item, idx) => (
                      <div key={idx} className="flex gap-4 p-4 rounded-xl hover:bg-slate-50 transition-colors">
                          <div className="w-12 h-12 shrink-0 bg-blue-50 text-elvis-blue rounded-xl flex items-center justify-center">
                              {item.icon}
                          </div>
                          <div>
                              <h3 className="font-bold text-slate-900 mb-1">{item.title}</h3>
                              <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
                          </div>
                      </div>
                  ))}
              </div>
          </div>
      </section>

      {/* PROCESS SECTION */}
      <section className="bg-slate-50 py-24">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
                <span className="text-elvis-blue font-bold text-xs uppercase tracking-wider mb-2 block">Méthodologie</span>
                <h2 className="text-3xl font-extrabold text-slate-900">Comment nous travaillons ?</h2>
                <p className="text-slate-500 mt-2">Un processus clair en 4 étapes pour un lancement réussi.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                {processSteps.map((step, idx) => (
                    <div key={idx} className="relative flex flex-col items-center text-center group">
                        {/* Connecting Line (hidden on mobile) */}
                        {idx !== processSteps.length - 1 && (
                            <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-0.5 bg-slate-200 -z-10"></div>
                        )}
                        
                        <div className="w-16 h-16 bg-white border border-slate-100 text-elvis-blue rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:bg-elvis-blue group-hover:text-white transition-all duration-300 transform group-hover:-translate-y-1">
                            {step.icon}
                        </div>
                        <h3 className="text-lg font-bold text-slate-900 mb-3">{step.title}</h3>
                        <p className="text-sm text-slate-500 leading-relaxed px-2">
                            {step.desc}
                        </p>
                    </div>
                ))}
            </div>
         </div>
      </section>

      {/* REALISATIONS SECTION (Updated recommendations) */}
      <section className="py-24 bg-white border-t border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
               <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
                   <div>
                        <h2 className="text-3xl font-extrabold text-slate-900 mb-2">Nos dernières réalisations</h2>
                        <p className="text-slate-600">Découvrez la qualité de nos livrables en action.</p>
                   </div>
                   <button 
                        onClick={() => onNavigate ? onNavigate('portfolio') : document.getElementById('portfolio')?.scrollIntoView()}
                        className="flex items-center gap-2 text-elvis-blue font-bold hover:underline group"
                   >
                       Voir tout le portfolio <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform"/>
                   </button>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                   {/* Project 1: Compagnons Couvreurs */}
                   <a href="https://compagnons-couvreurs.com" target="_blank" rel="noopener noreferrer" className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group border border-slate-100">
                       <div className="h-56 bg-gray-200 relative overflow-hidden">
                           <img 
                            src="https://i.postimg.cc/8cX4gPsm/Compagnons-couvreurs.jpg?auto=format&fit=crop&w=1200&q=80" 
                            alt="Compagnons Couvreurs" 
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                           />
                           <div className="absolute top-4 right-4 bg-white/95 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-slate-800 shadow-sm">
                               Site Vitrine Pro
                           </div>
                       </div>
                       <div className="p-6 flex items-center justify-between">
                           <div>
                                <h3 className="font-bold text-lg text-slate-900 mb-1 group-hover:text-elvis-blue transition-colors">Compagnons Couvreurs</h3>
                                <p className="text-sm text-slate-500 font-medium italic">Artisanat • SEO local</p>
                           </div>
                           <ExternalLink size={16} className="text-slate-300 group-hover:text-elvis-blue transition-colors" />
                       </div>
                   </a>

                   {/* Project 2: Conduite Apaisée */}
                   <a href="https://conduite-apaise.com" target="_blank" rel="noopener noreferrer" className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group border border-slate-100">
                       <div className="h-56 bg-gray-200 relative overflow-hidden">
                           <img 
                            src="https://i.postimg.cc/zDx0gppR/conduite-apaisee.jpg?auto=format&fit=crop&w=1200&q=80" 
                            alt="Conduite Apaisée" 
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                           />
                           <div className="absolute top-4 right-4 bg-white/95 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-slate-800 shadow-sm">
                               Réservation en ligne
                           </div>
                       </div>
                       <div className="p-6 flex items-center justify-between">
                            <div>
                                <h3 className="font-bold text-lg text-slate-900 mb-1 group-hover:text-elvis-blue transition-colors">Conduite Apaisée</h3>
                                <p className="text-sm text-slate-500 font-medium italic">Auto-école nouvelle génération</p>
                            </div>
                            <ExternalLink size={16} className="text-slate-300 group-hover:text-elvis-blue transition-colors" />
                       </div>
                   </a>

                   {/* Project 3: Motoculture Épinal */}
                   <a href="https://motoculture-epinal.fr" target="_blank" rel="noopener noreferrer" className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group border border-slate-100">
                       <div className="h-56 bg-gray-200 relative overflow-hidden">
                           <img 
                            src="https://i.postimg.cc/Hxp9J7y3/motoculture.jpg?auto=format&fit=crop&w=1200&q=80" 
                            alt="Motoculture Épinal" 
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                           />
                           <div className="absolute top-4 right-4 bg-white/95 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-slate-800 shadow-sm">
                               E-Commerce Pro
                           </div>
                       </div>
                       <div className="p-6 flex items-center justify-between">
                            <div>
                                <h3 className="font-bold text-lg text-slate-900 mb-1 group-hover:text-elvis-blue transition-colors">Motoculture Épinal</h3>
                                <p className="text-sm text-slate-500 font-medium italic">Matériel d'espaces verts</p>
                            </div>
                            <ExternalLink size={16} className="text-slate-300 group-hover:text-elvis-blue transition-colors" />
                       </div>
                   </a>
               </div>
          </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <TestimonialsSection />

      {/* FAQ SECTION */}
      <div className="bg-white">
        <FAQSection />
      </div>

      {/* Footer Info */}
      <div className="py-12 bg-slate-50 text-center text-sm text-slate-500 max-w-4xl mx-auto space-y-2 px-4 border-t border-slate-100">
            <p className="flex items-center justify-center gap-2 flex-wrap">
                💡 Tous nos sites sont développés sous <strong>WordPress</strong>, optimisés pour le <strong>référencement naturel</strong> et livrés avec <strong>formation à la gestion du contenu</strong>.
            </p>
            <p className="flex items-center justify-center gap-2 flex-wrap">
                🎯 Elvis Web, partenaire officiel <strong>LWS</strong>, garantit un hébergement rapide, sécurisé et 100% français.
            </p>
      </div>
    </div>
  );
}