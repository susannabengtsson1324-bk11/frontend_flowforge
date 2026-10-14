# FlowForge

> **Repo:** <!-- TODO: länk till GitHub-repot -->
> **Publicerad sida:** <!-- TODO: länk, om sidan är publicerad -->

<!--
LÄS DETTA FÖRST (ta bort rutan när README:n är klar)
- Rubrikerna "Om sidan" till "Bedömning av AI-innehåll" följer lärarens mall. Byt inte namn på dem.
- Allt som är markerat TODO ska du fylla i själv.
- Avsnitten som börjar med "Utkast" innehåller sådant jag kunnat läsa mig till i koden eller i vårt samtal. Kontrollera varje mening, skriv om med egna ord och ta bort det som inte stämmer med vad du faktiskt gjorde.
- Ta bort alla kommentarer och TODO-rader innan du lämnar in.
-->

## Om sidan

FlowForge är en dashboard för privatekonomi och finansiell analys. Besökaren kan prova hur ränta, tid och kassaflöden påverkar nuvärde, lån och sparande, och se resultatet direkt i tabeller och diagram. Sidan finns på svenska och engelska och är gjord för studenter och privatpersoner som vill förstå sin ekonomi utan att bygga egna kalkylblad.

<!-- TODO: läs igenom och ändra så att det är dina egna ord. Två–tre meningar räcker. -->

Inloggningen är en låtsasinloggning (mock) och all data stannar i webbläsaren. Det finns ingen backend.

## Skiss

**Skissfil:** <!-- TODO: lägg skissen i repot, till exempel docs/skiss.png, och länka här: ![Skiss av sidan](docs/skiss.png) -->

**Skiljer sig den färdiga sidan från skissen?** <!-- TODO: ja eller nej -->

| Del av sidan | I skissen | På den färdiga sidan | Varför ändrades det? |
| --- | --- | --- | --- |
| <!-- TODO t.ex. Sidomeny --> | | | |
| <!-- TODO t.ex. Flikarna --> | | | |
| <!-- TODO --> | | | |

## Funktionalitet

Vad kan besökaren göra, och vilken fil och vilka funktioner sköter det?

