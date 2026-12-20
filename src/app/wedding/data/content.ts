import { WdIconName } from '../ui';

/**
 * Everything a guest reads that is likely to change lives here, so edits need no template work.
 * Items marked PLACEHOLDER were placeholders in the design too: replace them with the real ones.
 */
export const WEDDING = {
  couple: { a: 'Réka', b: 'Martin' },
  /** Local date of the wedding (Europe/Budapest). */
  date: { year: 2027, month: 5, day: 15 },
  dateLabel: '2027. május 15. szombat',
  dateShort: '2027. 05. 15.',
  photoAlt: 'Réka és Martin a tengerparton, naplementében',
  greeting: 'Kedves családunk és barátaink, szeretettel meghívunk az esküvőnkre',
  venue: {
    name: 'Öbölház',
    address: 'Budapest, Kopaszi-gát 2, 1117',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=%C3%96b%C3%B6lh%C3%A1z+Kopaszi-g%C3%A1t+2+Budapest',
  },
  /** Calendar entry for the "Naptárba" button, in UTC (Budapest is UTC+2 in May): 16:00–02:00 local. */
  calendar: { start: '20270515T140000Z', end: '20270516T000000Z', title: 'Réka és Martin esküvője' },
  envelope: {
    eyebrow: 'Meghívó',
    open: 'Meghívó megnyitása',
  },
  intro: {
    badge: 'A nagy nap',
    title: 'Egy hosszú, aranyló este',
    text: 'Szeretnénk, ha velünk ünnepelnél. Érkezz kicsit korábban, és hozz magaddal valami meleget az estére.',
  },
  // PLACEHOLDER times, as in the design
  schedule: [
    { icon: 'wine', time: '16:00', title: 'Vendégvárás' },
    { icon: 'heart', time: '17:00', title: 'Szertartás', highlight: true },
    { icon: 'camera', time: '18:00', title: 'Fotózás' },
    { icon: 'utensils', time: '19:00', title: 'Vacsora' },
    { icon: 'music', time: '21:00', title: 'Nyitótánc' },
    { icon: 'cake', time: '22:00', title: 'Torta' },
    { icon: 'sparkles', time: '22:00–02:00', title: 'Buli / tánc' },
  ] as { icon: WdIconName; time: string; title: string; highlight?: boolean }[],
  stay: {
    badge: 'Messzebbről érkezel?',
    title: 'Szállás',
    text: 'Ha nem szeretnél az éjszakában hazaindulni, ezt a szállodát ajánljuk a helyszín közelében.',
    // Details as published by the hotel and the press; check them before sharing the page.
    hotel: {
      name: 'Radisson Hotel Budapest BudaPart',
      address: '1117 Budapest, Dombóvári út 25A',
      text: 'A BudaPart negyedben, a Kopaszi-gát szomszédságában.',
      url: 'https://www.radissonhotels.com/hu-hu/szallodak/radisson-budapest-budapart',
      routeUrl:
        'https://www.google.com/maps/dir/?api=1&travelmode=walking&origin=Radisson+Hotel+Budapest+BudaPart&destination=%C3%96b%C3%B6lh%C3%A1z+Kopaszi-g%C3%A1t+2+Budapest',
    },
    note: 'Érdemes időben foglalni.',
  },
  faq: {
    badge: 'Jó tudni',
    title: 'Gyakori kérdések',
    items: [
      { q: 'Parkolás', a: 'Ingyenes parkolásra lesz lehetőség a Kopaszi-gáton, a helyszínhez közel.' },
      { q: 'Kültér/beltér', a: 'A szertartás kültéren lesz megtartva, az este további része pedig beltéren.' },
      { q: 'Dress code: Smart casual', a: 'Olyan ruhában gyere, amiben elegáns vagy a fotókon, de még simán lenyomsz egy vacsorát és pár kört a táncparketten.' },
      { q: 'Kisgyermekkel érkezel', a: 'A helyszínen igyekszünk kialakítani egy nyugodtabb, elvonulásra alkalmas helyiséget, ha szükség lenne rá.' },
      { q: 'Ajándék', a: 'Aki nászunkra szép ajándékot adna, a reánk szánt összeget tegye borítékba: a legtöbbet ezzel segít nekünk, támogatva induló közös életünk.' },
      { q: 'Buli vége', a: 'Szeretnénk veletek hajnalig táncolni, de hajnali 2 órakor a zenekar elköszön, és a helyszín is bezárja kapuit, hogy mindenki kipihenhesse az estét.' },
      // `link` follows the answer text and is followed by a full stop.
      { q: 'Szállás', a: 'A helyszínen nincs szálláslehetőség, alternatíva a ', link: { text: 'szállás fülön', path: '/wedding/szallas' } },
    ] as { q: string; a: string; link?: { text: string; path: string } }[],
  },
  rsvp: {
    badge: 'Válaszolj április 15-ig', // PLACEHOLDER reply-by date
    title: 'Velünk tartasz?',
    guests: ['Egyedül', 'Kísérővel'],
    diets: ['Vegetáriánus', 'Vegán', 'Gluténmentes', 'Diófélére allergiás', 'Laktózmentes', 'Egyéb'],
    // Wording of the data notice is yours to adjust.
    privacy: 'A megadott adatokat csak az esküvő szervezéséhez használjuk, és utána töröljük.',
    thanksTitle: 'Találkozunk!',
    thanksText: 'A válaszod megérkezett. A részleteket hamarosan elküldjük e-mailben.',
    sorryTitle: 'Köszönjük, hogy jelezted!',
    sorryText: 'Hiányozni fogsz. Gondolunk rád a nagy napon.',
  },
};
