// Angaben für Impressum und Datenschutz.
// Solange ein Pflichtfeld leer ist, blendet die Seite die Links aus,
// damit nie ein halbes Impressum online steht.
const legalData = {
  name: 'David Holz',
  street: '',
  city: '', // z. B. "39576 Stendal"
  phone: '', // optional
  vatId: '', // USt-IdNr., falls vorhanden
};

// E-Mail in Teilen, damit einfache Spam-Crawler sie nicht im HTML finden
export const MAIL_PARTS = ['holzlowski', 'gmail.com'];
export const getMail = () => MAIL_PARTS.join('@');

export const legalComplete = Boolean(legalData.name && legalData.street && legalData.city);

export default legalData;
