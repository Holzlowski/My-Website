import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';
import legalData, { getMail } from './legalData';
import './LegalPage.css';

function Impressum() {
  const d = legalData;
  return (
    <>
      <h1>Impressum</h1>
      <h2>Angaben gemäß § 5 DDG</h2>
      <p>{d.name}<br />{d.street}<br />{d.city}</p>
      <h2>Kontakt</h2>
      <p>
        E-Mail: <a href={`mailto:${getMail()}`}>{getMail()}</a>
        {d.phone && <><br />Telefon: {d.phone}</>}
      </p>
      {d.vatId && (
        <>
          <h2>Umsatzsteuer-ID</h2>
          <p>Umsatzsteuer-Identifikationsnummer gemäß § 27 a UStG: {d.vatId}</p>
        </>
      )}
      <h2>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
      <p>{d.name}, Anschrift wie oben</p>
      <h2>Haftung für Links</h2>
      <p>
        Diese Seite enthält Links zu externen Webseiten, auf deren Inhalte ich keinen Einfluss habe.
        Für diese Inhalte ist der jeweilige Anbieter verantwortlich. Werden mir Rechtsverletzungen bekannt,
        entferne ich solche Links umgehend.
      </p>
    </>
  );
}

function Datenschutz() {
  const d = legalData;
  return (
    <>
      <h1>Datenschutzerklärung</h1>
      <h2>Verantwortlicher</h2>
      <p>{d.name}, {d.street}, {d.city}<br />E-Mail: <a href={`mailto:${getMail()}`}>{getMail()}</a></p>

      <h2>Hosting über GitHub Pages</h2>
      <p>
        Diese Webseite wird bei GitHub Pages gehostet (GitHub Inc., 88 Colin P. Kelly Jr. St., San Francisco, CA 94107, USA).
        Beim Aufruf verarbeitet GitHub technisch notwendige Daten wie IP-Adresse, Datum und Uhrzeit, die aufgerufene Seite
        und Browserinformationen, um die Seite auszuliefern und vor Angriffen zu schützen. Rechtsgrundlage ist mein
        berechtigtes Interesse an einem sicheren und stabilen Betrieb (Art. 6 Abs. 1 lit. f DSGVO). Dabei können Daten in die
        USA übertragen werden; GitHub ist unter dem EU-US Data Privacy Framework zertifiziert. Mehr dazu in der{' '}
        <a href="https://docs.github.com/de/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noopener noreferrer">Datenschutzerklärung von GitHub</a>.
      </p>

      <h2>Keine Cookies, kein Tracking</h2>
      <p>
        Ich setze keine Cookies, keine Analyse-Tools und keine Werbe-Tracker ein. Gespeichert wird nur deine gewählte
        Sprache (Deutsch oder Englisch) im lokalen Speicher deines Browsers. Diese Angabe verlässt dein Gerät nicht und
        kannst du jederzeit über die Browsereinstellungen löschen.
      </p>

      <h2>Kontakt per E-Mail</h2>
      <p>
        Wenn du mir schreibst, verarbeite ich deine Nachricht und deine Kontaktdaten, um deine Anfrage zu beantworten
        (Art. 6 Abs. 1 lit. b bzw. f DSGVO). Die Daten lösche ich, sobald sie dafür nicht mehr nötig sind und keine
        Aufbewahrungspflichten bestehen.
      </p>

      <h2>YouTube-Videos</h2>
      <p>
        Auf einigen Projektseiten sind Videos von YouTube (Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland)
        im erweiterten Datenschutzmodus eingebunden. Eine Verbindung zu YouTube entsteht erst, wenn du ein Video in der
        Galerie öffnest. Dabei erhält YouTube unter anderem deine IP-Adresse. Details findest du in der{' '}
        <a href="https://policies.google.com/privacy?hl=de" target="_blank" rel="noopener noreferrer">Datenschutzerklärung von Google</a>.
      </p>

      <h2>Externe Links</h2>
      <p>
        Links zu LinkedIn, YouTube, GitHub oder Figma führen auf fremde Seiten. Erst wenn du sie anklickst, gelten dort
        die Datenschutzbestimmungen des jeweiligen Anbieters.
      </p>

      <h2>Deine Rechte</h2>
      <p>
        Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und
        Widerspruch (Art. 15 bis 21 DSGVO). Schreib mir dafür einfach eine E-Mail. Außerdem kannst du dich bei einer
        Datenschutz-Aufsichtsbehörde beschweren, zum Beispiel beim Landesbeauftragten für den Datenschutz Sachsen-Anhalt.
      </p>
      <p className="legal-date">Stand: Dezember 2026</p>
    </>
  );
}

export default function LegalPage({ type }) {
  return (
    <div className="legal">
      <header className="legal-head">
        <Link to="/" className="legal-logo">David Holz<span>.</span></Link>
        <Link to="/" className="legal-back">← Zur Startseite</Link>
      </header>
      <main className="legal-body" lang="de">
        {type === 'impressum' ? <Impressum /> : <Datenschutz />}
      </main>
    </div>
  );
}

LegalPage.propTypes = { type: PropTypes.oneOf(['impressum', 'datenschutz']).isRequired };
