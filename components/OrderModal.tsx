import React, { useState, useEffect } from 'react';
import { X, Check, Server, PenTool, Lock, Zap, Puzzle, Code, Rocket } from 'lucide-react';
import { ServicePack } from '../types';

interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  pack: ServicePack | null;
  initialPrice?: number;
  initialOptions?: any;
}

export default function OrderModal({ isOpen, onClose, pack, initialPrice, initialOptions }: OrderModalProps) {
  const [step, setStep] = useState(1);
  const [pluginComplexity, setPluginComplexity] = useState<'simple' | 'medium' | 'high'>('simple');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const isPlugin = pack?.id === 'plugin-custom';

  // If we receive initial options (from product page), we skip the config step or pre-fill it.
  useEffect(() => {
      if (isOpen && initialOptions) {
          setStep(2);
      } else if (isOpen) {
          setStep(1);
      }
  }, [isOpen, initialOptions]);

  if (!isOpen || !pack) return null;

  // Custom pricing for plugins based on complexity
  const getPluginPrice = () => {
    if (pluginComplexity === 'simple') return 450;
    if (pluginComplexity === 'medium') return 1200;
    return 2500;
  };

  const displayPrice = isPlugin ? getPluginPrice() : (initialPrice || pack.price);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(3);
  };

  const complexityOptions = [
      { 
          id: 'simple', 
          icon: <Zap size={20} />, 
          title: "Utilitaire Simple", 
          price: "450€", 
          desc: "Petit hook, modification de calcul, ajout de champ simple." 
      },
      { 
          id: 'medium', 
          icon: <Puzzle size={20} />, 
          title: "Fonction Métier", 
          price: "1200€", 
          desc: "Interface admin, connexion API externe, synchronisation CRM." 
      },
      { 
          id: 'high', 
          icon: <Rocket size={20} />, 
          title: "Système Avancé", 
          price: "2500€+", 
          desc: "Marketplace, SaaS complet, algorithme de calcul complexe." 
      }
  ];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <div className={`bg-white rounded-3xl shadow-2xl w-full ${isPlugin && step === 1 ? 'max-w-2xl' : 'max-w-lg'} overflow-hidden animate-in fade-in zoom-in duration-300`}>
        
        {/* Header */}
        <div className="bg-slate-50 px-6 py-5 border-b flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 text-elvis-blue rounded-xl flex items-center justify-center">
                {isPlugin ? <Code size={20} /> : <Puzzle size={20} />}
            </div>
            <div>
                <h3 className="text-lg font-bold text-slate-800 leading-tight">Estimation : {pack.title}</h3>
                <p className="text-xs text-slate-500 font-medium">Étape {step} sur 3 • {step === 1 ? 'Configuration' : step === 2 ? 'Vos coordonnées' : 'Confirmation'}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-400">
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 md:p-8">
          
          {/* STEP 1: SPECIFIC UI FOR PLUGINS */}
          {step === 1 && isPlugin && (
            <div className="space-y-8">
              <div className="text-center mb-6">
                <h4 className="text-xl font-bold text-slate-900 mb-2">Quel type de plugin souhaitez-vous ?</h4>
                <p className="text-sm text-slate-500">Sélectionnez la catégorie qui se rapproche le plus de votre besoin.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {complexityOptions.map((opt) => (
                      <div 
                        key={opt.id}
                        onClick={() => setPluginComplexity(opt.id as any)}
                        className={`cursor-pointer p-4 rounded-2xl border-2 transition-all group flex flex-col items-center text-center ${pluginComplexity === opt.id ? 'border-elvis-blue bg-blue-50/50 shadow-md' : 'border-slate-100 bg-white hover:border-slate-300'}`}
                      >
                          <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-colors ${pluginComplexity === opt.id ? 'bg-elvis-blue text-white' : 'bg-slate-100 text-slate-500 group-hover:bg-slate-200'}`}>
                              {opt.icon}
                          </div>
                          <h5 className={`font-bold text-sm mb-1 ${pluginComplexity === opt.id ? 'text-elvis-blue' : 'text-slate-800'}`}>{opt.title}</h5>
                          <span className="text-lg font-extrabold text-slate-900 mb-2">{opt.price}</span>
                          <p className="text-[10px] leading-tight text-slate-500">{opt.desc}</p>
                      </div>
                  ))}
              </div>
              
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex justify-between items-center">
                <div>
                    <span className="text-xs text-slate-500 font-bold uppercase tracking-wider block">Total estimé</span>
                    <span className="text-2xl font-extrabold text-elvis-blue">{displayPrice}€ <span className="text-xs font-normal text-slate-400">TTC</span></span>
                </div>
                <button 
                    onClick={() => setStep(2)}
                    className="bg-elvis-blue hover:bg-blue-600 text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-blue-500/30 transition-all transform hover:-translate-y-1"
                >
                    Continuer
                </button>
              </div>
            </div>
          )}

          {/* STEP 1: FALLBACK (Standard Pack like Web) */}
          {step === 1 && !isPlugin && (
            <div className="space-y-6">
              <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 text-sm text-slate-700 leading-relaxed">
                Vous avez choisi le <strong>{pack.title}</strong>. Cette configuration rapide permet d'obtenir un premier devis. Pour une personnalisation avancée, contactez-nous.
              </div>
              
              <div className="pt-4 border-t flex justify-between items-center">
                <span className="text-slate-500 font-bold uppercase text-xs tracking-wider">Total estimé</span>
                <span className="text-3xl font-extrabold text-elvis-blue">{displayPrice}€</span>
              </div>

              <button 
                onClick={() => setStep(2)}
                className="w-full bg-elvis-blue hover:bg-blue-600 text-white py-4 rounded-xl font-bold shadow-lg shadow-blue-500/30 transition-all transform hover:-translate-y-1"
              >
                Passer aux coordonnées
              </button>
            </div>
          )}

          {/* STEP 2: Contact Form */}
          {step === 2 && (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex items-center justify-between mb-2">
                 <h4 className="font-bold text-slate-900">Vos coordonnées</h4>
                 <div className="bg-blue-50 px-3 py-1 rounded-full text-xs font-bold text-elvis-blue border border-blue-100">
                    Total : {displayPrice}€
                 </div>
              </div>

              <div className="grid grid-cols-1 gap-4">
                <div>
                    <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Nom complet</label>
                    <input required type="text" className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-100 outline-none transition-all" placeholder="Jean Dupont" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
                </div>
                <div>
                    <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Email professionnel</label>
                    <input required type="email" className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-100 outline-none transition-all" placeholder="jean@entreprise.com" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} />
                </div>
                <div>
                    <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Téléphone</label>
                    <input required type="tel" className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-100 outline-none transition-all" placeholder="06 12 34 56 78" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} />
                </div>
                {isPlugin && (
                    <div>
                        <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Brève description</label>
                        <textarea rows={3} className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-100 outline-none transition-all resize-none text-sm" placeholder="Expliquez-nous en 2 phrases ce que doit faire votre plugin..." value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})}></textarea>
                    </div>
                )}
              </div>

              <div className="flex items-center gap-2 text-[10px] text-slate-400 mt-4 italic">
                <Lock size={12} /> Vos données sont protégées et ne seront jamais revendues.
              </div>

              <div className="flex gap-3 pt-4">
                <button type="button" onClick={() => setStep(1)} className="w-1/3 bg-slate-100 hover:bg-slate-200 text-slate-600 py-4 rounded-xl font-bold transition-all">Retour</button>
                <button type="submit" className="w-2/3 bg-elvis-blue hover:bg-blue-600 text-white py-4 rounded-xl font-bold shadow-lg shadow-blue-500/30 transition-all transform hover:-translate-y-1">Obtenir mon devis</button>
              </div>
            </form>
          )}

          {/* STEP 3: Success */}
          {step === 3 && (
            <div className="text-center py-8">
              <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
                <Check size={40} />
              </div>
              <h4 className="text-2xl font-bold text-slate-900 mb-2">Demande reçue !</h4>
              <p className="text-slate-500 mb-8 leading-relaxed">
                Merci <strong>{formData.name}</strong>, votre estimation pour le {pack.title} est en cours d'analyse. Un expert vous contactera par email sous <strong>2h</strong>.
              </p>
              <button 
                onClick={onClose}
                className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold hover:bg-slate-800 transition-colors"
              >
                Fermer
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}