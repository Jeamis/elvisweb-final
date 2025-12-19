import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ExpertiseSection from './components/ExpertiseSection';
import ServicesSection from './components/ServicesSection';
import PortfolioSection from './components/PortfolioSection';
import TestimonialsSection from './components/TestimonialsSection';
import CTASection from './components/CTASection';
import FAQSection from './components/FAQSection';
import WebCreationPage from './components/WebCreationPage';
import PortfolioPage from './components/PortfolioPage';
import ContactPage from './components/ContactPage';
import ProductDetailsPage from './components/ProductDetailsPage';
import MentionsLegales from './components/MentionsLegales';
import CGU from './components/CGU';
import PrivacyPolicy from './components/PrivacyPolicy';
import Footer from './components/Footer';
import OrderModal from './components/OrderModal';
import PluginPage from './components/PluginPage'; // Import Plugin Page
import { ServicePack } from './types';

// Centralized Data for Packs - Simplified to 3 main offers
const WEB_PACKS_DATA: ServicePack[] = [
  {
    id: 'vitrine-pro',
    title: 'Pack Vitrine Pro',
    price: 550,
    description: 'Idéal pour les indépendants, artisans et TPE. Un site vitrine rapide et élégant pour présenter votre activité et générer vos premiers contacts.',
    features: ['Design responsive', 'SEO de base', 'Formulaire de contact inclus', 'Hébergement haute performance', 'Certificat SSL offert'],
    category: 'web',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
    isPopular: false
  },
  {
    id: 'ecommerce-pro',
    title: 'Pack E-commerce Pro',
    price: 650,
    description: 'Créez votre boutique en ligne avec gestion des produits, paiements et livraisons. Parfait pour les commerçants souhaitant vendre directement sur Internet.',
    features: ['WooCommerce intégré', 'Paiement Stripe/PayPal', 'SEO e-commerce', 'Gestion des stocks', 'Tableau de bord des ventes'],
    category: 'web',
    image: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=800&q=80',
    isPopular: true
  },
  {
    id: 'site-dynamique',
    title: 'Pack Site Dynamique',
    price: 750,
    description: 'Solutions expertes pour projets complexes : Plateformes de réservation (chalets, hôtels), Marketplace, ou E-learning (LMS). Sur-mesure complet.',
    features: ['Fonctionnalités avancées', 'Espace membre dédié', 'Paiements complexes', 'Base de données dynamique', 'Formation experte incluse'],
    category: 'web',
    image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=800&q=80',
    isPopular: false
  }
];

// Generic Pack for Plugin Quote - Changed base price to 450 to reflect "Starting at"
const PLUGIN_PACK: ServicePack = {
    id: 'plugin-custom',
    title: 'Développement Plugin Sur-Mesure',
    price: 450, 
    description: 'Développement spécifique de fonctionnalités WordPress, API, ou outils métiers.',
    features: ['Cahier des charges', 'Développement PHP/JS', 'Tests & Recette', 'Maintenance'],
    category: 'web'
};

function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'web' | 'portfolio' | 'contact' | 'product_details' | 'mentions' | 'cgu' | 'privacy' | 'plugins'>('home');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPack, setSelectedPack] = useState<ServicePack | null>(null);
  const [selectedOptions, setSelectedOptions] = useState<any>(null);
  const [calculatedPrice, setCalculatedPrice] = useState<number>(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const handleViewProduct = (pack: ServicePack) => {
    setSelectedPack(pack);
    setSelectedOptions(null);
    setCalculatedPrice(pack.price);
    setCurrentPage('product_details');
  };

  const handleOrderClick = (pack: ServicePack, options?: any, total?: number) => {
    setSelectedPack(pack);
    if (options) setSelectedOptions(options);
    if (total !== undefined) setCalculatedPrice(total);
    else setCalculatedPrice(pack.price);
    setIsModalOpen(true);
  };

  const handlePluginQuote = () => {
      setSelectedPack(PLUGIN_PACK);
      setCalculatedPrice(PLUGIN_PACK.price);
      setIsModalOpen(true);
  };

  const getActiveTab = () => {
      if (currentPage === 'product_details') return 'web';
      if (['mentions', 'cgu', 'privacy'].includes(currentPage)) return 'home';
      return currentPage;
  }

  const handleContactClick = () => {
      setCurrentPage('contact');
  }

  const stats = [
    { number: "+3 Ans", label: "d'Expérience" },
    { number: "+350", label: "Projets Livrés" },
    { number: "100%", label: "Satisfait ou Refait" },
    { number: "10 Jours", label: "Délai Moyen" },
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <Navbar 
        onNavigate={setCurrentPage} 
        currentPage={getActiveTab() as any} 
        packs={WEB_PACKS_DATA}
        onPackSelect={handleViewProduct}
      />
      
      <main>
        {currentPage === 'home' && (
          <>
            <Hero onNavigate={setCurrentPage} />
            <div className="bg-blue-900 py-16 text-white relative overflow-hidden">
              <div className="absolute top-0 left-1/4 w-64 h-64 bg-blue-500 rounded-full mix-blend-overlay filter blur-3xl opacity-20"></div>
              <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-indigo-500 rounded-full mix-blend-overlay filter blur-3xl opacity-20"></div>
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                 <div className="grid grid-cols-2 md:grid-cols-4">
                    {stats.map((stat, index) => (
                      <div key={index} className={`flex flex-col items-center justify-center p-4 md:p-0 ${index !== stats.length - 1 ? 'md:border-r border-blue-700/50' : ''}`}>
                         <span className="text-4xl md:text-5xl font-extrabold mb-2 tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-white to-blue-200">{stat.number}</span>
                         <span className="text-blue-200 font-medium text-sm uppercase tracking-wide">{stat.label}</span>
                      </div>
                    ))}
                 </div>
              </div>
            </div>
            <ExpertiseSection />
            <PortfolioSection onNavigate={setCurrentPage} />
            <ServicesSection onOrder={handleViewProduct} webPacks={WEB_PACKS_DATA} onNavigatePlugin={() => setCurrentPage('plugins')} />
            <TestimonialsSection />
            <CTASection onNavigate={setCurrentPage} />
            <FAQSection onNavigate={setCurrentPage} />
          </>
        )}
        {currentPage === 'web' && <WebCreationPage onOrder={handleViewProduct} packs={WEB_PACKS_DATA} onNavigate={setCurrentPage} />}
        {currentPage === 'plugins' && <PluginPage onOrder={handlePluginQuote} />}
        {currentPage === 'portfolio' && <PortfolioPage onNavigateContact={handleContactClick} onNavigate={setCurrentPage} />}
        {currentPage === 'contact' && <ContactPage />}
        {currentPage === 'product_details' && selectedPack && <ProductDetailsPage pack={selectedPack} onBack={() => setCurrentPage('web')} onOrder={handleOrderClick} onNavigate={setCurrentPage} />}
        {currentPage === 'mentions' && <MentionsLegales onBack={() => setCurrentPage('home')} onContact={() => setCurrentPage('contact')} />}
        {currentPage === 'cgu' && <CGU onBack={() => setCurrentPage('home')} onContact={() => setCurrentPage('contact')} />}
        {currentPage === 'privacy' && <PrivacyPolicy onBack={() => setCurrentPage('home')} onContact={() => setCurrentPage('contact')} />}
      </main>
      <Footer onNavigate={setCurrentPage} />
      <OrderModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} pack={selectedPack} initialPrice={calculatedPrice} initialOptions={selectedOptions} />
    </div>
  );
}

export default App;