"use client";
import { 
  ShieldAlert, 
  UserCheck, 
  Users, 
  GraduationCap, 
  CreditCard, 
  Clock, 
  TrendingUp, 
  Layers, 
  Mail, 
  Phone, 
  MapPin, 
  ArrowUpRight,
  MessageCircle,
  Laptop,
  Tablet,
  Smartphone
} from 'lucide-react';
import Logo from "./assets/logo-symbol-uUtlCpxF.png"
import Image from 'next/image';

export default function Home() {
  return (
    <div className="relative min-h-screen selection:bg-primary selection:text-white">
      
      {/* EFFET DE FOND DESIGN (Glow arrière-plan style After Effects) */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-light/10 rounded-full blur-[120px] animate-pulse-slow pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-primary-dark/15 rounded-full blur-[150px] animate-pulse-slow pointer-events-none" />

      {/* HEADER / NAVIGATION */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-background/70 border-b border-border-custom px-6 py-4 transition-all">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Simulation géométrique de ton logo Y en CSS */}
            <div className="w-15 h-15 p-2 relative flex items-center justify-center bg-white rounded-xl shadow-lg shadow-primary/20">
              <Image src={Logo} alt="" />
            </div>
            <span className="font-bold text-xl tracking-tight bg-gradient-to-r from-foreground to-primary-light bg-clip-text text-transparent">
              Yando Service
            </span>
          </div>
          
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium opacity-90">
            <a href="#apropos" className="hover:text-primary transition-colors">À propos</a>
            <a href="#features" className="hover:text-primary transition-colors">Fonctionnalités</a>
            <a href="#interfaces" className="hover:text-primary transition-colors">Les Espaces</a>
            <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
          </nav>

          <a href="#contact" className="group flex items-center gap-2 bg-primary hover:bg-primary-light text-white px-5 py-2.5 rounded-xl font-medium text-sm transition-all shadow-md shadow-primary/10 hover:shadow-lg hover:shadow-primary/20">
            Démonstration
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 relative z-10">

        {/* HERO SECTION */}
        <section className="pt-20 pb-24 md:pt-28 md:pb-36 flex flex-col items-center text-center animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold mb-8 tracking-wide uppercase">
            <Layers className="w-3.5 h-3.5" /> Le SaaS Scolaire Nouvelle Génération
          </div>
          
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight max-w-4xl leading-[1.15] mb-8">
            Pilotez votre établissement avec une fluidité <span className="bg-gradient-to-r from-primary via-primary-light to-blue-400 bg-clip-text text-transparent">absolue</span>
          </h1>
          
          <p className="text-lg md:text-xl text-foreground/70 max-w-2xl mb-12 leading-relaxed">
            Une plateforme unique et interconnectée pour centraliser l'administration, engager les étudiants et rassurer les parents.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 mb-20 w-full justify-center">
            <a href="#interfaces" className="w-full sm:w-auto text-center bg-foreground text-background hover:opacity-90 px-8 py-4 rounded-xl font-semibold transition-all shadow-lg">
              Découvrir les 3 Espaces
            </a>
            <a href="#apropos" className="w-full sm:w-auto text-center bg-card-custom border border-border-custom hover:bg-primary/5 px-8 py-4 rounded-xl font-semibold transition-all">
              En savoir plus
            </a>
          </div>

          {/* Image d'illustration "Waouh" Mockup Central */}
          <div className="w-full max-w-5xl rounded-2xl overflow-hidden border border-border-custom bg-card-custom p-4 shadow-2xl shadow-primary/5 animate-float">
            <img 
              src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80" 
              alt="Dashboard Analytics Yando Service" 
              className="w-full h-auto rounded-xl object-cover aspect-[16/9] opacity-90 dark:opacity-80"
            />
          </div>
        </section>

        <hr className="border-border-custom" />

        {/* SECTION À PROPOS */}
        <section id="apropos" className="py-24 grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <h2 className="text-xs font-bold uppercase tracking-widest text-primary">À propos de l'application</h2>
            <h3 className="text-3xl sm:text-4xl font-bold tracking-tight">Pourquoi choisir Yando Service ?</h3>
            <p className="text-foreground/70 leading-relaxed text-lg">
              Yando Service n'est pas un simple outil de gestion, c'est l'écosystème numérique pensé pour éliminer la lourdeur administrative des universités et centres de formation. 
            </p>
            <p className="text-foreground/70 leading-relaxed">
              En centralisant les données complexes (scolarité, flux financiers, notes) sur un cloud hautement sécurisé, nous permettons aux équipes pédagogiques de se concentrer sur l'essentiel : la réussite des étudiants.
            </p>
            
            <div className="grid grid-cols-2 gap-6 pt-4">
              <div className="border-l-2 border-primary pl-4">
                <h4 className="font-bold text-2xl">100%</h4>
                <p className="text-sm text-foreground/60">Données en temps réel</p>
              </div>
              <div className="border-l-2 border-primary-light pl-4">
                <h4 className="font-bold text-2xl">Zéro</h4>
                <p className="text-sm text-foreground/60">Paperasse inutile</p>
              </div>
            </div>
          </div>
          
          <div className="relative rounded-2xl overflow-hidden border border-border-custom aspect-square bg-card-custom">
            <img 
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=600&q=80" 
              alt="Collaboration Équipe" 
              className="w-full h-full object-cover rounded-2xl"
            />
          </div>
        </section>

        <hr className="border-border-custom" />

        {/* SECTION LES TROIS GRANDES INTERFACES */}
        <section id="interfaces" className="py-24">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-widest text-primary">Trois Portails Dédiés</h2>
            <h3 className="text-3xl sm:text-4xl font-bold tracking-tight">Une interface sur-mesure pour chaque acteur</h3>
            <p className="text-foreground/70">Chaque profil accède à un espace pensé exclusivement pour ses besoins quotidiens.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            
            {/* PORTAIL ADMIN */}
            <div className="group border border-border-custom bg-card-custom rounded-2xl p-8 hover:border-primary/5 transition-all hover:shadow-xl hover:shadow-primary/5 relative overflow-hidden flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                  <Laptop className="w-6 h-6" />
                </div>
                <h4 className="text-xl font-bold mb-3 flex items-center gap-2">
                  Espace Administration 
                  <span className="text-[10px] bg-primary/20 text-primary px-2 py-0.5 rounded-md font-mono">Pilote</span>
                </h4>
                <p className="text-foreground/70 text-sm leading-relaxed mb-6">
                  Le cœur décisionnel de votre établissement. Gérez les fiches des étudiants, pilotez les encaissements, configurez les cursus et supervisez l'ensemble des flux en quelques clics.
                </p>
              </div>
              <img 
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=400&q=80" 
                alt="Admin Dashboard Illustration" 
                className="w-full h-40 object-cover rounded-lg opacity-80 mt-4 group-hover:scale-[1.02] transition-transform"
              />
            </div>

            {/* PORTAIL ÉTUDIANT */}
            <div className="group border border-border-custom bg-card-custom rounded-2xl p-8 hover:border-primary-light/5 transition-all hover:shadow-xl hover:shadow-primary-light/5 relative overflow-hidden flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-primary-light/10 flex items-center justify-center text-primary-light mb-6 group-hover:scale-110 transition-transform">
                  <Smartphone className="w-6 h-6" />
                </div>
                <h4 className="text-xl font-bold mb-3 flex items-center gap-2">
                  Espace Étudiant
                  <span className="text-[10px] bg-primary-light/20 text-primary-light px-2 py-0.5 rounded-md font-mono">Autonome</span>
                </h4>
                <p className="text-foreground/70 text-sm leading-relaxed mb-6">
                  L'étudiant crée son propre compte sécurisé pour consulter ses notes dès publication, suivre son emploi du temps interactif, et accéder à ses ressources pédagogiques en ligne.
                </p>
              </div>
              <img 
                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=400&q=80" 
                alt="Student Portal Illustration" 
                className="w-full h-40 object-cover rounded-lg opacity-80 mt-4 group-hover:scale-[1.02] transition-transform"
              />
            </div>

            {/* PORTAIL PARENTS */}
            <div className="group border border-border-custom bg-card-custom rounded-2xl p-8 hover:border-primary-dark/5 transition-all hover:shadow-xl hover:shadow-primary-dark/5 relative overflow-hidden flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-blue-900/20 flex items-center justify-center text-blue-400 mb-6 group-hover:scale-110 transition-transform">
                  <Tablet className="w-6 h-6" />
                </div>
                <h4 className="text-xl font-bold mb-3 flex items-center gap-2">
                  Espace Parents
                  <span className="text-[10px] bg-blue-400/20 text-blue-400 px-2 py-0.5 rounded-md font-mono">Suivi</span>
                </h4>
                <p className="text-foreground/70 text-sm leading-relaxed mb-6">
                  Le pont de confiance entre la maison et l'école. Permet de suivre de très près les résultats académiques, de recevoir les alertes de retard ou d'absence, et de communiquer facilement.
                </p>
              </div>
              <img 
                src="https://images.unsplash.com/photo-1579208575657-c595a05383b7?auto=format&fit=crop&w=400&q=80" 
                alt="Parents Portal Illustration" 
                className="w-full h-40 object-cover rounded-lg opacity-80 mt-4 group-hover:scale-[1.02] transition-transform"
              />
            </div>

          </div>
        </section>

        <hr className="border-border-custom" />

        {/* SECTION AUTRES FONCTIONNALITÉS CIBLÉES */}
        <section id="features" className="py-24">
          <div className="max-w-3xl mb-16 space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-widest text-primary">Et bien plus encore</h2>
            <h3 className="text-3xl font-bold tracking-tight">Une couverture fonctionnelle exhaustive</h3>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
            <div className="p-6 rounded-xl border border-border-custom bg-card-custom/50 space-y-3">
              <CreditCard className="w-5 h-5 text-primary" />
              <h5 className="font-semibold text-base">Suivi des Paiements</h5>
              <p className="text-xs text-foreground/60">Historique des écolages, relances automatiques et reçus dématérialisés.</p>
            </div>
            <div className="p-6 rounded-xl border border-border-custom bg-card-custom/50 space-y-3">
              <Clock className="w-5 h-5 text-primary-light" />
              <h5 className="font-semibold text-base">Gestion des Retards</h5>
              <p className="text-xs text-foreground/60">Notifications instantanées envoyées aux tuteurs en cas d'absence constatée.</p>
            </div>
            <div className="p-6 rounded-xl border border-border-custom bg-card-custom/50 space-y-3">
              <GraduationCap className="w-5 h-5 text-primary" />
              <h5 className="font-semibold text-base">Bulletins de Notes</h5>
              <p className="text-xs text-foreground/60">Calcul automatisé des moyennes, des rangs et génération de PDF propres.</p>
            </div>
            <div className="p-6 rounded-xl border border-border-custom bg-card-custom/50 space-y-3">
              <TrendingUp className="w-5 h-5 text-primary-light" />
              <h5 className="font-semibold text-base">Statistiques & KPIs</h5>
              <p className="text-xs text-foreground/60">Analyse de la santé financière et du niveau académique général globale.</p>
            </div>
          </div>
        </section>

        <hr className="border-border-custom" />

        {/* SECTION COORDONNÉES / CONTACT */}
        <section id="contact" className="py-24">
          <div className="border border-border-custom bg-card-custom rounded-3xl p-8 md:p-12 grid md:grid-cols-5 gap-12 items-center relative overflow-hidden">
            
            <div className="md:col-span-3 space-y-6">
              <h3 className="text-3xl font-bold tracking-tight">Prêt à moderniser votre infrastructure ?</h3>
              <p className="text-foreground/70 max-w-md">
                Discutez avec notre équipe technique pour étudier les modalités de déploiement au sein de votre établissement ou obtenir une démonstration personnalisée en direct.
              </p>
              
              <div className="space-y-4 text-sm font-medium pt-2">
                <div className="flex items-center gap-3 text-foreground/80">
                  <Mail className="w-4 h-4 text-primary" />
                  <span>contact@yando-service.com</span>
                </div>
                <div className="flex items-center gap-3 text-foreground/80">
                  <Phone className="w-4 h-4 text-primary" />
                  <span>+228 90 00 00 00</span>
                </div>
                <div className="flex items-center gap-3 text-foreground/80">
                  <MapPin className="w-4 h-4 text-primary" />
                  <span>Lomé, Togo</span>
                </div>
              </div>
            </div>

            {/* Formulaire Minimaliste */}
            <form className="md:col-span-2 space-y-4 bg-background/50 p-6 rounded-2xl border border-border-custom/50" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider opacity-60 block mb-2">Votre Email</label>
                <input type="email" placeholder="directeur@ecole.com" className="w-full bg-background border border-border-custom px-4 py-3 rounded-xl text-sm focus:outline-none focus:border-primary transition-all" />
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider opacity-60 block mb-2">Message</label>
                <textarea rows={3} placeholder="Demande de devis pour 500 étudiants..." className="w-full bg-background border border-border-custom px-4 py-3 rounded-xl text-sm focus:outline-none focus:border-primary transition-all resize-none" />
              </div>
              <button type="submit" className="w-full bg-primary hover:bg-primary-light text-white font-semibold py-3 rounded-xl text-sm transition-colors shadow-md">
                Envoyer ma demande
              </button>
            </form>

          </div>
        </section>

      </main>

      {/* FOOTER PREMIUM STYLÉ */}
      <footer className="border-t border-border-custom bg-card-custom/30 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 relative flex items-center justify-center bg-gradient-to-br from-primary-light to-primary-dark rounded-lg">
              <span className="text-white font-black text-sm">Y</span>
            </div>
            <span className="font-semibold text-sm tracking-tight opacity-80">
              © {new Date().getFullYear()} Yando Service. Tous droits réservés.
            </span>
          </div>
          <div className="flex items-center gap-6 text-xs text-foreground/60 font-medium">
            <a href="#" className="hover:text-primary transition-colors">Mentions Légales</a>
            <a href="#" className="hover:text-primary transition-colors">Confidentialité</a>
            <a href="#" className="hover:text-primary transition-colors">Documentation API</a>
          </div>
        </div>
      </footer>

      {/* BOUTON FLOTTANT WHATSAPP CHIC */}
      <a 
        href="https://wa.me/22890000000" /* Remplace par ton vrai numéro */
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 p-4 rounded-full bg-[#25D366] text-white shadow-xl hover:scale-110 active:scale-95 transition-all duration-300 hover:shadow-[#25D366]/30 flex items-center justify-center group"
        aria-label="Contact WhatsApp"
      >
        <MessageCircle className="w-6 h-6 fill-white text-[#25D366] group-hover:rotate-12 transition-transform" />
        <span className="absolute right-14 bg-white dark:bg-slate-900 text-foreground text-xs font-semibold px-3 py-1.5 rounded-lg border border-border-custom opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-md">
          Besoin d'aide ?
        </span>
      </a>

    </div>
  );
}