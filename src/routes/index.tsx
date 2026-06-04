import { useState, useEffect } from 'react';
import { Settings, Clock, Droplet, ChevronLeft, ChevronRight, Globe, Moon, Sun, LogOut, Shield, Info } from 'lucide-react';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('welcome');
  const [user, setUser] = useState<any>(null);
  const [language, setLanguage] = useState('es');
  const [theme, setTheme] = useState('light');
  const [todayWater, setTodayWater] = useState(0);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [motivationIndex, setMotivationIndex] = useState(0);

  // Cargar datos guardados
  useEffect(() => {
    const saved = localStorage.getItem('userData');
    const savedLang = localStorage.getItem('language') || 'es';
    const savedTheme = localStorage.getItem('theme') || 'light';
    const savedWater = localStorage.getItem('todayWater') || '0';

    if (saved) setUser(JSON.parse(saved));
    setLanguage(savedLang);
    setTheme(savedTheme);
    setTodayWater(parseInt(savedWater));

    // Aplicar tema
    if (savedTheme === 'dark') {
      document.documentElement.classList.add('dark');
    }
  }, []);

  // Cambiar frase motivacional cada 8 segundos
  useEffect(() => {
    const interval = setInterval(() => {
      setMotivationIndex(prev => (prev + 1) % translations[language].phrases.length);
    }, 8000);
    return () => clearInterval(interval);
  }, [language]);

  // Textos traduidos
  const translations = {
    es: {
      welcome: 'Bienvenido a GotaApp',
      hello: 'Hola',
      name: 'Tu Nombre',
      weight: 'Peso (kg)',
      height: 'Altura (cm)',
      dailyGoal: 'Meta diaria (ml)',
      start: 'Comenzar',
      motivational: '¡Cada gota cuenta! Vamos a hidratarte',
      myHydration: 'Mi Hidratación',
      todayIntake: 'Consumo de hoy',
      addWater: '+ 250ml',
      viewHistory: 'Ver Historial',
      settings: 'Ajustes',
      language: 'Idioma',
      theme: 'Tema',
      appInfo: 'Información',
      privacy: 'Política de Privacidad',
      logout: 'Cerrar Sesión',
      aboutText: 'GotaApp te ayuda a mantener una hidratación adecuada registrando tu consumo diario de agua.',
      privacyText: 'Tus datos son privados y seguros. GotaApp no comparte información con terceros.',
      history: 'Historial',
      noData: 'Sin registros',
      spanish: 'Español',
      english: 'English',
      portuguese: 'Português',
      french: 'Français',
      light: 'Claro',
      dark: 'Oscuro',
      confirm: '¿Estás seguro que deseas cerrar sesión?',
      cancel: 'Cancelar',
      ml: 'ml',
      phrases: [
        '💧 ¡Hidratación es salud!',
        '💧 Bebe agua, vive mejor',
        '💧 Cada sorbo cuenta',
        '💧 Tu cuerpo te lo agradecerá',
        '💧 ¡Vas muy bien! Sigue hidratándote',
        '💧 El agua es vida, ¡no olvides beber!',
        '💧 Recuerda: ¡Beber agua es importante!',
        '💧 ¡Sigues el ritmo! Mantén la hidratación'
      ]
    },
    en: {
      welcome: 'Welcome to GotaApp',
      hello: 'Hello',
      name: 'Your Name',
      weight: 'Weight (kg)',
      height: 'Height (cm)',
      dailyGoal: 'Daily goal (ml)',
      start: 'Start',
      motivational: 'Every drop counts! Let\'s hydrate',
      myHydration: 'My Hydration',
      todayIntake: 'Today\'s Intake',
      addWater: '+ 250ml',
      viewHistory: 'View History',
      settings: 'Settings',
      language: 'Language',
      theme: 'Theme',
      appInfo: 'Information',
      privacy: 'Privacy Policy',
      logout: 'Logout',
      aboutText: 'GotaApp helps you maintain proper hydration by tracking your daily water intake.',
      privacyText: 'Your data is private and secure. GotaApp does not share information with third parties.',
      history: 'History',
      noData: 'No records',
      spanish: 'Español',
      english: 'English',
      portuguese: 'Português',
      french: 'Français',
      light: 'Light',
      dark: 'Dark',
      confirm: 'Are you sure you want to logout?',
      cancel: 'Cancel',
      ml: 'ml',
      phrases: [
        '💧 Hydration is health!',
        '💧 Drink water, live better',
        '💧 Every sip counts',
        '💧 Your body will thank you',
        '💧 You\'re doing great! Keep hydrating',
        '💧 Water is life, don\'t forget to drink!',
        '💧 Remember: Drinking water is important!',
        '💧 You\'re on pace! Maintain hydration'
      ]
    },
    pt: {
      welcome: 'Bem-vindo ao GotaApp',
      hello: 'Olá',
      name: 'Seu Nome',
      weight: 'Peso (kg)',
      height: 'Altura (cm)',
      dailyGoal: 'Meta diária (ml)',
      start: 'Começar',
      motivational: 'Cada gota conta! Vamos hidratar',
      myHydration: 'Minha Hidratação',
      todayIntake: 'Consumo de hoje',
      addWater: '+ 250ml',
      viewHistory: 'Ver Histórico',
      settings: 'Configurações',
      language: 'Idioma',
      theme: 'Tema',
      appInfo: 'Informação',
      privacy: 'Política de Privacidade',
      logout: 'Sair',
      aboutText: 'GotaApp ajuda você a manter uma hidratação adequada registrando seu consumo diário de água.',
      privacyText: 'Seus dados são privados e seguros. GotaApp não compartilha informações com terceiros.',
      history: 'Histórico',
      noData: 'Sem registros',
      spanish: 'Español',
      english: 'English',
      portuguese: 'Português',
      french: 'Français',
      light: 'Claro',
      dark: 'Escuro',
      confirm: 'Tem certeza que deseja sair?',
      cancel: 'Cancelar',
      ml: 'ml',
      phrases: [
        '💧 Hidratação é saúde!',
        '💧 Beba água, viva melhor',
        '💧 Cada gole conta',
        '💧 Seu corpo agradecerá',
        '💧 Você está indo bem! Continue hidratando',
        '💧 Água é vida, não se esqueça de beber!',
        '💧 Lembre-se: Beber água é importante!',
        '💧 Você está no ritmo! Mantenha a hidratação'
      ]
    },
    fr: {
      welcome: 'Bienvenue sur GotaApp',
      hello: 'Bonjour',
      name: 'Votre Nom',
      weight: 'Poids (kg)',
      height: 'Taille (cm)',
      dailyGoal: 'Objectif quotidien (ml)',
      start: 'Commencer',
      motivational: 'Chaque goutte compte! Hydratons-nous',
      myHydration: 'Mon Hydratation',
      todayIntake: 'Consommation d\'aujourd\'hui',
      addWater: '+ 250ml',
      viewHistory: 'Voir l\'historique',
      settings: 'Paramètres',
      language: 'Langue',
      theme: 'Thème',
      appInfo: 'Information',
      privacy: 'Politique de Confidentialité',
      logout: 'Déconnexion',
      aboutText: 'GotaApp vous aide à maintenir une hydratation adéquate en enregistrant votre consommation d\'eau quotidienne.',
      privacyText: 'Vos données sont privées et sécurisées. GotaApp ne partage pas d\'informations avec des tiers.',
      history: 'Historique',
      noData: 'Aucun enregistrement',
      spanish: 'Español',
      english: 'English',
      portuguese: 'Português',
      french: 'Français',
      light: 'Clair',
      dark: 'Sombre',
      confirm: 'Êtes-vous sûr de vouloir vous déconnecter?',
      cancel: 'Annuler',
      ml: 'ml',
      phrases: [
        '💧 L\'hydratation c\'est la santé!',
        '💧 Buvez de l\'eau, vivez mieux',
        '💧 Chaque gorgée compte',
        '💧 Votre corps vous remerciera',
        '💧 Vous allez bien! Continuez à vous hydrater',
        '💧 L\'eau c\'est la vie, n\'oubliez pas de boire!',
        '💧 N\'oubliez pas: Boire de l\'eau c\'est important!',
        '💧 Vous êtes au rythme! Maintenez l\'hydratation'
      ]
    }
  };

  const t = translations[language as keyof typeof translations];
  const isDark = theme === 'dark';

  // SCREEN: BIENVENIDA
  if (currentScreen === 'welcome' && !user) {
    return (
      <div className={`min-h-screen ${isDark ? 'bg-gray-900 text-white' : 'bg-gradient-to-b from-blue-50 to-cyan-50 text-gray-900'} flex items-center justify-center p-4`}>
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <Droplet className="w-20 h-20 mx-auto mb-4 text-cyan-500" fill="currentColor" />
            <h1 className="text-3xl font-bold mb-2">{t.welcome}</h1>
            <p className="text-lg italic text-cyan-600 dark:text-cyan-400 mb-6">"{t.motivational}"</p>
          </div>

          <form onSubmit={(e) => {
            e.preventDefault();
            const formData = new FormData(e.currentTarget);
            const userData = {
              name: formData.get('name'),
              weight: parseFloat(formData.get('weight') as string),
              height: parseFloat(formData.get('height') as string),
              dailyGoal: parseFloat(formData.get('dailyGoal') as string),
            };
            setUser(userData);
            localStorage.setItem('userData', JSON.stringify(userData));
            setCurrentScreen('home');
          }} className={`space-y-4 ${isDark ? 'bg-gray-800' : 'bg-white'} p-6 rounded-lg shadow-lg`}>
            <input type="text" name="name" placeholder={t.name} required className={`w-full px-4 py-2 border rounded-lg ${isDark ? 'bg-gray-700 border-gray-600 text-white' : 'border-gray-300'}`} />
            <input type="number" name="weight" placeholder={t.weight} step="0.1" required className={`w-full px-4 py-2 border rounded-lg ${isDark ? 'bg-gray-700 border-gray-600 text-white' : 'border-gray-300'}`} />
            <input type="number" name="height" placeholder={t.height} required className={`w-full px-4 py-2 border rounded-lg ${isDark ? 'bg-gray-700 border-gray-600 text-white' : 'border-gray-300'}`} />
            <input type="number" name="dailyGoal" placeholder={t.dailyGoal} defaultValue="2000" required className={`w-full px-4 py-2 border rounded-lg ${isDark ? 'bg-gray-700 border-gray-600 text-white' : 'border-gray-300'}`} />
            <button type="submit" className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-bold py-3 rounded-lg transition-all">
              {t.start}
            </button>
          </form>
        </div>
      </div>
    );
  }

  // SCREEN: HOME
  if (currentScreen === 'home' && user) {
    const progress = Math.min((todayWater / user.dailyGoal) * 100, 100);

    return (
      <div className={`min-h-screen ${isDark ? 'bg-gray-900 text-white' : 'bg-gradient-to-b from-blue-50 to-cyan-50'}`}>
        {/* Header */}
        <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} shadow p-4 flex justify-between items-center sticky top-0`}>
          <div>
            <p className="text-sm opacity-75">{t.hello} 👋</p>
            <h1 className="text-2xl font-bold">{user.name}</h1>
          </div>
          <button onClick={() => setCurrentScreen('settings')} className={`p-3 rounded-full ${isDark ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'} transition-colors`}>
            <Settings className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="max-w-md mx-auto p-4 space-y-6">
          {/* Motivational Phrase */}
          <div className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-lg p-6 text-center shadow-lg">
            <p className="text-lg font-semibold">{t.phrases[motivationIndex]}</p>
          </div>

          {/* Hydration Card */}
          <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-lg p-6 shadow-lg text-center`}>
            <Droplet className="w-16 h-16 mx-auto mb-4 text-cyan-500" fill="currentColor" />
            <h2 className="text-xl font-bold mb-4">{t.myHydration}</h2>

            {/* Circular Progress */}
            <div className="flex justify-center mb-4">
              <div className="relative w-40 h-40">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="45" stroke={isDark ? '#374151' : '#e5e7eb'} strokeWidth="8" fill="none" />
                  <circle
                    cx="50"
                    cy="50"
                    r="45"
                    stroke="#06b6d4"
                    strokeWidth="8"
                    fill="none"
                    strokeDasharray="282.7"
                    strokeDashoffset={282.7 * (1 - progress / 100)}
                    className="transition-all duration-500"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <p className="text-3xl font-bold text-cyan-600 dark:text-cyan-400">{todayWater}</p>
                  <p className="text-xs opacity-75">/ {user.dailyGoal} {t.ml}</p>
                </div>
              </div>
            </div>

            {/* Status */}
            {progress >= 100 ? (
              <div className="bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 rounded-lg p-3 mb-4 font-semibold">
                ✅ ¡Meta alcanzada!
              </div>
            ) : (
              <div className="bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded-lg p-3 mb-4 font-semibold">
                📊 {Math.round(progress)}% de tu meta
              </div>
            )}

            {/* Add Water Button */}
            <button
              onClick={() => {
                const newWater = todayWater + 250;
                setTodayWater(newWater);
                localStorage.setItem('todayWater', newWater.toString());
              }}
              className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-bold py-3 rounded-lg transition-all"
            >
              {t.addWater}
            </button>
          </div>

          {/* History Button */}
          <button
            onClick={() => setCurrentScreen('calendar')}
            className={`w-full ${isDark ? 'bg-gray-800' : 'bg-white'} rounded-lg p-4 shadow-lg flex justify-between items-center hover:shadow-xl transition`}
          >
            <div className="flex items-center space-x-3">
              <Clock className="w-6 h-6 text-purple-500" />
              <span className="font-semibold">{t.viewHistory}</span>
            </div>
            <span>→</span>
          </button>
        </div>
      </div>
    );
  }

  // SCREEN: AJUSTES
  if (currentScreen === 'settings' && user) {
    const [showLogout, setShowLogout] = useState(false);

    return (
      <div className={`min-h-screen ${isDark ? 'bg-gray-900 text-white' : 'bg-gray-50'}`}>
        {/* Header */}
        <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} shadow p-4 flex items-center sticky top-0`}>
          <button
            onClick={() => setCurrentScreen('home')}
            className={`mr-4 p-2 rounded-lg ${isDark ? 'hover:bg-gray-700' : 'hover:bg-gray-100'} transition-colors`}
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <h1 className="text-2xl font-bold">{t.settings}</h1>
        </div>

        {/* Content */}
        <div className="max-w-md mx-auto p-4 space-y-4">
          {/* Language */}
          <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-lg p-4 shadow`}>
            <div className="flex items-center space-x-3 mb-3">
              <Globe className="w-6 h-6 text-blue-500" />
              <span className="font-semibold">{t.language}</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {['es', 'en', 'pt', 'fr'].map((lang) => (
                <button
                  key={lang}
                  onClick={() => {
                    setLanguage(lang);
                    localStorage.setItem('language', lang);
                    setMotivationIndex(0);
                  }}
                  className={`py-2 rounded-lg font-semibold transition ${
                    language === lang
                      ? 'bg-cyan-500 text-white'
                      : isDark
                      ? 'bg-gray-700 hover:bg-gray-600'
                      : 'bg-gray-100 hover:bg-gray-200'
                  }`}
                >
                  {lang === 'es' ? 'ES' : lang === 'en' ? 'EN' : lang === 'pt' ? 'PT' : 'FR'}
                </button>
              ))}
            </div>
          </div>

          {/* Theme */}
          <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-lg p-4 shadow flex justify-between items-center`}>
            <div className="flex items-center space-x-3">
              {isDark ? (
                <Moon className="w-6 h-6 text-indigo-500" />
              ) : (
                <Sun className="w-6 h-6 text-yellow-500" />
              )}
              <span className="font-semibold">{t.theme}</span>
            </div>
            <button
              onClick={() => {
                const newTheme = theme === 'dark' ? 'light' : 'dark';
                setTheme(newTheme);
                localStorage.setItem('theme', newTheme);
                if (newTheme === 'dark') {
                  document.documentElement.classList.add('dark');
                } else {
                  document.documentElement.classList.remove('dark');
                }
              }}
              className={`px-4 py-2 rounded-lg transition ${
                isDark ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'
              }`}
            >
              {isDark ? '☀️' : '🌙'}
            </button>
          </div>

          {/* App Info */}
          <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-lg p-4 shadow`}>
            <div className="flex items-center space-x-3 mb-2">
              <Info className="w-6 h-6 text-green-500" />
              <span className="font-semibold">{t.appInfo}</span>
            </div>
            <p className="text-sm opacity-75 mt-2">{t.aboutText}</p>
            <p className="text-xs opacity-50 mt-2">GotaApp v1.0.0</p>
          </div>

          {/* Privacy */}
          <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-lg p-4 shadow`}>
            <div className="flex items-center space-x-3 mb-2">
              <Shield className="w-6 h-6 text-purple-500" />
              <span className="font-semibold">{t.privacy}</span>
            </div>
            <p className="text-sm opacity-75 mt-2">{t.privacyText}</p>
          </div>

          {/* Logout */}
          <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-lg p-4 shadow`}>
            {!showLogout ? (
              <button
                onClick={() => setShowLogout(true)}
                className="w-full flex items-center justify-center space-x-3 px-4 py-3 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-lg hover:opacity-80 transition"
              >
                <LogOut className="w-6 h-6" />
                <span className="font-semibold">{t.logout}</span>
              </button>
            ) : (
              <div className="space-y-3">
                <p className="font-semibold text-center">{t.confirm}</p>
                <div className="flex space-x-2">
                  <button
                    onClick={() => setShowLogout(false)}
                    className={`flex-1 px-4 py-2 rounded-lg transition ${
                      isDark
                        ? 'bg-gray-700 hover:bg-gray-600'
                        : 'bg-gray-200 hover:bg-gray-300'
                    }`}
                  >
                    {t.cancel}
                  </button>
                  <button
                    onClick={() => {
                      setUser(null);
                      localStorage.clear();
                      setCurrentScreen('welcome');
                      setTodayWater(0);
                    }}
                    className="flex-1 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition"
                  >
                    {t.logout}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // SCREEN: CALENDARIO
  if (currentScreen === 'calendar' && user) {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const days = [];
    for (let i = 0; i < firstDay; i++) days.push(null);
    for (let i = 1; i <= daysInMonth; i++) days.push(i);

    const monthNames = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];

    return (
      <div className={`min-h-screen ${isDark ? 'bg-gray-900 text-white' : 'bg-gray-50'}`}>
        {/* Header */}
        <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} shadow p-4 flex items-center sticky top-0`}>
          <button
            onClick={() => setCurrentScreen('home')}
            className={`mr-4 p-2 rounded-lg ${isDark ? 'hover:bg-gray-700' : 'hover:bg-gray-100'} transition-colors`}
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <h1 className="text-2xl font-bold">{t.history}</h1>
        </div>

        {/* Content */}
        <div className="max-w-md mx-auto p-4">
          <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-lg p-4 shadow-lg`}>
            {/* Month Navigation */}
            <div className="flex justify-between items-center mb-6">
              <button
                onClick={() => setCurrentMonth(new Date(year, month - 1))}
                className={`p-2 rounded-lg ${isDark ? 'hover:bg-gray-700' : 'hover:bg-gray-100'} transition-colors`}
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <h2 className="font-bold text-lg">
                {monthNames[month]} {year}
              </h2>
              <button
                onClick={() => setCurrentMonth(new Date(year, month + 1))}
                className={`p-2 rounded-lg ${isDark ? 'hover:bg-gray-700' : 'hover:bg-gray-100'} transition-colors`}
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Calendar Grid */}
            <div className="grid grid-cols-7 gap-1">
              {['D', 'L', 'M', 'X', 'J', 'V', 'S'].map((d) => (
                <div
                  key={d}
                  className="text-center text-xs font-semibold opacity-60 py-2"
                >
                  {d}
                </div>
              ))}
              {days.map((day, i) => (
                <div
                  key={i}
                  className={`aspect-square rounded-lg flex items-center justify-center text-sm font-semibold transition ${
                    day
                      ? isDark
                        ? 'bg-gray-700 hover:bg-gray-600'
                        : 'bg-gray-100 hover:bg-gray-200'
                      : 'opacity-20'
                  }`}
                >
                  {day}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
}