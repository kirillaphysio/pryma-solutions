# Réka és Martin – esküvői oldal a pryma-solutions.hu `/wedding` útvonalán

Angular 22, standalone komponensek, signalok, SCSS. A Wedding Design System alapján készült. Külön betöltődő
útvonal: a cégoldal többi oldalát nem érinti.

```
src/app/wedding/
  wedding.routes.ts        útvonalak: /wedding, /wedding/szallas, /wedding/visszajelzes
  wedding.config.ts        a visszajelzések címe (Google Apps Script)
  wedding-shell.*          saját fejléc, a design system stílusai (.wd-root alatt)
  data/content.ts          MINDEN szöveg, időpont, kérdés – ezt szerkeszd
  pages/details|stay|rsvp  az oldalak
  ui/                      a design system komponensei Angularban (gomb, kártya, mezők, …)
  styles/_design-system.scss  tokenek + alapstílusok (a tokens.json-ból és bundle.css-ből)
scripts/wedding-rsvp/Code.gs  a Google Sheetbe író kis szkript
```

## 1. Bekötés

- Útvonal: `src/app/app.routes.ts`, a `SiteShell`-en kívül (mint a `/demo/*` oldalak), így a cég fejléce,
  lábléce és süti-sávja nem jelenik meg rajta.
- Betűk: `@fontsource/*` csomagok, helyben kiszolgálva.
- A visszajelzések címét a `wedding.config.ts` `factory` sorába kell beírni.
  Amíg üres: `ng serve` alatt a válasz csak a konzolra kerül, éles buildben a küldés hibát jelez.
- A `/wedding` `noindex`, és szándékosan nincs benne a sitemapben (`scripts/sitemap.mjs`).

## 2. Visszajelzések Google Sheetbe

1. Hozz létre egy új Google Sheetet (pl. „Esküvő – visszajelzések”).
2. Bővítmények → Apps Script. Töröld a mintakódot, és másold be az `scripts/wedding-rsvp/Code.gs` tartalmát. Mentés.
3. Telepítés → Új telepítés → típus: **Webalkalmazás**.
   Végrehajtás mint: **Én**. Hozzáférés: **Bárki**. Telepítés, majd engedélyezd a hozzáférést.
4. Másold ki a webalkalmazás URL-jét (`…/exec`), és tedd be a `wedding.config.ts`-be.
5. Próbáld ki az oldalon: a „Visszajelzések” lapon megjelenik egy sor időponttal, névvel,
   részvétellel, vendégekkel, ételérzékenységgel és üzenettel.

Ha később módosítod a szkriptet: Telepítés → Telepítések kezelése → szerkesztés → Új verzió (az URL marad).

Védelem: rejtett „csapda” mező a botok ellen, hosszkorlát, és a szkript nem engedi, hogy egy beküldött
szöveg képletként fusson a táblázatban. Az ételérzékenység egészségügyi adat: csak a szervezéshez
használjátok, és az esküvő után töröljétek a táblázatot (az űrlap alatti szöveg ezt ígéri).

## 3. Tartalom

Minden szöveg a `data/content.ts`-ben van. A tervben is helykitöltő volt, ezért cseréld le:
- a menetrend időpontjait,
- a válaszadási határidőt („Válaszolj április 15-ig”),
- az adatkezelési mondatot az űrlap alatt, ha másként fogalmaznátok.

## 4. Amit tud

- Boríték: a `/wedding` nyitóoldalon fehér háttéren lezárt boríték fogad. A pecsétre kattintva kinyílik, a pecsét
  a helyére úszik mint lenyugvó nap, majd „lemegy a nap” a háttérben (`envelope/`). Munkamenetenként egyszer
  jelenik meg (új lapon újra látható), az aloldalakra mutató linkeknél nem.

- Részletek: visszaszámlálás (budapesti idő szerint), menetrend, térképlink, „Naptárba” gomb (`public/wedding/eskuvo.ics`; dátum- vagy helyszínváltozásnál ezt is át kell írni, az időpontok UTC-ben vannak).
- Szállás: egy ajánlott hotel a helyszín közelében (adatai: `data/content.ts`, `stay`).
- Gyakori kérdések a menetrend és a helyszín után (szövegek: `data/content.ts`, `faq`).
- Visszajelzés: kötelező név ellenőrzéssel; „Sajnos nem tudok jönni” esetén a vendég- és ételkérdések eltűnnek.
- Mobilon is végigpróbálva (390 px), billentyűzettel is kezelhető, a Google-keresőből kizárva (`noindex`).
- SSR-biztos: böngészőfüggő kód (localStorage, letöltés) csak a böngészőben fut.
- Minden stílus a `.wd-root` alatt van: a cégoldal globális stílusai (gombok, címsorok, linkek, mezők) nem
  hatnak az esküvői oldalra, és fordítva. Ezt egy szándékosan „ellenséges” globális stíluslappal teszteltem.

A szövegek csak magyarul vannak, `i18n` jelölés nélkül; ha az oldalt több nyelvre buildelitek, ezek magyarul maradnak.

## Licencek

- Ikonok: Lucide (ISC), a használt alakzatok bemásolva a `ui/icons.ts`-be.
- Betűk: DM Sans, Instrument Serif, Pinyon Script (SIL Open Font License).
