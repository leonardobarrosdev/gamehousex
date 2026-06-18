import { useState, useEffect, FormEvent } from 'react';
import { GAMES_DATA, APPS_DATA } from './data';
import { BLOG_POSTS, BlogPost } from './blogData';
import { GameOrApp } from './types';
import {
  Gamepad2,
  Cpu,
  Download,
  Search,
  BookOpen,
  Mail,
  ChevronLeft,
  ChevronRight,
  Star,
  Calendar,
  Clock,
  User,
  ArrowLeft,
  ExternalLink,
  Instagram,
  ArrowRight,
  Wifi,
  FileCheck,
  ShieldCheck,
  Zap,
  Menu,
  X,
  Sparkles,
  Info,
  CheckCircle,
  Hash
} from 'lucide-react';

// @ts-ignore
import collageBg from './assets/images/ps2_xbox360_collage_1781650334776.jpg';

export default function App() {
  // Navigation & View States
  const [activeTab, setActiveTab] = useState<'inicio' | 'jogos' | 'programas' | 'blog' | 'contato'>('inicio');
  const [selectedItem, setSelectedItem] = useState<GameOrApp | null>(null);
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  // Filter States for Games
  const [gameSearch, setGameSearch] = useState('');
  const [gameConsole, setGameConsole] = useState<string>('TODOS');
  const [gameLetter, setGameLetter] = useState<string>('TODOS');
  const [gamePage, setGamePage] = useState<number>(1);

  // Filter States for Apps/Programs
  const [appSearch, setAppSearch] = useState('');
  const [appCategory, setAppCategory] = useState<string>('TODOS');
  const [appLetter, setAppLetter] = useState<string>('TODOS');
  const [appPage, setAppPage] = useState<number>(1);

  // Filter States for Blog
  const [blogSearch, setBlogSearch] = useState('');
  const [blogPage, setBlogPage] = useState<number>(1);

  // UI Interactive States
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [contactSuccess, setContactSuccess] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  // Download simulation state
  const [downloadSimulation, setDownloadSimulation] = useState<{
    active: boolean;
    itemName: string;
    serverName: string;
    url: string;
    timeLeft: number;
    ready: boolean;
  } | null>(null);

  const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

  // Auto-scroll to top upon view changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab, selectedItem, selectedPost, gamePage, appPage, blogPage]);

  // Reset pagination when games filters change
  useEffect(() => {
    setGamePage(1);
  }, [gameSearch, gameConsole, gameLetter]);

  // Reset pagination when apps filters change
  useEffect(() => {
    setAppPage(1);
  }, [appSearch, appCategory, appLetter]);

  // Reset pagination when blog filters change
  useEffect(() => {
    setBlogPage(1);
  }, [blogSearch]);

  // Simulate download countdown
  useEffect(() => {
    if (!downloadSimulation) return;
    if (downloadSimulation.timeLeft <= 0) {
      setDownloadSimulation(prev => prev ? { ...prev, ready: true } : null);
      return;
    }

    const timer = setTimeout(() => {
      setDownloadSimulation(prev => prev ? { ...prev, timeLeft: prev.timeLeft - 1 } : null);
    }, 1000);

    return () => clearTimeout(timer);
  }, [downloadSimulation]);

  // Handle Contact Form Submit
  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.email || !contactForm.message) return;
    setContactSuccess(true);
    setTimeout(() => {
      setContactSuccess(false);
      setContactForm({ name: '', email: '', subject: '', message: '' });
    }, 5000);
  };

  // Handle Newsletter Submit
  const handleNewsletterSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setNewsletterSuccess(true);
    setTimeout(() => {
      setNewsletterSuccess(false);
      setNewsletterEmail('');
    }, 4000);
  };

  // Trigger simulated download gate
  const startDownloadGate = (item: GameOrApp, serverName: string, url: string) => {
    setDownloadSimulation({
      active: true,
      itemName: item.name,
      serverName: serverName,
      url: url,
      timeLeft: 3,
      ready: false
    });
  };

  const handleDownloadConfirm = () => {
    if (!downloadSimulation) return;
    window.open(downloadSimulation.url, '_blank', 'noopener,noreferrer');
    setDownloadSimulation(null);
  };

  const ITEMS_PER_PAGE_GAMES = 12;
  const ITEMS_PER_PAGE_APPS = 12;
  const ITEMS_PER_PAGE_BLOG = 2;

  // Filtered Games logic
  const filteredGames = GAMES_DATA.filter(game => {
    const matchesSearch = game.name.toLowerCase().includes(gameSearch.toLowerCase()) || 
                          (game.genre && game.genre.toLowerCase().includes(gameSearch.toLowerCase())) ||
                          game.developer.toLowerCase().includes(gameSearch.toLowerCase());
    
    const matchesConsole = gameConsole === 'TODOS' || game.platform === gameConsole;
    
    const matchesLetter = gameLetter === 'TODOS' || 
                          game.name.trim().toUpperCase().startsWith(gameLetter);

    return matchesSearch && matchesConsole && matchesLetter;
  });

  const totalGamePages = Math.ceil(filteredGames.length / ITEMS_PER_PAGE_GAMES);
  const pagedGames = filteredGames.slice((gamePage - 1) * ITEMS_PER_PAGE_GAMES, gamePage * ITEMS_PER_PAGE_GAMES);

  // Filtered Apps/Programs logic
  const filteredApps = APPS_DATA.filter(app => {
    const matchesSearch = app.name.toLowerCase().includes(appSearch.toLowerCase()) || 
                          (app.category && app.category.toLowerCase().includes(appSearch.toLowerCase())) ||
                          app.developer.toLowerCase().includes(appSearch.toLowerCase());
    
    const matchesCategory = appCategory === 'TODOS' || app.category === appCategory;
    
    const matchesLetter = appLetter === 'TODOS' || 
                          app.name.trim().toUpperCase().startsWith(appLetter);

    return matchesSearch && matchesCategory && matchesLetter;
  });

  const totalAppPages = Math.ceil(filteredApps.length / ITEMS_PER_PAGE_APPS);
  const pagedApps = filteredApps.slice((appPage - 1) * ITEMS_PER_PAGE_APPS, appPage * ITEMS_PER_PAGE_APPS);

  // Filtered Blog logic
  const filteredBlog = BLOG_POSTS.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(blogSearch.toLowerCase()) || 
                          post.summary.toLowerCase().includes(blogSearch.toLowerCase()) ||
                          post.content.toLowerCase().includes(blogSearch.toLowerCase()) ||
                          (post.tag && post.tag.toLowerCase().includes(blogSearch.toLowerCase()));
    return matchesSearch;
  });

  const totalBlogPages = Math.ceil(filteredBlog.length / ITEMS_PER_PAGE_BLOG);
  const pagedBlog = filteredBlog.slice((blogPage - 1) * ITEMS_PER_PAGE_BLOG, blogPage * ITEMS_PER_PAGE_BLOG);

  // Extract unique categories for apps
  const appCategories = ['TODOS', ...Array.from(new Set(APPS_DATA.map(a => a.category).filter(Boolean)))];

  // Quick navigate to filters from home categories
  const navigateToConsole = (consoleName: string) => {
    setGameConsole(consoleName);
    setGameLetter('TODOS');
    setGameSearch('');
    setSelectedItem(null);
    setActiveTab('jogos');
  };

  return (
    <div className="min-h-screen bg-[#070409] text-gray-100 flex flex-col font-sans transition-all selection:bg-pink-600 selection:text-white">
      {/* HEADER NAVBAR */}
      <header id="nav-header" className="sticky top-0 z-40 bg-[#0c0813]/95 backdrop-blur-md border-b border-[#231435]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo */}
          <div 
            onClick={() => { setActiveTab('inicio'); setSelectedItem(null); setSelectedPost(null); }} 
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-pink-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-pink-500/20 group-hover:scale-105 transition-all">
              <Gamepad2 className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center">
                <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-white via-gray-100 to-pink-500 bg-clip-text text-transparent">
                  GAME HOUSE
                </span>
                <span className="ml-1 px-1.5 py-0.5 rounded text-[10px] font-bold bg-pink-600 text-white shadow-sm shadow-pink-500/50">
                  X
                </span>
              </div>
              <span className="text-[10px] text-pink-500/80 font-semibold tracking-wider uppercase block -mt-1">
                O melhor do Retro
              </span>
            </div>
          </div>

          {/* Desktop Links */}
          <nav className="hidden md:flex items-center gap-8">
            <button 
              onClick={() => { setActiveTab('inicio'); setSelectedItem(null); setSelectedPost(null); }}
              className={`text-sm font-semibold tracking-wide uppercase transition-all duration-200 cursor-pointer ${
                activeTab === 'inicio' && !selectedItem && !selectedPost 
                  ? 'text-pink-500 border-b-2 border-pink-500 pb-1 -mb-[6px]' 
                  : 'text-gray-300 hover:text-white hover:translate-y-[-1px]'
              }`}
            >
              Início
            </button>
            <button 
              onClick={() => { setActiveTab('programas'); setSelectedItem(null); setSelectedPost(null); setAppLetter('TODOS'); setAppCategory('TODOS'); }}
              className={`text-sm font-semibold tracking-wide uppercase transition-all duration-200 cursor-pointer ${
                activeTab === 'programas' && !selectedItem && !selectedPost
                  ? 'text-pink-500 border-b-2 border-pink-500 pb-1 -mb-[6px]' 
                  : 'text-gray-300 hover:text-white hover:translate-y-[-1px]'
              }`}
            >
              Programas
            </button>
            <button 
              onClick={() => { setActiveTab('jogos'); setSelectedItem(null); setSelectedPost(null); setGameLetter('TODOS'); setGameConsole('TODOS'); }}
              className={`text-sm font-semibold tracking-wide uppercase transition-all duration-200 cursor-pointer ${
                activeTab === 'jogos' && !selectedItem && !selectedPost
                  ? 'text-pink-500 border-b-2 border-pink-500 pb-1 -mb-[6px]' 
                  : 'text-gray-300 hover:text-white hover:translate-y-[-1px]'
              }`}
            >
              Jogos
            </button>
            <button 
              onClick={() => { setActiveTab('blog'); setSelectedItem(null); setSelectedPost(null); }}
              className={`text-sm font-semibold tracking-wide uppercase transition-all duration-200 cursor-pointer ${
                activeTab === 'blog' && !selectedItem && !selectedPost
                  ? 'text-pink-500 border-b-2 border-pink-500 pb-1 -mb-[6px]' 
                  : 'text-gray-300 hover:text-white hover:translate-y-[-1px]'
              }`}
            >
              Blog
            </button>
            <button 
              onClick={() => { setActiveTab('contato'); setSelectedItem(null); setSelectedPost(null); }}
              className={`text-sm font-semibold tracking-wide uppercase transition-all duration-200 cursor-pointer ${
                activeTab === 'contato' && !selectedItem && !selectedPost
                  ? 'text-pink-500 border-b-2 border-pink-500 pb-1 -mb-[6px]' 
                  : 'text-gray-300 hover:text-white hover:translate-y-[-1px]'
              }`}
            >
              Contato
            </button>
          </nav>

          {/* Social / Contact Fast Desk Button */}
          <div className="hidden lg:flex items-center gap-4">
            <a 
              href="https://www.instagram.com/gamehousecbb" 
              target="_blank" 
              rel="noreferrer"
              className="px-4 py-2 text-xs font-semibold bg-pink-600/10 hover:bg-pink-600/20 text-pink-400 border border-pink-500/30 rounded-lg flex items-center gap-2 hover:scale-[1.02] active:scale-95 transition-all"
            >
              <Instagram className="w-4 h-4" />
              <span>@gamehousecbb</span>
            </a>
          </div>

          {/* Mobile Menu Icon */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
            className="md:hidden p-2 text-gray-300 hover:text-white focus:outline-none focus:ring-1 focus:ring-pink-500/50 rounded-lg"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

        </div>
      </header>

      {/* MOBILE NAV DRAWER */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-30 bg-[#070409]/95 backdrop-blur-lg pt-24 animate-fade-in flex flex-col px-6 gap-6">
          <button 
            onClick={() => { setActiveTab('inicio'); setSelectedItem(null); setSelectedPost(null); setMobileMenuOpen(false); }}
            className={`text-xl font-bold tracking-wide text-left py-2 border-b border-[#231435] ${activeTab === 'inicio' ? 'text-pink-500 pl-2' : 'text-gray-300'}`}
          >
            Início
          </button>
          <button 
            onClick={() => { setActiveTab('programas'); setSelectedItem(null); setSelectedPost(null); setAppLetter('TODOS'); setAppCategory('TODOS'); setMobileMenuOpen(false); }}
            className={`text-xl font-bold tracking-wide text-left py-2 border-b border-[#231435] ${activeTab === 'programas' ? 'text-pink-500 pl-2' : 'text-gray-300'}`}
          >
            Programas
          </button>
          <button 
            onClick={() => { setActiveTab('jogos'); setSelectedItem(null); setSelectedPost(null); setGameLetter('TODOS'); setGameConsole('TODOS'); setMobileMenuOpen(false); }}
            className={`text-xl font-bold tracking-wide text-left py-2 border-b border-[#231435] ${activeTab === 'jogos' ? 'text-pink-500 pl-2' : 'text-gray-300'}`}
          >
            Jogos
          </button>
          <button 
            onClick={() => { setActiveTab('blog'); setSelectedItem(null); setSelectedPost(null); setMobileMenuOpen(false); }}
            className={`text-xl font-bold tracking-wide text-left py-2 border-b border-[#231435] ${activeTab === 'blog' ? 'text-pink-500 pl-2' : 'text-gray-300'}`}
          >
            Blog
          </button>
          <button 
            onClick={() => { setActiveTab('contato'); setSelectedItem(null); setSelectedPost(null); setMobileMenuOpen(false); }}
            className={`text-xl font-bold tracking-wide text-left py-2 border-b border-[#231435] ${activeTab === 'contato' ? 'text-pink-500 pl-2' : 'text-gray-300'}`}
          >
            Contato
          </button>
          
          <div className="mt-8 flex flex-col gap-4">
            <span className="text-xs text-gray-500 uppercase tracking-widest">Siga nossa comunidade</span>
            <a 
              href="https://www.instagram.com/gamehousecbb" 
              target="_blank" 
              rel="noreferrer"
              className="py-3 px-4 bg-pink-600 font-semibold text-white rounded-xl flex items-center justify-center gap-2"
            >
              <Instagram className="w-5 h-5" />
              <span>Instagram Oficial</span>
            </a>
          </div>
        </div>
      )}

      {/* DETAILED GAME/APP DOWNLOAD PAGE VIEW */}
      {selectedItem ? (
        <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
          {/* Breadcrumbs */}
          <div className="flex items-center gap-2 text-xs text-gray-400 mb-6">
            <span className="hover:text-pink-500 cursor-pointer" onClick={() => { setSelectedItem(null); setActiveTab('inicio'); }}>Início</span>
            <ChevronRight className="w-3 h-3" />
            <span 
              className="hover:text-pink-500 cursor-pointer" 
              onClick={() => {
                setSelectedItem(null);
                setActiveTab(selectedItem.type === 'game' ? 'jogos' : 'programas');
              }}
            >
              {selectedItem.type === 'game' ? 'Jogos' : 'Programas'}
            </span>
            <ChevronRight className="w-3 h-3" />
            <span className="text-pink-400 font-medium truncate">{selectedItem.name}</span>
          </div>

          {/* Core Content Box */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Left Column: Visual, Media Card */}
            <div className="lg:col-span-1">
              <div className="bg-[#120d1c] border border-[#231435] rounded-3xl p-5 shadow-2xl relative overflow-hidden group">
                <div className="aspect-[3/4] w-full rounded-2xl overflow-hidden relative shadow-lg">
                  <img 
                    src={selectedItem.coverUrl} 
                    alt={selectedItem.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0c0813] via-transparent to-transparent opacity-80" />
                  
                  {/* Platform Tag */}
                  <span className="absolute top-4 left-4 px-3 py-1 bg-pink-600 text-[11px] font-extrabold tracking-widest text-white rounded-lg shadow-md shadow-pink-600/30">
                    {selectedItem.platform}
                  </span>
                </div>

                <div className="mt-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-400">Classificação</span>
                    <div className="flex items-center gap-1.5 px-3 py-1 bg-yellow-500/10 text-yellow-500 border border-yellow-500/20 rounded-lg text-sm font-bold">
                      <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                      {selectedItem.rating.toFixed(1)} / 5.0
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between border-t border-[#231435] pt-4">
                    <span className="text-sm text-gray-400">Downloads no site</span>
                    <span className="text-sm font-bold text-white flex items-center gap-1.5">
                      <Download className="w-4 h-4 text-pink-500 animate-bounce" />
                      {selectedItem.downloads}
                    </span>
                  </div>

                  <div className="flex items-center justify-between border-t border-[#231435] pt-4">
                    <span className="text-sm text-gray-400">Desenvolvedora</span>
                    <span className="text-sm font-medium text-gray-200 truncate max-w-[150px]">{selectedItem.developer}</span>
                  </div>
                </div>
              </div>

              {/* Technical specifications panel */}
              <div className="bg-[#120d1c] border border-[#231435] rounded-3xl p-6 mt-6 space-y-4">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <span className="w-1.5 h-4 bg-pink-500 rounded-full block"></span>
                  Detalhes Técnicos
                </h3>
                
                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div className="bg-[#1a1426] p-3 rounded-xl border border-[#231435]">
                    <span className="text-gray-400 block mb-1">Tamanho da ISO</span>
                    <span className="text-sm font-extrabold text-pink-400">{selectedItem.size}</span>
                  </div>
                  <div className="bg-[#1a1426] p-3 rounded-xl border border-[#231435]">
                    <span className="text-gray-400 block mb-1">Formato</span>
                    <span className="text-sm font-extrabold text-white">{selectedItem.format || 'ISO'}</span>
                  </div>
                  <div className="bg-[#1a1426] p-3 rounded-xl border border-[#231435]">
                    <span className="text-gray-400 block mb-1">Ano de Lançamento</span>
                    <span className="text-sm font-extrabold text-white">{selectedItem.releaseYear}</span>
                  </div>
                  <div className="bg-[#1a1426] p-3 rounded-xl border border-[#231435]">
                    <span className="text-gray-400 block mb-1">Idioma</span>
                    <span className="text-sm font-extrabold text-white flex items-center gap-1">
                      PT-BR 🇧🇷
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Descriptions & Downloads mirrors lists */}
            <div className="lg:col-span-2 space-y-6">
              
              {/* Back button + Heading */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <button 
                    onClick={() => {
                      setSelectedItem(null);
                      setActiveTab(selectedItem.type === 'game' ? 'jogos' : 'programas');
                    }}
                    className="group px-4 py-2 bg-[#120d1c] hover:bg-[#1f1530] border border-[#231435] text-xs font-semibold rounded-xl inline-flex items-center gap-2 transition-all cursor-pointer text-gray-300"
                  >
                    <ArrowLeft className="w-4 h-4 text-pink-500 group-hover:-translate-x-1 transition-transform" />
                    Voltar para a Lista
                  </button>
                  <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight mt-3">
                    {selectedItem.name}
                  </h1>
                </div>
              </div>

              {/* Tabs of description */}
              <div className="bg-[#120d1c] border border-[#231435] rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
                <div>
                  <h3 className="text-lg font-bold text-white mb-3">Sobre o Jogo / Programa</h3>
                  <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
                    {selectedItem.description}
                  </p>
                </div>

                <div className="border-t border-[#231435] pt-6 space-y-4">
                  <h3 className="text-base font-bold text-white">Principais Características</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="flex items-start gap-2.5 text-sm text-gray-300">
                      <div className="w-5 h-5 rounded-full bg-pink-500/10 flex items-center justify-center text-pink-500 flex-shrink-0 mt-0.5">
                        ✓
                      </div>
                      <span>ISO limpa e verificada livre de vírus ou modificações indesejadas.</span>
                    </div>
                    <div className="flex items-start gap-2.5 text-sm text-gray-300">
                      <div className="w-5 h-5 rounded-full bg-pink-500/10 flex items-center justify-center text-pink-500 flex-shrink-0 mt-0.5">
                        ✓
                      </div>
                      <span>Compatível 100% com OPL, emulador PCSX2 / Xenia ou de rádio no console.</span>
                    </div>
                    <div className="flex items-start gap-2.5 text-sm text-gray-300">
                      <div className="w-5 h-5 rounded-full bg-pink-500/10 flex items-center justify-center text-pink-500 flex-shrink-0 mt-0.5">
                        ✓
                      </div>
                      <span>Servidores rápidos com links encriptados de alta durabilidade.</span>
                    </div>
                    <div className="flex items-start gap-2.5 text-sm text-gray-300">
                      <div className="w-5 h-5 rounded-full bg-pink-500/10 flex items-center justify-center text-pink-500 flex-shrink-0 mt-0.5">
                        ✓
                      </div>
                      <span>Legendas e dublagens traduzidas inclusas (quando disponíveis).</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* SERVIDORES DE DOWNLOAD PANEL */}
              <div className="bg-[#120d1c] border-2 border-pink-500/40 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl relative">
                <div className="absolute -top-3 left-6 px-4 py-1 bg-pink-600 rounded-full text-[10px] font-extrabold tracking-widest text-white uppercase shadow-lg shadow-pink-600/30">
                  ⚡ Servidores Disponíveis (Redirect Direto)
                </div>

                <div className="pt-2">
                  <h2 className="text-xl sm:text-2xl font-black text-white">
                    Selecione um Servidor para Download
                  </h2>
                  <p className="text-gray-400 text-xs sm:text-sm mt-1">
                    Trabalhamos com múltiplos espelhos para garantir alta taxa de sucesso. Recomendamos o <strong className="text-pink-400">Mediafire</strong> para maior velocidade de transferência.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4">
                  {selectedItem.downloadMirrors.map((mirror, idx) => (
                    <div 
                      key={idx}
                      className="bg-[#1a1426] hover:bg-[#211933] border border-[#2c1b44] rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4 transition-all hover:border-pink-500/50"
                    >
                      <div className="flex items-center gap-4 w-full sm:w-auto">
                        <div className="w-12 h-12 rounded-xl bg-pink-500/10 flex items-center justify-center text-pink-500 flex-shrink-0">
                          {mirror.name === 'MediaFire' ? (
                            <Zap className="w-6 h-6 text-[#2979ff] fill-[#2979ff]/10" />
                          ) : mirror.name === 'Mega' ? (
                            <Zap className="w-6 h-6 text-red-500" />
                          ) : (
                            <Zap className="w-6 h-6 text-green-500" />
                          )}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="font-bold text-white text-base">
                              Espelho {mirror.name}
                            </h4>
                            {mirror.name === 'MediaFire' && (
                              <span className="px-2 py-0.5 bg-blue-500/10 text-blue-400 border border-blue-500/20 text-[9px] font-extrabold uppercase rounded">
                                RÁPIDO
                              </span>
                            )}
                          </div>
                          
                          {/* Speed info */}
                          <div className="flex items-center gap-3 text-xs text-gray-400 mt-1">
                            <span className="flex items-center gap-1 text-green-400">
                              <Wifi className="w-3.5 h-3.5" />
                              Velocidade: {mirror.speed || '15 MB/s'}
                            </span>
                            <span className="w-1 h-1 bg-gray-600 rounded-full"></span>
                            <span className="flex items-center gap-1 text-pink-400">
                              Status: {mirror.availability || '100%'}
                            </span>
                          </div>
                        </div>
                      </div>

                      <button 
                        onClick={() => startDownloadGate(selectedItem, mirror.name, mirror.url)}
                        className="w-full sm:w-auto px-6 py-3 bg-pink-600 hover:bg-pink-700 active:scale-[0.98] text-white text-xs font-bold tracking-wider uppercase rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-pink-600/20 transition-all cursor-pointer"
                      >
                        <Download className="w-4 h-4" />
                        <span>Baixar ISO</span>
                      </button>
                    </div>
                  ))}
                </div>

                <div className="bg-[#1b1225] rounded-2xl p-4 gap-3 flex items-start text-xs text-pink-400/90 border border-pink-500/10">
                  <Info className="w-5 h-5 flex-shrink-0 mt-0.5 text-pink-500" />
                  <div>
                    <span className="font-bold block text-white mb-0.5">Dificuldade com anúncios ou encurtadores?</span>
                    Não usamos nenhum encurtador de links malicioso ou popups indesejáveis! Seus cliques abrem diretamente o servidor de download logo após a nossa varredura de segurança contra malwares.
                  </div>
                </div>

              </div>

            </div>

          </div>
        </main>
      ) : selectedPost ? (
        // DETAILED BLOG POST VIEW
        <main className="flex-grow max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
          <div>
            <button 
              onClick={() => setSelectedPost(null)}
              className="group px-4 py-2 bg-[#120d1c] hover:bg-[#1f1530] border border-[#231435] text-xs font-semibold rounded-xl inline-flex items-center gap-2 transition-all cursor-pointer text-gray-300"
            >
              <ArrowLeft className="w-4 h-4 text-pink-500 group-hover:-translate-x-1 transition-transform" />
              Voltar ao Blog
            </button>
          </div>

          <article className="mt-6 bg-[#120d1c] border border-[#231435] rounded-3xl overflow-hidden shadow-2xl">
            {/* Cover image banner */}
            <div className="h-64 sm:h-96 w-full relative">
              <img src={selectedPost.imageUrl} alt={selectedPost.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#120d1c] via-black/40 to-black/60" />
              
              <div className="absolute bottom-6 left-6 right-6">
                <span className="px-3 py-1 bg-pink-600 text-[10px] font-extrabold uppercase tracking-widest text-white rounded shadow-md">
                  {selectedPost.tag}
                </span>
                <h1 className="text-xl sm:text-4xl font-extrabold text-white tracking-tight mt-3">
                  {selectedPost.title}
                </h1>
              </div>
            </div>

            {/* Meta bar */}
            <div className="px-6 py-4 bg-[#1a1426] border-b border-[#231435] flex flex-wrap items-center justify-between gap-4 text-xs text-gray-400">
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1.5">
                  <User className="w-4 h-4 text-pink-500" />
                  Por: {selectedPost.author}
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-pink-500" />
                  {selectedPost.date}
                </span>
              </div>
              <span className="flex items-center gap-1.5 px-2.5 py-1 bg-pink-600/10 text-pink-400 rounded-md font-semibold">
                <Clock className="w-3.5 h-3.5" />
                Leitura: {selectedPost.readTime}
              </span>
            </div>

            {/* Post full contents parsed as html or styled list */}
            <div className="p-6 sm:p-10 prose prose-invert max-w-none text-gray-300 leading-relaxed text-sm sm:text-base space-y-6">
              {/* Fallback structured content */}
              <div 
                dangerouslySetInnerHTML={{ __html: selectedPost.content }}
                className="blog-inner-html space-y-4" 
              />
            </div>

            {/* Author note */}
            <div className="m-6 sm:m-10 p-6 bg-[#1a1426] rounded-2xl border border-[#231435] flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-pink-600 flex items-center justify-center text-white text-lg font-bold">
                💡
              </div>
              <div>
                <h5 className="font-bold text-white">Comunidade Game House X</h5>
                <p className="text-xs text-gray-400 mt-0.5">
                  Nossos tutoriais são criados para fins informativos e educacionais de preservação de consoles obsoletos. Mantenha seus consoles vivos e compartilhe com os amigos retrô!
                </p>
              </div>
            </div>
          </article>
        </main>
      ) : (
        // DEFAULT NAVIGATION VIEWS
        <>
          {/* HOME VIEW ('inicio') */}
          {activeTab === 'inicio' && (
            <main className="flex-grow">
              
              {/* MAIN HERO HERO SECT */}
              <section id="hero-archive" className="relative py-24 sm:py-32 overflow-hidden bg-black">
                {/* Background mix collage */}
                <div className="absolute inset-0 z-0">
                  <img 
                    src={collageBg} 
                    alt="Coleção de jogos PS2 e Xbox 360" 
                    className="w-full h-full object-cover opacity-35" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#070409] via-[#070409]/90 to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070409] via-transparent to-black" />
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  
                  {/* Left Column Text Hero */}
                  <div className="lg:col-span-8 space-y-6 text-left">
                    
                    {/* Welcome Badge */}
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-pink-600/15 border border-pink-500/30 text-pink-400 rounded-full text-xs font-bold uppercase tracking-wider">
                      <Sparkles className="w-4 h-4 text-pink-500 animate-pulse" />
                      <span>Bem-vindo ao Game House X</span>
                    </div>

                    <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white leading-tight">
                      Reviva os <span className="bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 bg-clip-text text-transparent underline decoration-[#eb1e8f]/70">clássicos</span> que marcaram época.
                    </h1>

                    <p className="text-gray-300 text-sm sm:text-lg max-w-xl leading-relaxed">
                      Downloads de jogos e programas para PS1, PS2, Xbox 360 e PC. Tudo organizado de A a Z, sempre em português. Baixe diretamente, sem propagandas enganosas.
                    </p>

                    <div className="flex flex-wrap gap-4 pt-4">
                      <button 
                        onClick={() => { setActiveTab('jogos'); setGameLetter('TODOS'); setGameConsole('TODOS'); }}
                        className="px-6 py-3.5 bg-pink-600 hover:bg-pink-700 active:scale-95 font-bold rounded-xl text-sm tracking-wide uppercase flex items-center gap-2 shadow-lg shadow-pink-500/20 transition-all cursor-pointer"
                      >
                        <Gamepad2 className="w-4 h-4" />
                        <span>Explorar Jogos</span>
                      </button>
                      <button 
                        onClick={() => { setActiveTab('programas'); setAppLetter('TODOS'); setAppCategory('TODOS'); }}
                        className="px-6 py-3.5 bg-transparent hover:bg-white/5 font-bold rounded-xl text-sm tracking-wide uppercase border border-[#3b1c4b] flex items-center gap-2 transition-all cursor-pointer text-gray-200 hover:text-white"
                      >
                        <span>Ver Programas</span>
                        <ArrowRight className="w-4 h-4 text-pink-500" />
                      </button>
                    </div>

                  </div>

                  {/* Right Column Stats Grid */}
                  <div className="lg:col-span-4 hidden lg:grid grid-cols-2 gap-4">
                    <div className="bg-[#120d1c]/80 backdrop-blur border border-[#231435] p-5 rounded-3xl space-y-2">
                      <div className="w-10 h-10 rounded-xl bg-pink-600/10 flex items-center justify-center text-pink-500 font-extrabold text-lg">
                        #1
                      </div>
                      <span className="text-2xl font-black text-white">40+</span>
                      <p className="text-xs text-gray-400">Jogos Clássicos PS2 / 360</p>
                    </div>

                    <div className="bg-[#120d1c]/80 backdrop-blur border border-[#231435] p-5 rounded-3xl space-y-2">
                      <div className="w-10 h-10 rounded-xl bg-blue-600/10 flex items-center justify-center text-blue-400">
                        <Cpu className="w-5 h-5" />
                      </div>
                      <span className="text-2xl font-black text-white">10+</span>
                      <p className="text-xs text-gray-400">Emuladores & Mods</p>
                    </div>

                    <div className="bg-[#120d1c]/80 backdrop-blur border border-[#231435] p-5 rounded-3xl space-y-2">
                      <div className="w-10 h-10 rounded-xl bg-green-600/10 flex items-center justify-center text-green-400">
                        <CheckCircle className="w-5 h-5" />
                      </div>
                      <span className="text-2xl font-black text-white">100%</span>
                      <p className="text-xs text-gray-400">Verificado Seguro</p>
                    </div>

                    <div className="bg-[#120d1c]/80 backdrop-blur border border-[#231435] p-5 rounded-3xl space-y-2">
                      <div className="w-10 h-10 rounded-xl bg-purple-600/10 flex items-center justify-center text-purple-400">
                        <Download className="w-5 h-5" />
                      </div>
                      <span className="text-2xl font-black text-white">99%</span>
                      <p className="text-xs text-gray-400">Online MediaFire</p>
                    </div>
                  </div>

                </div>
              </section>

              {/* CHOOSE PLATFORM / CATEGORIES SECTION */}
              <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div>
                  <span className="text-xs font-black tracking-widest text-pink-500 uppercase block mb-1">
                    Categorias
                  </span>
                  <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                    Escolha sua plataforma
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
                  {/* PS1 Card */}
                  <div 
                    onClick={() => navigateToConsole('PS2')} // Navigate to PS2 category as template fallback or PS1 if we extend
                    className="bg-[#120d1c] hover:bg-[#1a1426] border border-[#231435] p-6 rounded-3xl flex flex-col justify-between h-48 cursor-pointer group transition-all duration-300 hover:-translate-y-1 hover:border-pink-500/30"
                  >
                    <div className="flex justify-between items-start">
                      <div className="w-12 h-12 rounded-2xl bg-indigo-600/10 flex items-center justify-center text-indigo-400">
                        <Gamepad2 className="w-6 h-6" />
                      </div>
                      <span className="text-xs text-gray-500 font-bold uppercase">32-Bit</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white group-hover:text-pink-500 transition-colors">PS1</h3>
                      <p className="text-xs text-gray-400 mt-1">Clássicos inesquecíveis da era de ouro de 32-bit.</p>
                      <span className="text-xs font-bold text-pink-500 flex items-center gap-1 mt-3 group-hover:underline">
                        Ver lista →
                      </span>
                    </div>
                  </div>

                  {/* PS2 Card */}
                  <div 
                    onClick={() => navigateToConsole('PS2')}
                    className="bg-[#120d1c] hover:bg-[#1a1426] border border-[#231435] p-6 rounded-3xl flex flex-col justify-between h-48 cursor-pointer group transition-all duration-300 hover:-translate-y-1 hover:border-pink-500/30"
                  >
                    <div className="flex justify-between items-start">
                      <div className="w-12 h-12 rounded-2xl bg-pink-600/10 flex items-center justify-center text-pink-400">
                        <Gamepad2 className="w-6 h-6" />
                      </div>
                      <span className="text-xs text-pink-500 font-bold uppercase animate-pulse">Populares</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white group-hover:text-pink-500 transition-colors">PS2</h3>
                      <p className="text-xs text-gray-400 mt-1">A maior e mais nostálgica biblioteca de jogos da história.</p>
                      <span className="text-xs font-bold text-pink-500 flex items-center gap-1 mt-3 group-hover:underline">
                        Ver lista →
                      </span>
                    </div>
                  </div>

                  {/* Xbox 360 Card (Neon border highlights) */}
                  <div 
                    onClick={() => navigateToConsole('Xbox 360')}
                    className="bg-[#120d1c] hover:bg-[#1d122e] border-2 border-pink-500 p-6 rounded-3xl flex flex-col justify-between h-48 cursor-pointer group transition-all duration-300 hover:-translate-y-1 neon-border-active"
                  >
                    <div className="flex justify-between items-start">
                      <div className="w-12 h-12 rounded-2xl bg-pink-600/20 flex items-center justify-center text-pink-500">
                        <Cpu className="w-6 h-6" />
                      </div>
                      <span className="text-xs text-pink-400 font-bold uppercase tracking-wider flex items-center gap-1">
                        <Sparkles className="w-3.5 h-3.5" />
                        Geração HD
                      </span>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">XBOX 360</h3>
                      <p className="text-xs text-pink-200/70 mt-1">JRPGs magníficos, ação de ponta e jogos cooperativos lendários.</p>
                      <span className="text-xs font-black text-pink-400 flex items-center gap-1 mt-3">
                        Ver lista →
                      </span>
                    </div>
                  </div>
                </div>
              </section>

              {/* JOGOS MAIS BAIXADOS (MOST DOWNLOADED GRID) */}
              <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 bg-[#09050d]/80 border-t border-[#1e142c]">
                <div className="flex items-end justify-between mb-8">
                  <div>
                    <span className="text-xs font-black tracking-widest text-pink-500 uppercase block mb-1">
                      Em Destaque
                    </span>
                    <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                      Jogos mais baixados
                    </h2>
                  </div>
                  <button 
                    onClick={() => { setActiveTab('jogos'); setGameLetter('TODOS'); setGameConsole('TODOS'); }}
                    className="text-pink-500 hover:text-pink-400 text-sm font-bold tracking-wide flex items-center gap-1 hover:underline cursor-pointer"
                  >
                    <span>Ver todos</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Grid lists */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                  {GAMES_DATA.slice(0, 8).map((game) => (
                    <div 
                      key={game.id}
                      onClick={() => setSelectedItem(game)}
                      className="bg-[#120d1c] border border-[#231435] rounded-2xl sm:rounded-3xl overflow-hidden cursor-pointer group hover:-translate-y-1.5 hover:border-pink-500/40 hover:shadow-2xl hover:shadow-pink-500/5 transition-all duration-300"
                    >
                      {/* Image cover container */}
                      <div className="aspect-[3/4] w-full relative overflow-hidden bg-black/40">
                        <img 
                          src={game.coverUrl} 
                          alt={game.name} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#120d1c] via-[#120d1c]/10 to-transparent opacity-80" />
                        
                        {/* Download count floating */}
                        <div className="absolute top-3 right-3 px-2 py-1 bg-black/75 backdrop-blur-md rounded-lg text-[10px] font-bold text-gray-200 flex items-center gap-1">
                          <Download className="w-3 h-3 text-pink-500" />
                          {game.downloads}
                        </div>

                        {/* Hover action banner overlay */}
                        <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 bg-[#eb1e8f]/90 text-white font-extrabold text-xs uppercase text-center tracking-wider transition-transform duration-300">
                          Baixar ISO Seguro
                        </div>
                      </div>

                      {/* Info body */}
                      <div className="p-4 space-y-1.5">
                        <div className="flex items-center gap-1.5">
                          <span className="px-2 py-0.5 bg-pink-500/20 text-pink-400 border border-pink-500/20 text-[9px] font-extrabold uppercase rounded">
                            {game.platform}
                          </span>
                          <span className="text-gray-400 text-[10px] uppercase tracking-wide font-medium">
                            {game.genre?.split(',')[0]}
                          </span>
                        </div>

                        <h3 className="font-bold text-white text-sm sm:text-base tracking-tight truncate group-hover:text-pink-400 duration-200">
                          {game.name}
                        </h3>

                        <div className="flex justify-between items-center text-[11px] text-gray-400 pt-1 border-t border-[#231435]">
                          <span>{game.releaseYear} • {game.size}</span>
                          <div className="flex items-center gap-0.5 text-yellow-500 font-bold">
                            <Star className="w-3.5 h-3.5 fill-yellow-500 text-yellow-500" />
                            {game.rating.toFixed(1)}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* INSTAGRAM SPONSOR BANNER PORTAL */}
              <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-pink-700 via-purple-900 to-indigo-900 p-8 sm:p-12 shadow-2xl text-left border border-pink-500/20">
                  <div className="absolute inset-0 opacity-10 bg-grid"></div>
                  
                  <div className="relative z-10 max-w-2xl space-y-4">
                    <span className="text-xs font-extrabold uppercase tracking-widest text-pink-200 block">
                      Canal de lançamentos
                    </span>
                    <h2 className="text-3xl sm:text-5xl font-black text-white leading-tight">
                      Acompanhe novos lançamentos no Instagram.
                    </h2>
                    <p className="text-white/80 text-sm sm:text-base leading-relaxed">
                      Siga <strong className="text-pink-100">@gamehousecbb</strong> para ser o primeiro a saber das novidades, tutoriais de destravamento e dicas exclusivas para desenterrar seu console retrô.
                    </p>

                    <div className="pt-4 flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
                      <a 
                        href="https://www.instagram.com/gamehousecbb" 
                        target="_blank" 
                        rel="noreferrer"
                        className="px-6 py-4 bg-white text-pink-700 font-black text-sm uppercase rounded-xl inline-flex items-center justify-center gap-2 transition-all hover:scale-[1.03] active:scale-95 text-center shadow-lg cursor-pointer"
                      >
                        <Instagram className="w-5 h-5 text-pink-600" />
                        <span>Siga @gamehousecbb</span>
                      </a>
                    </div>
                  </div>
                </div>
              </section>

              {/* NEWSLETTER SUBSCRIPTION FOR GEEK LOVERS */}
              <section className="bg-[#120d1c] border-t border-[#231435] py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-2xl space-y-6">
                  <div className="w-12 h-12 rounded-full bg-pink-600/10 flex items-center justify-center text-pink-500 mx-auto">
                    <Mail className="w-6 h-6 text-pink-500" />
                  </div>
                  
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white">Receba ISOS inéditas por e-mail</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    Não perca o upload de novas traduções de português do PS2 e clássicos raros catalogados da semana. Cadastre seu e-mail de fã abaixo!
                  </p>

                  <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row items-center gap-3">
                    <input 
                      type="email" 
                      placeholder="Seu melhor e-mail retro..."
                      required
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      className="w-full sm:flex-grow px-4 py-3.5 bg-[#070409] border border-[#231435] focus:border-pink-500 rounded-xl outline-none text-sm text-white placeholder-gray-500 focus:ring-1 focus:ring-pink-500"
                    />
                    <button 
                      type="submit"
                      className="w-full sm:w-auto px-6 py-3.5 bg-pink-600 hover:bg-pink-700 font-bold rounded-xl text-sm uppercase transition-all tracking-wider cursor-pointer"
                    >
                      Cadastrar
                    </button>
                  </form>

                  {newsletterSuccess && (
                     <div className="p-3 bg-pink-500/10 text-pink-400 border border-pink-500/20 rounded-xl text-xs flex items-center justify-center gap-2 animate-fade-in">
                       <CheckCircle className="w-4 h-4 text-pink-500" />
                       Cadastro realizado com sucesso! Prepare sua biblioteca retrô.
                     </div>
                  )}

                </div>
              </section>

            </main>
          )}

          {/* GAMES VIEW LIST ('jogos') */}
          {activeTab === 'jogos' && (
            <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-8">
              
              {/* Header section tag and search */}
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#231435]">
                <div>
                  <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                    Catálogo de Jogos
                  </h1>
                  <p className="text-gray-400 text-sm mt-1">
                    Encontre as melhores ISOs de PlayStation 1, PlayStation 2 e Xbox 360 em alta velocidade.
                  </p>
                </div>

                {/* Live filters and search inputs */}
                <div className="flex flex-col sm:flex-row gap-3 w-full md:max-w-md">
                  <div className="relative flex-grow">
                    <Search className="absolute top-3.5 left-4 text-gray-500 w-4 h-4" />
                    <input 
                      type="text" 
                      placeholder="Pesquisar por nome, gênero..."
                      value={gameSearch}
                      onChange={(e) => setGameSearch(e.target.value)}
                      className="w-full pl-11 pr-4 py-3 bg-[#120d1c] border border-[#231435] focus:border-pink-500 rounded-xl outline-none text-sm text-white placeholder-gray-500 focus:ring-1 focus:ring-pink-500"
                    />
                    {gameSearch && (
                      <button 
                        onClick={() => setGameSearch('')}
                        className="absolute right-3 top-3 text-xs bg-gray-700/50 hover:bg-gray-700 rounded px-1.5 py-0.5 text-gray-300"
                      >
                        Limpar
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Dynamic Console Filter Tabs */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest mr-3">Console:</span>
                {['TODOS', 'PS1', 'PS2', 'Xbox 360'].map((plat) => (
                  <button 
                    key={plat}
                    onClick={() => { setGameConsole(plat); setGameLetter('TODOS'); }}
                    className={`px-4.5 py-2 rounded-xl text-xs font-black tracking-wide uppercase transition-all ${
                      gameConsole === plat 
                        ? 'bg-pink-600 text-white shadow-md shadow-pink-600/30' 
                        : 'bg-[#120d1c] text-gray-400 hover:text-white hover:bg-[#1a1426] border border-[#231435]'
                    }`}
                  >
                    {plat === 'TODOS' ? 'Todos Consoles' : plat}
                  </button>
                ))}
              </div>

              {/* A-Z INDEX BAR WITH FILTER (MANDATORY REQUIREMENT: In pages from games and apps have list of A-Z for easy navigation.) */}
              <div className="bg-[#120d1c] border border-[#231435] rounded-2xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black tracking-widest text-pink-500 uppercase flex items-center gap-1.5">
                    <Hash className="w-3.5 h-3.5 text-pink-500" />
                    Navegação Alfabética A a Z
                  </span>
                  {gameLetter !== 'TODOS' && (
                    <button 
                      onClick={() => setGameLetter('TODOS')}
                      className="text-[11px] font-bold text-pink-400 hover:underline"
                    >
                      Remover Letra [x]
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap gap-1 sm:gap-2">
                  <button 
                    onClick={() => setGameLetter('TODOS')}
                    className={`flex-grow sm:flex-initial px-3 py-1.5 rounded-lg text-xs font-bold uppercase transition-all text-center ${
                      gameLetter === 'TODOS' 
                        ? 'bg-pink-600 text-white font-extrabold shadow-sm shadow-pink-600/25' 
                        : 'bg-[#1a1426]/70 text-gray-400 hover:text-white hover:bg-[#201730]'
                    }`}
                  >
                    TODOS
                  </button>
                  {ALPHABET.map((letter) => {
                    // Check if there are games starting with this letter (optional visual guide)
                    const hasItems = GAMES_DATA.some(g => g.name.trim().toUpperCase().startsWith(letter) && (gameConsole === 'TODOS' || g.platform === gameConsole));
                    
                    return (
                      <button 
                        key={letter}
                        onClick={() => setGameLetter(letter)}
                        className={`w-8 h-8 sm:w-9 sm:h-9 rounded-lg text-xs font-bold transition-all flex items-center justify-center ${
                          gameLetter === letter 
                            ? 'bg-pink-600 text-white font-extrabold shadow-md shadow-pink-600/30 ring-1 ring-pink-400' 
                            : hasItems
                              ? 'bg-[#1a1426] text-gray-200 hover:text-white hover:bg-pink-600/25 border border-[#2e1d44]'
                              : 'bg-black/20 text-gray-600 cursor-not-allowed border border-[#16111f]'
                        }`}
                        title={hasItems ? `Jogos iniciando com a letra ${letter}` : `Nenhum jogo cadastrado com a letra ${letter}`}
                        disabled={false} // Allow clicking anyway to let user see empty message or clear lists
                      >
                        {letter}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* GAME LISTINGS GRID */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest">
                    Mostrando {filteredGames.length} de {GAMES_DATA.length} resultados
                  </span>
                  {(gameConsole !== 'TODOS' || gameLetter !== 'TODOS' || gameSearch) && (
                    <button 
                      onClick={() => { setGameConsole('TODOS'); setGameLetter('TODOS'); setGameSearch(''); }}
                      className="text-xs text-pink-400 hover:underline font-bold"
                    >
                      Limpar Filtros
                    </button>
                  )}
                </div>

                {filteredGames.length > 0 ? (
                  <div className="space-y-8">
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                      {pagedGames.map((game) => (
                        <div 
                          key={game.id}
                          onClick={() => setSelectedItem(game)}
                          className="bg-[#120d1c] border border-[#231435] rounded-2xl overflow-hidden cursor-pointer group hover:-translate-y-1 hover:border-pink-500/40 hover:shadow-xl transition-all duration-300"
                        >
                          {/* Cover image container */}
                          <div className="aspect-[3/4] w-full relative overflow-hidden bg-black/40">
                            <img 
                              src={game.coverUrl} 
                              alt={game.name} 
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#120d1c] via-[#120d1c]/10 to-transparent opacity-80" />
                            
                            {/* Sizes */}
                            <span className="absolute bottom-3 left-3 px-2 py-0.5 bg-black/75 rounded text-[10px] font-bold text-gray-200">
                              {game.size}
                            </span>

                            <span className="absolute top-3 left-3 px-2 py-0.5 bg-pink-600/90 text-white text-[9px] font-extrabold rounded">
                              {game.platform}
                            </span>
                          </div>

                          {/* Info details */}
                          <div className="p-4 space-y-1">
                            <h3 className="font-extrabold text-white text-sm sm:text-base tracking-tight truncate group-hover:text-pink-400 duration-200">
                              {game.name}
                            </h3>
                            <div className="flex justify-between items-center text-[10px] text-gray-400">
                              <span>{game.genre?.split(',')[0] || 'Ação'}</span>
                              <span className="text-yellow-500 font-bold flex items-center gap-0.5">
                                ★ {game.rating.toFixed(1)}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Pagination Controls */}
                    {totalGamePages > 1 && (
                      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-[#231435]">
                        <span className="text-xs text-gray-400 font-medium">
                          Página <strong className="text-white">{gamePage}</strong> de <strong className="text-white">{totalGamePages}</strong> (Exibindo {pagedGames.length} de {filteredGames.length} jogos)
                        </span>
                        
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setGamePage(prev => Math.max(prev - 1, 1))}
                            disabled={gamePage === 1}
                            className={`p-2.5 rounded-xl border border-[#231435] flex items-center justify-center transition-all ${
                              gamePage === 1
                                ? 'text-gray-600 cursor-not-allowed bg-black/10'
                                : 'text-gray-300 hover:text-white hover:bg-[#1a1426] bg-[#120d1c]'
                            }`}
                            aria-label="Página anterior"
                          >
                            <ChevronLeft className="w-4 h-4" />
                          </button>

                          {Array.from({ length: totalGamePages }, (_, i) => i + 1).map((pg) => {
                            if (totalGamePages > 6 && pg !== 1 && pg !== totalGamePages && Math.abs(pg - gamePage) > 1) {
                              if (pg === 2 && gamePage > 3) return <span key="ellipsis-start" className="text-xs text-gray-500 px-1">...</span>;
                              if (pg === totalGamePages - 1 && gamePage < totalGamePages - 2) return <span key="ellipsis-end" className="text-xs text-gray-500 px-1">...</span>;
                              return null;
                            }

                            return (
                              <button
                                key={pg}
                                onClick={() => setGamePage(pg)}
                                className={`w-10 h-10 rounded-xl text-xs font-bold transition-all flex items-center justify-center border ${
                                  gamePage === pg
                                    ? 'bg-pink-600 border-pink-500 text-white shadow-md shadow-pink-600/30'
                                    : 'bg-[#120d1c] border-[#231435] text-gray-400 hover:text-white hover:bg-[#1a1426]'
                                }`}
                              >
                                {pg}
                              </button>
                            );
                          })}

                          <button
                            onClick={() => setGamePage(prev => Math.min(prev + 1, totalGamePages))}
                            disabled={gamePage === totalGamePages}
                            className={`p-2.5 rounded-xl border border-[#231435] flex items-center justify-center transition-all ${
                              gamePage === totalGamePages
                                ? 'text-gray-600 cursor-not-allowed bg-black/10'
                                : 'text-gray-300 hover:text-white hover:bg-[#1a1426] bg-[#120d1c]'
                            }`}
                            aria-label="Próxima página"
                          >
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="bg-[#120d1c] border border-[#231435] rounded-3xl p-12 text-center max-w-lg mx-auto space-y-4">
                    <span className="text-4xl">🎮</span>
                    <h3 className="text-xl font-bold text-white">Nenhum jogo encontrado</h3>
                    <p className="text-gray-400 text-sm">
                      Não encontramos nenhuma ISO que corresponda aos filtros de console <strong className="text-pink-400">"{gameConsole}"</strong> começando com a letra <strong className="text-pink-400">"{gameLetter}"</strong>.
                    </p>
                    <button 
                      onClick={() => { setGameConsole('TODOS'); setGameLetter('TODOS'); setGameSearch(''); }}
                      className="px-5 py-2.5 bg-pink-600 hover:bg-pink-700 font-bold rounded-xl text-xs uppercase"
                    >
                      Resetar todos os filtros
                    </button>
                  </div>
                )}
              </div>
            </main>
          )}

          {/* PROGRAMS VIEW LIST ('programas') */}
          {activeTab === 'programas' && (
            <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-8">
              
              {/* Header block with details */}
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#231435]">
                <div>
                  <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                    Programas & Emuladores
                  </h1>
                  <p className="text-gray-400 text-sm mt-1">
                    Ferramentas de RGH/JTAG, emulação de computadores/android, instaladores e dashboards originais.
                  </p>
                </div>

                {/* Live filters and search inputs */}
                <div className="flex flex-col sm:flex-row gap-3 w-full md:max-w-md">
                  <div className="relative flex-grow">
                    <Search className="absolute top-3.5 left-4 text-gray-500 w-4 h-4" />
                    <input 
                      type="text" 
                      placeholder="Pesquisar emuladores, dash..."
                      value={appSearch}
                      onChange={(e) => setAppSearch(e.target.value)}
                      className="w-full pl-11 pr-4 py-3 bg-[#120d1c] border border-[#231435] focus:border-pink-500 rounded-xl outline-none text-sm text-white placeholder-gray-500 focus:ring-1 focus:ring-pink-500"
                    />
                    {appSearch && (
                      <button 
                        onClick={() => setAppSearch('')}
                        className="absolute right-3 top-3 text-xs bg-gray-700/50 hover:bg-gray-700 rounded px-1.5 py-0.5 text-gray-300"
                      >
                        Limpar
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Dynamic Categories filter */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest mr-3">Categoria:</span>
                {appCategories.map((cat) => (
                  <button 
                    key={cat}
                    onClick={() => { setAppCategory(cat || 'TODOS'); setAppLetter('TODOS'); }}
                    className={`px-4.5 py-2 rounded-xl text-xs font-black tracking-wide uppercase transition-all ${
                      appCategory === cat 
                        ? 'bg-pink-600 text-white shadow-md shadow-pink-600/30' 
                        : 'bg-[#120d1c] text-gray-400 hover:text-white hover:bg-[#1a1426] border border-[#231435]'
                    }`}
                  >
                    {cat === 'TODOS' ? 'Todas Categorias' : cat}
                  </button>
                ))}
              </div>

              {/* A-Z NAVIGATION BAR FOR APPS (MANDATORY REQUIREMENT) */}
              <div className="bg-[#120d1c] border border-[#231435] rounded-2xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black tracking-widest text-pink-500 uppercase flex items-center gap-1.5">
                    <Hash className="w-3.5 h-3.5 text-pink-500" />
                    Navegação Alfabética de Programas A a Z
                  </span>
                  {appLetter !== 'TODOS' && (
                    <button 
                      onClick={() => setAppLetter('TODOS')}
                      className="text-[11px] font-bold text-pink-400 hover:underline"
                    >
                      Remover Letra [x]
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap gap-1 sm:gap-2">
                  <button 
                    onClick={() => setAppLetter('TODOS')}
                    className={`flex-grow sm:flex-initial px-3 py-1.5 rounded-lg text-xs font-bold uppercase transition-all text-center ${
                      appLetter === 'TODOS' 
                        ? 'bg-pink-600 text-white font-extrabold shadow-sm shadow-pink-600/25' 
                        : 'bg-[#1a1426]/70 text-gray-400 hover:text-white hover:bg-[#201730]'
                    }`}
                  >
                    TODOS
                  </button>
                  {ALPHABET.map((letter) => {
                    const hasItems = APPS_DATA.some(a => a.name.trim().toUpperCase().startsWith(letter) && (appCategory === 'TODOS' || a.category === appCategory));
                    
                    return (
                      <button 
                        key={letter}
                        onClick={() => setAppLetter(letter)}
                        className={`w-8 h-8 sm:w-9 sm:h-9 rounded-lg text-xs font-bold transition-all flex items-center justify-center ${
                          appLetter === letter 
                            ? 'bg-pink-600 text-white font-extrabold shadow-md shadow-pink-600/30' 
                            : hasItems
                              ? 'bg-[#1a1426] text-gray-200 hover:text-white hover:bg-pink-600/20 border border-[#2e1d44]'
                              : 'bg-black/20 text-gray-600 cursor-not-allowed border border-[#16111f]'
                        }`}
                        title={hasItems ? `Programas com a letra ${letter}` : `Nenhum programa cadastrado com a letra ${letter}`}
                      >
                        {letter}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* PROGRAM WORKINGS */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest">
                    Mostrando {filteredApps.length} de {APPS_DATA.length} resultados
                  </span>
                  {(appCategory !== 'TODOS' || appLetter !== 'TODOS' || appSearch) && (
                    <button 
                      onClick={() => { setAppCategory('TODOS'); setAppLetter('TODOS'); setAppSearch(''); }}
                      className="text-xs text-pink-400 hover:underline font-bold"
                    >
                      Limpar Filtros
                    </button>
                  )}
                </div>

                {filteredApps.length > 0 ? (
                  <div className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {pagedApps.map((app) => (
                        <div 
                          key={app.id}
                          onClick={() => setSelectedItem(app)}
                          className="bg-[#120d1c] hover:bg-[#1a1426]/75 border border-[#231435] rounded-3xl p-5 flex gap-4 cursor-pointer group hover:border-pink-500/40 hover:-translate-y-1.5 transition-all duration-300 shadow-xl"
                        >
                          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden bg-[#1a1426] relative flex-shrink-0">
                            <img src={app.coverUrl} className="w-full h-full object-cover group-hover:scale-105 duration-300" />
                            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                              <Cpu className="w-8 h-8 text-pink-500 opacity-60" />
                            </div>
                          </div>

                          <div className="flex-grow flex flex-col justify-between min-w-0">
                            <div>
                              <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                                <span className="px-2 py-0.5 bg-pink-500/10 text-pink-400 border border-pink-500/20 text-[10px] font-extrabold uppercase rounded">
                                  {app.category}
                                </span>
                                <span className="text-[10px] text-gray-400 uppercase">
                                  {app.platform}
                                </span>
                              </div>

                              <h3 className="font-bold text-white text-base tracking-tight truncate group-hover:text-pink-400 duration-200">
                                {app.name}
                              </h3>
                              <p className="text-gray-400 text-xs line-clamp-2 mt-1">
                                {app.description}
                              </p>
                            </div>

                            <div className="flex justify-between items-center mt-3 text-[11px] text-gray-400 pt-2 border-t border-[#231435]">
                              <span>Tamanho: {app.size}</span>
                              <span className="text-pink-500 font-bold group-hover:translate-x-1 duration-200 block">
                                Baixar Agora →
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Pagination Controls */}
                    {totalAppPages > 1 && (
                      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-[#231435]">
                        <span className="text-xs text-gray-400 font-medium">
                          Página <strong className="text-white">{appPage}</strong> de <strong className="text-white">{totalAppPages}</strong> (Exibindo {pagedApps.length} de {filteredApps.length} programas)
                        </span>
                        
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setAppPage(prev => Math.max(prev - 1, 1))}
                            disabled={appPage === 1}
                            className={`p-2.5 rounded-xl border border-[#231435] flex items-center justify-center transition-all ${
                              appPage === 1
                                ? 'text-gray-600 cursor-not-allowed bg-black/10'
                                : 'text-gray-300 hover:text-white hover:bg-[#1a1426] bg-[#120d1c]'
                            }`}
                            aria-label="Página anterior"
                          >
                            <ChevronLeft className="w-4 h-4" />
                          </button>

                          {Array.from({ length: totalAppPages }, (_, i) => i + 1).map((pg) => {
                            if (totalAppPages > 6 && pg !== 1 && pg !== totalAppPages && Math.abs(pg - appPage) > 1) {
                              if (pg === 2 && appPage > 3) return <span key="ellipsis-start" className="text-xs text-gray-500 px-1">...</span>;
                              if (pg === totalAppPages - 1 && appPage < totalAppPages - 2) return <span key="ellipsis-end" className="text-xs text-gray-500 px-1">...</span>;
                              return null;
                            }

                            return (
                              <button
                                key={pg}
                                onClick={() => setAppPage(pg)}
                                className={`w-10 h-10 rounded-xl text-xs font-bold transition-all flex items-center justify-center border ${
                                  appPage === pg
                                    ? 'bg-pink-600 border-pink-500 text-white shadow-md shadow-pink-600/30'
                                    : 'bg-[#120d1c] border-[#231435] text-gray-400 hover:text-white hover:bg-[#1a1426]'
                                }`}
                              >
                                {pg}
                              </button>
                            );
                          })}

                          <button
                            onClick={() => setAppPage(prev => Math.min(prev + 1, totalAppPages))}
                            disabled={appPage === totalAppPages}
                            className={`p-2.5 rounded-xl border border-[#231435] flex items-center justify-center transition-all ${
                              appPage === totalAppPages
                                ? 'text-gray-600 cursor-not-allowed bg-black/10'
                                : 'text-gray-300 hover:text-white hover:bg-[#1a1426] bg-[#120d1c]'
                            }`}
                            aria-label="Próxima página"
                          >
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="bg-[#120d1c] border border-[#231435] rounded-3xl p-12 text-center max-w-lg mx-auto space-y-4">
                    <span className="text-4xl">💾</span>
                    <h3 className="text-xl font-bold text-white">Nenhum programa encontrado</h3>
                    <p className="text-gray-400 text-sm">
                      Não encontramos nenhum aplicativo sob a categoria <strong className="text-pink-400">"{appCategory}"</strong> começando com a letra <strong className="text-pink-400">"{appLetter}"</strong>.
                    </p>
                    <button 
                      onClick={() => { setAppCategory('TODOS'); setAppLetter('TODOS'); setAppSearch(''); }}
                      className="px-5 py-2.5 bg-pink-600 hover:bg-pink-700 font-bold rounded-xl text-xs uppercase"
                    >
                      Resetar filtros
                    </button>
                  </div>
                )}
              </div>
            </main>
          )}

          {/* BLOG SECTION ('blog') */}
          {activeTab === 'blog' && (
            <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-8">
              
              {/* Header section tag and search */}
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#231435]">
                <div>
                  <span className="text-xs font-black tracking-widest text-pink-500 uppercase block mb-1">Conteúdo Retro</span>
                  <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                    Tutoriais e novidades
                  </h1>
                  <p className="text-gray-400 text-sm mt-1">
                    Conteúdo semanal sobre destravamento de consoles antigos, configurações de emulação e listas emocionantes.
                  </p>
                </div>

                {/* Search inputs for Blog */}
                <div className="flex flex-col sm:flex-row gap-3 w-full md:max-w-md">
                  <div className="relative flex-grow">
                    <Search className="absolute top-3.5 left-4 text-gray-500 w-4 h-4" />
                    <input 
                      type="text" 
                      placeholder="Pesquisar tutoriais, novidades..."
                      value={blogSearch}
                      onChange={(e) => setBlogSearch(e.target.value)}
                      className="w-full pl-11 pr-4 py-3 bg-[#120d1c] border border-[#231435] focus:border-pink-500 rounded-xl outline-none text-sm text-white placeholder-gray-500 focus:ring-1 focus:ring-pink-500"
                    />
                    {blogSearch && (
                      <button 
                        onClick={() => setBlogSearch('')}
                        className="absolute right-3 top-3 text-xs bg-gray-700/50 hover:bg-gray-700 rounded px-1.5 py-0.5 text-gray-300"
                      >
                        Limpar
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Show items counter & reset */}
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest">
                  Mostrando {filteredBlog.length} de {BLOG_POSTS.length} artigos
                </span>
                {blogSearch && (
                  <button 
                    onClick={() => setBlogSearch('')}
                    className="text-xs text-pink-400 hover:underline font-bold"
                  >
                    Limpar Pesquisa
                  </button>
                )}
              </div>

              {filteredBlog.length > 0 ? (
                <div className="space-y-8">
                  {/* Grid of articles */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {pagedBlog.map((post) => (
                      <div 
                        key={post.id}
                        onClick={() => setSelectedPost(post)}
                        className="bg-[#120d1c] hover:bg-[#1a1426] border border-[#231435] rounded-3xl overflow-hidden cursor-pointer group hover:-translate-y-1 hover:border-pink-500/30 hover:shadow-2xl transition-all duration-300"
                      >
                        <div className="h-56 relative overflow-hidden bg-black/40">
                          <img src={post.imageUrl} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#120d1c] to-transparent opacity-90" />
                          
                          <div className="absolute top-4 left-4 flex gap-2">
                            <span className="px-3 py-1 bg-pink-600 text-[10px] font-black uppercase text-white rounded">
                              {post.tag}
                            </span>
                          </div>

                          <span className="absolute bottom-4 right-4 px-2.5 py-1 bg-black/75 rounded text-[11px] font-medium text-gray-300 flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5 text-pink-500" />
                            {post.readTime}
                          </span>
                        </div>

                        <div className="p-6 space-y-3">
                          <span className="text-xs text-gray-500 font-bold">{post.date}</span>
                          <h3 className="font-extrabold text-white text-xl leading-tight group-hover:text-pink-500 duration-200">
                            {post.title}
                          </h3>
                          <p className="text-sm text-gray-400 line-clamp-2 leading-relaxed">
                            {post.summary}
                          </p>
                          
                          <span className="text-sm font-bold text-pink-500 flex items-center gap-1 group-hover:underline pt-2">
                            Ler artigo completo
                            <ArrowRight className="w-4 h-4 text-pink-500 group-hover:translate-x-1 duration-200" />
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Pagination Controls */}
                  {totalBlogPages > 1 && (
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-[#231435]">
                      <span className="text-xs text-gray-400 font-medium">
                        Página <strong className="text-white">{blogPage}</strong> de <strong className="text-white">{totalBlogPages}</strong> (Exibindo {pagedBlog.length} de {filteredBlog.length} artigos)
                      </span>
                      
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setBlogPage(prev => Math.max(prev - 1, 1))}
                          disabled={blogPage === 1}
                          className={`p-2.5 rounded-xl border border-[#231435] flex items-center justify-center transition-all ${
                            blogPage === 1
                              ? 'text-gray-600 cursor-not-allowed bg-black/10'
                              : 'text-gray-300 hover:text-white hover:bg-[#1a1426] bg-[#120d1c]'
                          }`}
                          aria-label="Página anterior"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>

                        {Array.from({ length: totalBlogPages }, (_, i) => i + 1).map((pg) => {
                          if (totalBlogPages > 6 && pg !== 1 && pg !== totalBlogPages && Math.abs(pg - blogPage) > 1) {
                            if (pg === 2 && blogPage > 3) return <span key="ellipsis-start" className="text-xs text-gray-500 px-1">...</span>;
                            if (pg === totalBlogPages - 1 && blogPage < totalBlogPages - 2) return <span key="ellipsis-end" className="text-xs text-gray-500 px-1">...</span>;
                            return null;
                          }

                          return (
                            <button
                              key={pg}
                              onClick={() => setBlogPage(pg)}
                              className={`w-10 h-10 rounded-xl text-xs font-bold transition-all flex items-center justify-center border ${
                                blogPage === pg
                                  ? 'bg-pink-600 border-pink-500 text-white shadow-md shadow-pink-600/30'
                                  : 'bg-[#120d1c] border-[#231435] text-gray-400 hover:text-white hover:bg-[#1a1426]'
                              }`}
                            >
                              {pg}
                            </button>
                          );
                        })}

                        <button
                          onClick={() => setBlogPage(prev => Math.min(prev + 1, totalBlogPages))}
                          disabled={blogPage === totalBlogPages}
                          className={`p-2.5 rounded-xl border border-[#231435] flex items-center justify-center transition-all ${
                            blogPage === totalBlogPages
                              ? 'text-gray-600 cursor-not-allowed bg-black/10'
                              : 'text-gray-300 hover:text-white hover:bg-[#1a1426] bg-[#120d1c]'
                          }`}
                          aria-label="Próxima página"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="bg-[#120d1c] border border-[#231435] rounded-3xl p-12 text-center max-w-lg mx-auto space-y-4">
                  <span className="text-4xl text-gray-500">🔍</span>
                  <h3 className="text-xl font-bold text-white">Nenhum artigo encontrado</h3>
                  <p className="text-gray-400 text-sm">
                    Não encontramos nenhuma publicação correspondente ao termo <strong className="text-pink-400">"{blogSearch}"</strong>.
                  </p>
                  <button 
                    onClick={() => setBlogSearch('')}
                    className="px-5 py-2.5 bg-pink-600 hover:bg-pink-700 font-bold rounded-xl text-xs uppercase cursor-pointer"
                  >
                    Resetar filtros
                  </button>
                </div>
              )}
            </main>
          )}

          {/* CONTACT SECTION ('contato') */}
          {activeTab === 'contato' && (
            <main className="flex-grow w-full">
              
              {/* Cover Banner */}
              <div className="bg-gradient-to-r from-pink-900 to-[#120d1c] py-16 inline-block w-full border-b border-[#231435]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-2">
                  <span className="text-xs font-black tracking-widest text-pink-300 uppercase block">Fale Conosco</span>
                  <h1 className="text-4xl sm:text-5xl font-black text-white">Contato</h1>
                  <p className="text-gray-300 text-sm max-w-xl">
                    Tem uma sugestão de jogo para adicionarmos? Encontrou algum link quebrado? Quer fazer parceria de canais do YouTube? Envie-nos uma mensagem abaixo.
                  </p>
                </div>
              </div>

              {/* Content forms & details */}
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
                
                {/* Form left */}
                <div className="lg:col-span-8 bg-[#120d1c] border border-[#231435] rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
                  <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <span className="w-1.5 h-5 bg-pink-500 rounded-full block"></span>
                    Envie sua mensagem
                  </h3>

                  {contactSuccess ? (
                    <div className="p-6 bg-pink-500/10 text-pink-400 border-2 border-pink-500/30 rounded-2xl flex flex-col items-center text-center space-y-3 animate-fade-in">
                      <CheckCircle className="w-12 h-12 text-pink-500 animate-bounce" />
                      <h4 className="font-bold text-lg text-white">Mensagem Enviada!</h4>
                      <p className="text-sm max-w-sm">
                        Obrigado pelo contato! Nossa equipe de catalogadores retro analisará sua sugestão e responderá no e-mail informado o mais breve possível.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleContactSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-xs font-bold text-gray-400 uppercase">Nome</label>
                          <input 
                            type="text" 
                            required
                            placeholder="Seu nome completo"
                            value={contactForm.name}
                            onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                            className="w-full px-4 py-3 bg-[#070409] border border-[#231435] focus:border-pink-500 rounded-xl outline-none text-sm text-white focus:ring-1 focus:ring-pink-500"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-xs font-bold text-gray-400 uppercase">E-mail</label>
                          <input 
                            type="email" 
                            required
                            placeholder="seuemail@exemplo.com"
                            value={contactForm.email}
                            onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                            className="w-full px-4 py-3 bg-[#070409] border border-[#231435] focus:border-pink-500 rounded-xl outline-none text-sm text-white focus:ring-1 focus:ring-pink-500"
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-gray-400 uppercase">Assunto</label>
                        <input 
                          type="text" 
                          required
                          placeholder="Sugestão de ISO, link corrompido, bugs..."
                          value={contactForm.subject}
                          onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                          className="w-full px-4 py-3 bg-[#070409] border border-[#231435] focus:border-pink-500 rounded-xl outline-none text-sm text-white focus:ring-1 focus:ring-pink-500"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-gray-400 uppercase">Mensagem</label>
                        <textarea 
                          rows={5}
                          required
                          placeholder="Descreva detalhes como nome do jogo, console, etc..."
                          value={contactForm.message}
                          onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                          className="w-full px-4 py-3 bg-[#070409] border border-[#231435] focus:border-pink-500 rounded-xl outline-none text-sm text-white focus:ring-1 focus:ring-pink-500 resize-none"
                        ></textarea>
                      </div>

                      <button 
                        type="submit"
                        className="w-full px-6 py-3.5 bg-pink-600 hover:bg-pink-700 font-bold rounded-xl text-sm uppercase tracking-wider text-center flex items-center justify-center gap-2 transition-all cursor-pointer"
                      >
                        <Mail className="w-4 h-4" />
                        <span>Enviar Mensagem</span>
                      </button>
                    </form>
                  )}

                </div>

                {/* Info side right */}
                <div className="lg:col-span-4 space-y-6">
                  
                  {/* Channels block */}
                  <div className="bg-[#120d1c] border border-[#231435] rounded-3xl p-6 space-y-6 shadow-xl">
                    <h4 className="font-bold text-white text-md uppercase tracking-wider mb-2">Canais de Atendimento</h4>
                    
                    <div className="flex items-start gap-3 text-sm text-gray-300">
                      <div className="w-10 h-10 rounded-xl bg-pink-500/10 flex items-center justify-center text-pink-500 flex-shrink-0 mt-0.5">
                        <Instagram className="w-5 h-5 animate-pulse" />
                      </div>
                      <div>
                        <strong className="text-white block">Instagram Oficial</strong>
                        <span className="text-xs text-gray-400">@gamehousecbb</span>
                        <a href="https://www.instagram.com/gamehousecbb" className="text-xs text-pink-500 font-bold block mt-1 hover:underline">Siga nossa página →</a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 border-t border-[#231435] pt-4 text-sm text-gray-300">
                      <div className="w-10 h-10 rounded-xl bg-pink-500/10 flex items-center justify-center text-pink-500 flex-shrink-0 mt-0.5">
                        <Mail className="w-5 h-5" />
                      </div>
                      <div>
                        <strong className="text-white block">E-mail de Contato</strong>
                        <span className="text-xs text-gray-400">contato@gamehousex.com</span>
                        <span className="text-[10px] bg-pink-600/10 text-pink-400 px-1 py-0.5 font-bold rounded block mt-1 w-max">Suporte 24/7</span>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 border-t border-[#231435] pt-4 text-sm text-gray-300">
                      <div className="w-10 h-10 rounded-xl bg-pink-500/10 flex items-center justify-center text-pink-500 flex-shrink-0 mt-0.5">
                        💬
                      </div>
                      <div>
                        <strong className="text-white block">Comunidade Discord</strong>
                        <span className="text-xs text-gray-400">Canal exclusivo em breve!</span>
                        <span className="text-xs text-pink-500 font-bold block mt-1">Inscreva-se na nossa newsletter</span>
                      </div>
                    </div>
                  </div>

                  {/* Safety box */}
                  <div className="bg-gradient-to-tr from-[#1b1225] to-[#120d1c] border border-pink-500/10 p-6 rounded-3xl space-y-4">
                    <h4 className="font-bold text-white text-sm uppercase tracking-wider flex items-center gap-1.5">
                      <ShieldCheck className="w-5 h-5 text-pink-500" />
                      Anti-Slop Garantido
                    </h4>
                    <p className="text-xs text-gray-400 leading-relaxed">
                      Nossas ISOs de roms são compactadas utilizando o formato Ultra-ISO ou GZ quando aplicáveis, reduzindo até 40% do tamanho para economizar espaço e tempo. Todos os arquivos passam por um script automático de checagem MD5 de integridade.
                    </p>
                  </div>

                </div>

              </div>
            </main>
          )}
        </>
      )}

      {/* FOOTER SHELL (REPLICATED ACCURATELY AS REQUESTED) */}
      <footer className="bg-[#0b080f] border-t border-[#1b1225] pt-12 pb-6 mt-16 text-left">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Logo column */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-pink-600 flex items-center justify-center">
                <Gamepad2 className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="text-lg font-black tracking-tight text-white block">GAME HOUSE X</span>
                <span className="text-[9px] text-pink-500 uppercase tracking-widest block font-bold">ROMS SANCTUARY</span>
              </div>
            </div>
            
            <p className="text-xs text-gray-400 max-w-sm leading-relaxed">
              A maior comunidade brasileira de downloads de jogos retrô e programas para PS1, PS2, Xbox 360 e PC. Reviva os clássicos do mundo anime e preserve a história dos consoles de 128-bit e HD.
            </p>

            <div className="flex items-center gap-2 pt-2 text-pink-400 hover:text-pink-300 font-bold text-xs">
              <Instagram className="w-4 h-4 text-pink-500" />
              <a href="https://www.instagram.com/gamehousecbb" className="hover:underline">@gamehousecbb</a>
            </div>
          </div>

          {/* Programs Links */}
          <div className="space-y-3">
            <h4 className="font-extrabold text-[#eb1e8f] text-xs uppercase tracking-widest">Programas</h4>
            <ul className="space-y-2 text-xs text-gray-400">
              <li>
                <button 
                  onClick={() => { setActiveTab('programas'); setAppCategory('Emulator'); setAppLetter('TODOS'); setSelectedItem(null); }}
                  className="hover:text-white transition-colors cursor-pointer block text-left"
                >
                  PCSX2 & Xenia (Emuladores PC)
                </button>
              </li>
              <li>
                <button 
                  onClick={() => { setActiveTab('programas'); setAppCategory('Dashboard'); setAppLetter('TODOS'); setSelectedItem(null); }}
                  className="hover:text-white transition-colors cursor-pointer block text-left"
                >
                  Aurora & OPL (Dashboards Console)
                </button>
              </li>
              <li>
                <button 
                  onClick={() => { setActiveTab('programas'); setAppCategory('Modding'); setAppLetter('TODOS'); setSelectedItem(null); }}
                  className="hover:text-white transition-colors cursor-pointer block text-left"
                >
                  Horizon & J-Runner (Modificação NAND)
                </button>
              </li>
            </ul>
          </div>

          {/* Games Links */}
          <div className="space-y-3">
            <h4 className="font-extrabold text-[#eb1e8f] text-xs uppercase tracking-widest">Jogos</h4>
            <ul className="space-y-2 text-xs text-gray-400">
              <li>
                <button 
                  onClick={() => { setActiveTab('jogos'); setGameConsole('PS1'); setGameLetter('TODOS'); setSelectedItem(null); }}
                  className="hover:text-white transition-colors cursor-pointer block text-left"
                >
                  Jogos Clássicos PS1 (32-Bit)
                </button>
              </li>
              <li>
                <button 
                  onClick={() => { setActiveTab('jogos'); setGameConsole('PS2'); setGameLetter('TODOS'); setSelectedItem(null); }}
                  className="hover:text-white transition-colors cursor-pointer block text-left"
                >
                  Jogos Clássicos PS2 (128-Bit)
                </button>
              </li>
              <li>
                <button 
                  onClick={() => { setActiveTab('jogos'); setGameConsole('Xbox 360'); setGameLetter('TODOS'); setSelectedItem(null); }}
                  className="hover:text-white transition-colors cursor-pointer block text-left"
                >
                  Jogos Xbox 360 (Geração HD)
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Outer bottom copyright bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-6 border-t border-[#181122] flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-gray-500">
          <span>© 2026 GAME HOUSE X — Todos os direitos reservados. Todos os arquivos são de propriedade dos seus respectivos donos.</span>
          <a href="mailto:contato@gamehousex.com" className="hover:text-pink-400 transition-colors flex items-center gap-1">
            <Mail className="w-3.5 h-3.5 text-pink-500" />
            contato@gamehousex.com
          </a>
        </div>
      </footer>

      {/* HIGH FIDELITY DOWNLOAD SIMULATION INTERMEDIATE GATE OVERLAY */}
      {downloadSimulation && (
        <div className="fixed inset-0 z-50 overflow-y-auto block">
          {/* Backdrop blur */}
          <div className="fixed inset-0 bg-[#070409]/95 backdrop-blur-md transition-opacity"></div>
          
          <div className="flex min-h-full items-center justify-center p-4 text-center sm:p-0 z-50 relative">
            <div className="relative transform overflow-hidden rounded-3xl bg-[#120d1c] border-2 border-pink-500 text-left shadow-2xl transition-all sm:my-8 sm:w-full sm:max-w-lg p-6 sm:p-8 space-y-6">
              
              {/* Close Button */}
              <button 
                onClick={() => setDownloadSimulation(null)}
                className="absolute right-4 top-4 p-1.5 bg-gray-800 text-gray-400 hover:text-white rounded-lg cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Title & Info */}
              <div className="text-center space-y-2">
                <div className="w-16 h-16 rounded-full bg-pink-500/10 flex items-center justify-center text-pink-500 mx-auto animate-bounce">
                  <ShieldCheck className="w-8 h-8" />
                </div>
                
                <h3 className="text-xl sm:text-2xl font-black text-white">
                  Verificando espelho de download
                </h3>
                <p className="text-xs text-gray-400">
                  Estamos testando a integridade das partes e criando o canal de túnel seguro com o servidor <strong className="text-pink-400">{downloadSimulation.serverName}</strong>.
                </p>
              </div>

              {/* Intermediate status countdown bar */}
              <div className="bg-[#1a1426] p-5 rounded-2xl border border-[#2c1b44] text-center space-y-4">
                <div className="flex items-center justify-between text-xs text-gray-300">
                  <span className="flex items-center gap-1 font-bold">
                    <FileCheck className="w-4 h-4 text-pink-500" />
                    Arquivo: {downloadSimulation.itemName}
                  </span>
                  <span className="text-[10px] bg-pink-500 text-white px-2 py-0.5 rounded uppercase font-bold">
                    Seguro
                  </span>
                </div>

                {!downloadSimulation.ready ? (
                  <div className="space-y-2">
                    <div className="h-2 w-full bg-[#120d1c] rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-pink-500 rounded-full transition-all duration-1000"
                        style={{ width: `${((3 - downloadSimulation.timeLeft) / 3) * 100}%` }}
                      ></div>
                    </div>
                    <span className="text-xs text-pink-400 font-extrabold tracking-wider block">
                      Aguarde {downloadSimulation.timeLeft} segundos...
                    </span>
                  </div>
                ) : (
                  <div className="p-3 bg-pink-500/10 border border-pink-500/20 text-pink-400 rounded-xl text-xs flex items-center justify-center gap-2 animate-fade-in font-black">
                     ✓ Espelho autenticado com sucesso! Pronto para download.
                  </div>
                )}
              </div>

              {/* Action buttons */}
              <div className="flex flex-col gap-3">
                <button 
                  disabled={!downloadSimulation.ready}
                  onClick={handleDownloadConfirm}
                  className={`w-full py-4 rounded-xl text-sm font-black uppercase tracking-wider flex items-center justify-center gap-2 border shadow-lg transition-all ${
                    downloadSimulation.ready 
                      ? 'bg-pink-600 hover:bg-pink-700 hover:scale-[1.02] active:scale-95 text-white border-pink-500 shadow-pink-600/30 cursor-pointer' 
                      : 'bg-gray-800 text-gray-500 border-gray-700 cursor-not-allowed shadow-none'
                  }`}
                >
                  <ExternalLink className="w-5 h-5" />
                  <span>Ir para o {downloadSimulation.serverName}</span>
                </button>

                <button 
                  onClick={() => setDownloadSimulation(null)}
                  className="w-full py-3 bg-transparent hover:bg-white/5 text-gray-400 hover:text-white font-bold text-xs uppercase text-center rounded-xl transition-all cursor-pointer"
                >
                  Cancelar download
                </button>
              </div>

              {/* Status details footer */}
              <div className="text-[10px] text-gray-500 text-center flex items-center justify-center gap-1">
                <span>🔒 Criptografia SSL Ativa</span>
                <span>•</span>
                <span>Análise de Malware: OK</span>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
}
