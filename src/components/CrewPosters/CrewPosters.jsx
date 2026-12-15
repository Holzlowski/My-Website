import { useEffect, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import rocco from '../../assets/images/penAndPaper/op-rocco.jpg';
import pino from '../../assets/images/penAndPaper/op-pino.jpg';
import darius from '../../assets/images/penAndPaper/op-darius.jpg';
import './CrewPosters.css';

// Steckbriefe aus der One-Piece-Leseseite: klatschen beim Reinscrollen an die Wand.
const CREW = [
  { name: 'Rocco Fanfara', alias: 'Fanfare', bounty: '5.000.000', img: rocco },
  { name: 'Hinoki Pino', alias: 'Der Specht', bounty: '2.000.010', img: pino },
  { name: 'Darius Crane', alias: '', bounty: '7.000.000', img: darius },
];

export default function CrewPosters({ replayLabel = 'Nochmal anschlagen', compact = false }) {
  const ref = useRef(null);
  const [state, setState] = useState('wartet');
  const [run, setRun] = useState(0);

  useEffect(() => {
    const el = ref.current;
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!el || !('IntersectionObserver' in window) || reduced) {
      setState('');
      return undefined;
    }
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      io.disconnect();
      setState('klatsch');
    }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const replay = () => {
    setRun((r) => r + 1);
    setState('klatsch');
  };

  return (
    <div className={`crewwall ${compact ? 'compact' : ''}`}>
      <div ref={ref} key={run} className={`crew ${state}`}>
        {CREW.map((c, i) => (
          <div key={c.name} className="steckbrief" style={{ '--i': i, '--r': i % 2 ? 1 : -1 }}>
            <div className="wanted">
              <span className="nagel" />
              <div className="w">WANTED</div>
              <div className="foto"><img src={c.img} alt={c.name} loading="lazy" /></div>
              <div className="doa">DEAD OR ALIVE</div>
              <div className="nm">{c.name}</div>
              <div className="bei">{c.alias ? `„${c.alias}“` : ' '}</div>
              <div className="bounty"><span className="berry">B</span>{c.bounty}<span className="dash">–</span></div>
              <div className="fuss"><span>Vier Meere</span><span className="marine">MARINE</span></div>
            </div>
          </div>
        ))}
      </div>
      <button type="button" className="crew-replay" onClick={replay}>↻ {replayLabel}</button>
    </div>
  );
}

CrewPosters.propTypes = {
  replayLabel: PropTypes.string,
  compact: PropTypes.bool,
};
