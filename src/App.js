import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Outlet, Link, useLocation } from 'react-router-dom';
import {
  NavigationBar,
  SocialSidebar,
  HeroSection,
  ContentSection,
  BackgroundImage
} from './components';
import WestriaPage from './pages/Westria/WestriaPage';
import PortfolioPage from './pages/PortfolioPage';
import ProHome from './pro/ProHome';
import PenAndPaperPage from './pages/PenAndPaperPage';
import LegalPage from './legal/LegalPage';
import { legalComplete } from './legal/legalData';
import { useTranslation } from 'react-i18next';
import './App.css';

const PAGE_TITLES = {
  de: {
    '/': 'David Holz – Freiberuflicher Entwickler für Web, Prototypen & Games',
    '/persoenlich': 'David Holz – Persönliche Seite',
    '/programming': 'Programmierung – David Holz',
    '/game-development': 'Game Development – David Holz',
    '/digitalart': 'Digital Art – David Holz',
    '/3d-design': '3D Design – David Holz',
    '/pen-and-paper': 'Nerdecke – David Holz',
    '/westria': 'Westria – David Holz',
    '/impressum': 'Impressum – David Holz',
    '/datenschutz': 'Datenschutz – David Holz',
  },
  en: {
    '/': 'David Holz – Freelance developer for web, prototypes & games',
    '/persoenlich': 'David Holz – Personal site',
    '/programming': 'Programming – David Holz',
    '/game-development': 'Game development – David Holz',
    '/digitalart': 'Digital art – David Holz',
    '/3d-design': '3D design – David Holz',
    '/pen-and-paper': 'Nerd corner – David Holz',
    '/westria': 'Westria – David Holz',
  },
};

// Scrollt nach oben und setzt Seitentitel und Sprache passend zur Route
function RouteMeta() {
  const { pathname } = useLocation();
  const { i18n } = useTranslation();
  const lang = i18n.language?.startsWith('en') ? 'en' : 'de';

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname]);

  useEffect(() => {
    const key = pathname.toLowerCase().replace(/\/$/, '') || '/';
    document.title = PAGE_TITLES[lang][key] || PAGE_TITLES.de[key] || PAGE_TITLES.de['/'];
    document.documentElement.lang = lang;
  }, [pathname, lang]);

  return null;
}

// Rahmen der persönlichen Variante: Navigation, Social-Leiste, Unterseiten
function PersonalLayout() {
  return (
    <>
      <NavigationBar className="fixed-navbar" />
      <SocialSidebar />
      <Outlet />
      {legalComplete && (
        <footer className="personal-legal">
          <Link to="/impressum">Impressum</Link>
          <Link to="/datenschutz">Datenschutz</Link>
        </footer>
      )}
      <div className="mobile-footer">
        <SocialSidebar />
      </div>
    </>
  );
}

function App() {
  return (
    <Router basename={process.env.PUBLIC_URL || "/"}>
      <RouteMeta />
      <Routes>
        {/* Professionelle Variante */}
        <Route path="/" element={<ProHome />} />
        {legalComplete && <Route path="/impressum" element={<LegalPage type="impressum" />} />}
        {legalComplete && <Route path="/datenschutz" element={<LegalPage type="datenschutz" />} />}

        {/* Persönliche Variante */}
        <Route element={<PersonalLayout />}>
          <Route path="/persoenlich" element={
            <>
              <BackgroundImage />
              <HeroSection />
              <ContentSection />
            </>
          } />
          <Route path="/Programming" element={
            <PortfolioPage category="programmingProjects" translationKey="programming" />
          } />
          <Route path="/Game-Development" element={
            <PortfolioPage category="gameDevelopmentProjects" translationKey="gamedev" />
          } />
          <Route path="/DigitalArt" element={
            <PortfolioPage category="designProjects" translationKey="digitalart" />
          } />
          <Route path="/3D-Design" element={
            <PortfolioPage category="threeDProjects" translationKey="3d" />
          } />
          <Route path="/Pen-and-Paper" element={<PenAndPaperPage />} />
          <Route path="/westria" element={<WestriaPage />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
