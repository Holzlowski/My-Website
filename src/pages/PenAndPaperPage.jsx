import { useTranslation } from 'react-i18next';
import PortfolioPage from './PortfolioPage';
import CrewPosters from '../components/CrewPosters/CrewPosters';
import opBanner from '../assets/images/penAndPaper/op-banner.jpg';
import './PenAndPaperPage.css';

// Pen-&-Paper-Seite: Steckbrief-Wand als Einstieg, darunter die Leseseiten und Geschichten
export default function PenAndPaperPage() {
  const { i18n } = useTranslation();
  const en = i18n.language?.startsWith('en');
  return (
    <>
      <section className="pnp-wall" style={{ backgroundImage: `url(${opBanner})` }}>
        <div className="pnp-wall-inner">
          <p className="pnp-wall-kicker">{en ? 'Nerd corner · from the reader page of a One Piece campaign' : 'Nerdecke · aus der Leseseite einer One-Piece-Kampagne'}</p>
          <CrewPosters replayLabel={en ? 'Slap them up again' : 'Nochmal anschlagen'} />
        </div>
      </section>
      <PortfolioPage category="penAndPaperProjects" translationKey="pnp" />
    </>
  );
}
