import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Outlet, useLocation } from 'react-router-dom';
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
import './App.css';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname]);

  return null;
}

// Rahmen der persönlichen Variante: Navigation, Social-Leiste, Unterseiten
function PersonalLayout() {
  return (
    <>
      <NavigationBar className="fixed-navbar" />
      <SocialSidebar />
      <Outlet />
      <div className="mobile-footer">
        <SocialSidebar />
      </div>
    </>
  );
}

function App() {
  return (
    <Router basename="/My-Website">
      <ScrollToTop />
      <Routes>
        {/* Professionelle Variante */}
        <Route path="/" element={<ProHome />} />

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
