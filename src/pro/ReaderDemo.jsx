import { useState } from 'react';

// Nachgebaute, erfundene Vorschau einer Leseseite – enthält bewusst keine echten Kampagneninhalte.
export default function ReaderDemo({ demo }) {
  const [tab, setTab] = useState(0);
  const [read, setRead] = useState({});

  return (
    <div className="rd" aria-label="Beispiel einer Leseseite">
      <div className="rd-bar"><i /><i /><i /><span>lesebuch / {demo.title.toLowerCase().replace(/\s+/g, '-')}</span></div>
      <div className="rd-page">
        <div className="rd-head">
          <span className="rd-chapter">{demo.chapter}</span>
          <h3>{demo.title}</h3>
        </div>
        <div className="rd-tabs" role="tablist">
          {demo.tabs.map((t, i) => (
            <button key={t} role="tab" aria-selected={tab === i} className={tab === i ? 'on' : ''} onClick={() => setTab(i)}>{t}</button>
          ))}
        </div>

        {tab === 0 && (
          <>
            <ul className="rd-scenes">
              {demo.scenes.map((s, i) => {
                const unread = s.unread && !read[i];
                return (
                  <li key={s.t}>
                    <button onClick={() => setRead(r => ({ ...r, [i]: true }))} className={unread ? 'unread' : ''}>
                      <span className="rd-n">{i + 1}</span>{s.t}
                      {unread && <em>{demo.newLabel}</em>}
                    </button>
                  </li>
                );
              })}
            </ul>
            <p className="rd-excerpt">{demo.excerpt}</p>
          </>
        )}

        {tab === 1 && (
          <div className="rd-chars">
            {[['A', 72, 40], ['M', 48, 86], ['T', 90, 55]].map(([l, a, b]) => (
              <div key={l} className="rd-char">
                <span className="rd-avatar">{l}</span>
                <div><i style={{ width: `${a}%` }} /><i style={{ width: `${b}%` }} /></div>
              </div>
            ))}
          </div>
        )}

        {tab === 2 && (
          <div className="rd-index">
            {['A', 'B', 'G', 'N', 'T'].map(l => (
              <div key={l}><strong>{l}</strong><span /><span className="short" /></div>
            ))}
          </div>
        )}

        {tab === 3 && (
          <svg className="rd-net" viewBox="0 0 300 170" role="img" aria-label="Beziehungsnetz">
            {[[60, 50, 150, 90], [150, 90, 240, 45], [150, 90, 210, 140], [60, 50, 90, 135], [90, 135, 210, 140]].map(([a, b, c2, d], i) => (
              <line key={i} x1={a} y1={b} x2={c2} y2={d} />
            ))}
            {[[60, 50], [150, 90], [240, 45], [210, 140], [90, 135]].map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r={i === 1 ? 16 : 11} className={i === 1 ? 'hub' : ''} />
            ))}
          </svg>
        )}
      </div>
    </div>
  );
}