| Vad besökaren kan göra | Fil | Funktioner |
| --- | --- | --- |
| Logga in, registrera sig och återställa lösenord | `src/pages/login.jsx`, `register.jsx`, `forgot-password.jsx`, `reset-password.jsx`, `src/lib/auth-api.js` | `signIn`, `register`, `requestPasswordReset`, `resetPassword`, `checkNewPassword` |
| Förbli inloggad under fliken och skickas tillbaka dit man var | `src/lib/auth-session.js`, `src/lib/auth-return-to.js` | `readSignedIn`, `writeSignedIn`, `readUser`, `writeUser`, `safeReturnTo` |
| Välja språk och valuta efter plats (dialogruta vid varje inloggning) | `src/components/location-dialog.jsx`, `src/lib/geo-locale.js`, `src/lib/currency-formatter.js` | `handleConfirm`, `localeForCountry`, `countryFromCoords`, `makeCurrencyFormatter` |
| Byta språk mellan svenska och engelska | `src/app.jsx`, alla komponenter (varje har ett `TEXT`-objekt) | `setFormatLocale` i `src/lib/finance.js` |
| Ändra ränta, tid och diskontering för hela sidan | `src/components/parameter-console.jsx` | räntan går vidare till alla flikar |
| Lägga till, kopiera, ändra och ta bort kassaflöden | `src/app.jsx`, `src/components/cash-flow-timeline.jsx`, `spreadsheet-grid.jsx`, `cash-flow-schedule.jsx` | `handleAddCashflow`, `handleDuplicateCashflow`, `handleEditCashflow`, `handleSaveCashflow`, `handleDeleteCashflow`, `nextFreeYear` |
| Dra kassaflöden på tidslinjen och redigera dem | `src/components/cash-flow-timeline.jsx` | `onPointerDown`, `onPointerMove`, `onPointerUp`, `handleSave`, `handleDelete` |
| Se nuvärde (NPV), internränta (IRR) och effektiv ränta | `src/components/valuation-matrix.jsx`, `hero-header.jsx`, `src/lib/finance.js` | `calculateNpv`, `calculateIrr`, `effectiveAnnualRate`, `discountFactor` |
| Räkna på lån, betalning och skuldutveckling | `src/components/loan-workbench.jsx`, `loan-spotlight.jsx`, `loan-balance-tab.jsx`, `loan-amortization-chart.jsx`, `src/lib/finance.js` | `loanSchedule`, `loanPMT`, `outstandingBalance`, `continuousOutstandingBalance`, `comfortBands`, `riskIndex` |
| Räkna på sparande, uttag och fördelning | `src/components/capital-studio.jsx`, `savings-plan-card.jsx`, `withdrawal-cost-card.jsx`, `future-value-card.jsx`, `investment-allocation.jsx` | `futureValue`, `presentValue`, `sinkingFundPMT`, `withdrawalOpportunityCost` |
| Skriva anteckningar per scenario | `src/components/scenario-summary.jsx`, `src/lib/scenario-notes.js` | `readNotes`, `writeNotes` |
| Exportera schemat som CSV (fungerar i svensk Excel) | `src/app.jsx`, `src/lib/excel-exports.js` | `handleExportExcel`, `buildCashflowRows`, `toCSV`, `exportCSV` |
| Söka och hoppa mellan sektioner med Ctrl+K | `src/app.jsx`, `src/components/command-palette.jsx` | `onKeyDown` (kopplad med `addEventListener`), `navigateFromCommand`, `highlightTarget` |
| Använda sidomenyn, kalendern och menyraden | `src/components/app-sidebar.jsx`, `sidebar-calendar.jsx`, `sidebar-section.jsx`, `app-menubar.jsx` | `SidebarCalendar`, `SidebarSection` (minns om den är öppen) |
| Byta tema, accent och typsnitt | <!-- TODO: vilken fil och vilken funktion? --> | <!-- TODO --> |
| Logga ut | `src/app.jsx` | `handleLogout` |

<!-- TODO: kontrollera tabellen mot appen. Ta bort rader som inte stämmer och lägg till det som saknas. -->

## AI-användning

<!-- Krav: minst två exempel. För varje: Vad bad jag om? Vad fick jag? Vad gjorde jag med det? -->

**Hur jag använde AI överlag:** <!-- TODO: vilket verktyg, och till vad (kodgranskning, tester, översättning, felsökning, media queries)? -->

> **Utkast – skriv om med egna ord.** Exemplen nedan är sådant som hände i arbetet. Behåll bara de som stämmer, och skriv vad *du* bad om och gjorde.

### Exempel 1: Granskning mot kursens krav för JavaScript
- **Vad bad jag om?** Jag klistrade in kraven för Mål 6 och bad AI kontrollera `app.jsx` mot dem.
- **Vad fick jag?** En genomgång av vad som uppfyllde kraven och vad som inte gjorde det, till exempel pilfunktioner som behövde bli deklarerade funktioner.
- **Vad gjorde jag med det?** <!-- TODO: vad tog du med, och vad ändrade du? -->

### Exempel 2: Upprepad kod och ett fel i NPV
- **Vad bad jag om?** Jag bad AI leta efter kod som upprepades på flera ställen.
- **Vad fick jag?** Samma diskonteringsberäkning låg på flera ställen, och det gjorde att nuvärdet på tidslinjen och i huvudet visade olika siffror. Förslaget var en gemensam funktion, `discountFactor`, plus tester.
- **Vad gjorde jag med det?** <!-- TODO: t.ex. testade du att siffrorna nu stämmer överens? -->

### Exempel 3: CSV-export som fungerar i svensk Excel
- **Vad bad jag om?** <!-- TODO -->
- **Vad fick jag?** Semikolon som avgränsare, decimalkomma och BOM i filen så att å, ä och ö visas rätt.
- **Vad gjorde jag med det?** <!-- TODO: öppnade du filen i Excel och kontrollerade? -->

### Exempel 4 (valfritt): Omdöpning av filer med skript
- **Vad bad jag om?** Hjälp att döpa om alla filer till gemener med bindestreck.
- **Vad fick jag?** Ett PowerShell-skript. Det missade några importer med stora bokstäver (`./UI/…`), så sidomenyn laddades två gånger och sidan kraschade.
- **Vad gjorde jag med det?** <!-- TODO: beskriv hur du hittade felet och rättade det -->

### Responsiv styling
Media queries och annan responsiv styling får genereras med AI. Se [Responsiv design](#responsiv-design) för vad de gör och varför sidan behöver dem.

## Tekniska val (VG)

<!-- Krav: vilka beslut tog jag, och varför? Skriv motiveringen med egna ord. Kolumnen "Varför" är utkast. -->

| Beslut | Varför (utkast – gör det till ditt eget) | Alternativ jag övervägde |
| --- | --- | --- |
| React med Vite | Sidan har många delar som delar samma data (ränta, kassaflöden, språk), och React uppdaterar alla delar när något ändras. | <!-- TODO --> |
| All egen CSS i en fil (`src/index.css`) plus Tailwind | Kursen kräver extern CSS och inga inline-stilar, så stilen ligger i en fil och namnges konsekvent. | <!-- TODO --> |
| Klassnamn enligt BEM med hela ord (`cash-flow-timeline__node`) | Det går att läsa av namnet vilken komponent och vilken del en klass hör till. `flowforge-` och `ff-` behölls för delade delar. | Förkortningar som `cft` och `sb` |
| Texter på svenska och engelska i ett `TEXT`-objekt per komponent | Enkelt att hitta och byta text, och det behövs inget extra bibliotek. | <!-- TODO t.ex. ett översättningsbibliotek --> |
| All finansmatematik i `src/lib/finance.js`, med en gemensam `discountFactor` | Samma formel på ett ställe ger samma siffror överallt, och den kan testas. | Beräkna i varje komponent (så var det först) |
| Mock-inloggning med `sessionStorage` | Det finns ingen backend, men flödet för inloggning kan ändå visas och testas. | <!-- TODO --> |
| CSV med semikolon och decimalkomma i svensk version | Svensk Excel förväntar sig det, annars hamnar allt i en kolumn. | <!-- TODO t.ex. .xlsx-fil --> |
| Enhetstester med Nodes inbyggda testverktyg | Inga extra beroenden, och logiken i `src/lib/` är lätt att testa. | <!-- TODO t.ex. Vitest --> |
| Tillgänglighet: etiketter, rubriker kopplade till sektioner, dolda dekorativa ikoner | <!-- TODO --> | <!-- TODO --> |
| <!-- TODO: ett eget beslut --> | | |

**Interaktivitet jag byggt själv:** <!-- TODO: t.ex. sidokalendern, sidosektionerna som minns sitt läge, redigering av kassaflöden, platsdialogen, CSV-exporten och Ctrl+K-genvägen. En rad om hur var och en fungerar. -->

**Bibliotek och komponenter jag inte skrivit själv:** <!-- TODO: t.ex. Radix UI, Recharts, Sonner, cmdk, och varför du valde dem -->

## Bedömning av AI-innehåll (VG)

<!-- Krav: hur avgjorde jag om det AI gav mig var bra nog? Vad behöll jag, vad ändrade jag, och varför? -->

**Hur jag kontrollerade:** <!-- TODO: t.ex. körde `npm run build` och `npm test`, klickade igenom sidan, läste koden, kollade i webbläsarens konsol -->

> **Utkast – skriv om med egna ord.**

| Vad AI gav mig | Behöll | Ändrade | Varför |
| --- | --- | --- | --- |
| CSS som använde klassen `border-border` | | Tog bort den | Klassen finns inte i min Tailwind-konfiguration, och bygget slutade fungera. |
| Förslag att byta alla förkortade klassnamn | De flesta | Behöll prefixen `flowforge-` och `ff-` | De är varumärkesnamn och används på flera ställen. <!-- TODO: bekräfta att det var din motivering --> |
| Skript för att döpa om filer | Själva omdöpningen | Rättade importer som skriptet missade | Sidan kraschade i webbläsaren med felet "Sidebar components must be used inside SidebarProvider". |
| Gemensam `discountFactor` | Hela funktionen och testerna | <!-- TODO --> | Siffrorna för nuvärde blev lika överallt. |
| <!-- TODO --> | | | |

**Något AI hade fel i, eller som jag inte höll med om:** <!-- TODO -->

**Vad jag lärde mig:** <!-- TODO (valfritt) -->

---

# Mer om projektet

## Responsiv design

Sidan ska fungera på bärbar dator och mobil. Stilen är byggd från mobil och uppåt: grundstilen gäller smala skärmar, och `min-width`-regler lägger till bredare layouter. Nedan finns de vanligaste typerna av media queries i `src/index.css`. <!-- TODO: kontrollera mot filen (sök efter `@media`) och förklara med egna ord. -->

| Media query | Vad den ändrar | Varför sidan behöver den |
| --- | --- | --- |
| `min-width: 480px` / `640px` / `768px` | Rutnät går från en kolumn till två, och brödsmulor och reglage får tätare avstånd | På en telefon får inte fälten bli för smala, på en större skärm ska utrymmet användas |
| `min-width: 1024px` / `1280px` | Fyra kort bredvid varandra, till exempel statistiken i låneverkstaden | Stora skärmar rymmer fler kolumner |
| `max-width: 767px` och `639px` | Visar notiser ovanför mobilens nederkant och döljer en hjälptext i lånfokus | Mobilen har inte plats för allt |
| `pointer: coarse` | Större reglage för pek-skärmar | Det är svårt att träffa små kontroller med fingret |
| `hover: hover` / `hover: none` | Hover-effekter bara på enheter som har mus | Pek-skärmar har inget "hover" och får annars effekter som fastnar |
| `prefers-reduced-motion: reduce` | Stänger av animationer | Vissa besökare mår dåligt av rörelse och har valt det i sitt system |

**Annan responsiv teknik:** <!-- TODO: t.ex. flexbox med wrap, relativa enheter, `max-width` på bilder -->

**Genererade jag detta med AI?** <!-- TODO: skriv vilka delar, och att du kan förklara dem -->

## Versionshantering

- **Git och GitHub:** projektet är versionshanterat med Git och uppladdat på GitHub. <!-- TODO: länk -->
- **Hur jag använde Git:** <!-- TODO: t.ex. en commit när en del var klar -->

Commit-meddelanden beskriver vad ändringen gör, till exempel:

```text
Share one discount function between header, timeline and export
Rename files to lowercase with hyphens
Use full-word class names
```

<!-- TODO: kör `git log --oneline` och kontrollera att meddelandena säger vad varje ändring gör. -->

## Användningsfall

### Elin, 28, vill ha kontroll på sin ekonomi
Elin är sjuksköterska i Göteborg. Hon har ett studielån, vill köpa sin första lägenhet och har börjat spara. Hon vill prova siffror och se resultatet direkt, på svenska och i kronor.

1. **Start:** hon loggar in, godkänner platsförslaget, och sidan växlar till svenska och kronor.
2. **Grundvärden:** i parameterkonsolen anger hon förväntad ränta. Alla flikar använder samma värden.
3. **Låneverkstad:** hon väljer ett lån, anger sin inkomst och ser betalning, återstående belopp och om lånet är bekvämt (upp till 28 % av inkomsten), pressat (upp till 36 %) eller för stort.
4. **Lånfokus:** hon följer stegen från nominell ränta till betalning och drar i skuldreglaget för att se hur skulden minskar.
5. **Kapitalstudio:** hon räknar på månadssparande och uttag, skriver en anteckning i scenariot och fördelar ett belopp med reglaget.
6. **Värderingslabb:** hon prövar att hyra ut ett rum genom att lägga in kostnader och intäkter som kassaflöden, och läser NPV och IRR.
7. **Genvägar:** hon använder Ctrl+K, sidokalendern och temainställningarna.
8. **Export:** hon sparar schemat som CSV och öppnar det i svensk Excel.
9. **Utloggning:** hon loggar ut. Anteckningarna ligger kvar i webbläsaren.

**Begränsningar:** FlowForge är ett övningsprojekt. Det ger beräkningar, inte finansiell rådgivning. Inloggningen är en mock och exemplen använder exempeldata, inte riktiga bankkonton.

<!-- TODO: kontrollera varje steg mot appen och ändra namn och flöden så att de stämmer. -->

## Tekniska uppgifter

### Teknik
- React 19 och React Router
- Vite 8
- Tailwind CSS 3 samt vanlig CSS i `src/index.css`
- Radix UI, Recharts, Lucide React och Sonner

### Krav
- Node.js 20.19 eller senare (22.12 eller senare fungerar också)
- npm

### Kom igång
```bash
npm install
npm run dev       # Starta utvecklingsservern, oftast http://localhost:5173
npm run build     # Skapa produktionsbygge i dist/
npm run preview   # Förhandsgranska bygget
npm test          # Kör enhetstesterna (node --test)
```

Det finns ingen linter eller typkontroll. Koden formateras med Prettier (`npx prettier --write src`).

### Projektstruktur
```text
frontend_flowforge/
├─ index.html
├─ package.json
├─ postcss.config.js
├─ tailwind.config.js
├─ vite.config.js
├─ public/
├─ docs/                 # Skisser och planeringsmaterial
└─ src/
   ├─ app.jsx            # Appens skal, tillstånd och sidor
   ├─ main.jsx
   ├─ index.css          # All egen CSS
   ├─ assets/
   ├─ pages/             # login, register, forgot-password, reset-password, page-not-found
   ├─ components/        # Kapitalstudio, låneverkstad, kort, sidomeny
   │  ├─ ui/             # Delade byggstenar
   │  └─ hooks/
   └─ lib/
      ├─ finance.js            # Finansmatematik
      ├─ currency-formatter.js # Valutaformatering
      ├─ geo-locale.js         # Språk och valuta efter plats
      ├─ loan-presets.js       # Exempellån (svenska och engelska)
      ├─ loan-spotlight-data.js
      ├─ scenario-notes.js     # Anteckningar i localStorage
      ├─ excel-exports.js      # CSV-export
      ├─ auth-api.js           # Mock för inloggning
      ├─ auth-session.js       # Inloggningsläge i sessionStorage
      ├─ auth-return-to.js     # Säker återgång efter inloggning
      └─ *.test.js
```

### Kodkonventioner
- **Filnamn:** gemener med bindestreck, till exempel `cash-flow-timeline.jsx`.
- **CSS-klasser:** BEM (`block__element--modifier`), där blocket har komponentens namn. `flowforge-` och `ff-` används för delade delar som diagram, kommandon och varningar.
- **Formatering:** Prettier med LF-radslut (`.prettierrc`, `.editorconfig`).
- **JavaScript:** deklarerade funktioner för händelser, en tydlig uppgift per funktion, och delad logik i `src/lib/` i stället för kopior.
- **Texter:** varje komponent har sina svenska och engelska texter i ett `TEXT`-objekt.

### Autentisering (mock)
`src/lib/auth-api.js` låtsas logga in, registrera och återställa lösenord. Inget skickas och inget konto skapas.

- Valfri e-postadress med minst 8 tecken i lösenordet loggar in.
- Namnet i välkomsthälsningen hämtas från e-postadressen.
- Inloggningsläget och användaren sparas i `sessionStorage` och gäller för webbläsarfliken.
- I utvecklingsläge visar sidan "Glömt lösenord" en demolänk, eftersom inget e-postmeddelande skickas.

Byt ut funktionerna mot riktiga API-anrop när det finns en backend.

### Felsökning
Om Vite visar ett importfel:

1. Kontrollera att filen finns.
2. Kontrollera filnamnet och stora/små bokstäver. Alla filer är gemener med bindestreck, och mappen heter `ui`.
3. Använd en relativ importväg.
4. Starta om utvecklingsservern.

Stoppa servern med `Ctrl+C`.