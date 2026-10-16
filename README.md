# FlowForge

> **Repo:** https://github.com/susannabengtsson1324-bk11/frontend_flowforge

## Om sidan

FlowForge är en dashboard för privatekonomi och finansiell analys. Besökaren kan prova hur ränta, tid och kassaflöden påverkar nuvärde, lån och sparande, och se resultatet direkt i tabeller och diagram. Sidan finns på svenska och engelska och riktar sig främst till privatpersoner som vill förstå sin ekonomi utan att bygga egna kalkylblad. Det finns goda möjligheter att utveckla den vidare och nå fler användargrupper.

Inloggningen är en mock, så all data stannar i webbläsaren. Gränssnittet har därför ingen realistisk backend.

## Skiss

**Skissfil:** https://www.figma.com/design/eB3afQkHqecNzB72J5d3dW/sketches_interface-flowforge?node-id=3-7&t=vPOzrkmRefzE4LmA-1

**Skiljer sig den färdiga sidan från skissen?**

Skissen utgick från idén att skapa ett gränssnitt som liknar en dashboard. Layoutens sektioner byggde på webbsidans beståndsdelar: navigationsmeny, main, sections och footer. Utöver dessa ville jag ha ett utfällbart sidofält som kunde överlappa sidans nav, main, sections och footer.

Demoappen förverkligar delar av skissens wireframe, men de har organiserats om för att passa demon. Cirkelobjektet återkommer som en knapp som öppnar och stänger sidofältet. Hero-sektionen finns också med och välkomnar användaren till gränssnittet. Layouten har även sektionscontainrar som fungerar som platshållare för innehåll, till exempel "gold-strip" och "growth-scenario" högst upp på startsidan. Containrar och sektioner i olika storlekar återfinns därför i demon.

Ändringarna från skiss till färdig mockup bygger på förenkling och tillgänglighet. Jag ville skapa sidofält som kunde staplas och öppnas steg för steg, med nästlade kategorier i en meny som fälls ut i tre steg och blir allt mer specificerad. Jag hade också planer på att låta delar av griden (den blå) fungera som ett verktygsfält. Jag insåg snabbt att de anpassningarna skulle göra att stora delar av projektet hamnade i Figma, och jag ville i stället arbeta mer med kodredigeraren. Därför gick jag ifrån en webbsida som växer genom flera sidor och fokuserade på att koppla samman funktionaliteten i den nuvarande demon. Den liknar mer flikar än att skicka användaren till olika sidor.

I stället för den nästlade menyn lade jag till:

1. **Kommandopaletten (Ctrl+K)**, som gör att man kan hoppa till en funktion utan att leta i menyn. Den ersätter en del av den nästlade menyn jag först planerade.
2. **Räntan i toppfältet** som genväg. Den öppnar parameterkonsolen och markerar fältet, så att användaren förstår var siffran kommer ifrån.
3. **Högerklicksmeny och dialog i kassaflödesschemat** för att redigera, duplicera och ta bort rader.
4. **Två språk och flera valutor**, så att samma gränssnitt fungerar för fler användare.
5. **Anpassning för laptop och mobil samt tillgänglighet:** tangentbordsstyrning, etiketter för skärmläsare och tydliga fokusmarkeringar.
6. **En gemensam räknemotor i `finance.js`**, så att NPV, tidslinje och tabell använder samma formler. Den är en stor del av varför jag lade tiden på kod och inte på layout.

Skisserna var från början tänkta som wireframes, alltså tidiga utkast, och jag förväntade mig därför att de skulle förändras ju mer jag lärde mig under arbetets gång.

## Funktionalitet

Vad kan besökaren göra, och vilken fil och vilka funktioner sköter det?

| Vad besökaren kan göra                                               | Fil                                                                                                                                            | Funktioner                                                                                                                         |
| -------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| Logga in, registrera sig och återställa lösenord                     | `src/pages/login.jsx`, `register.jsx`, `forgot-password.jsx`, `reset-password.jsx`, `src/lib/auth-api.js`                                      | `signIn`, `register`, `requestPasswordReset`, `resetPassword`, `checkNewPassword`                                                  |
| Förbli inloggad under fliken och skickas tillbaka dit man var        | `src/lib/auth-session.js`, `src/lib/auth-return-to.js`                                                                                         | `readSignedIn`, `writeSignedIn`, `readUser`, `writeUser`, `safeReturnTo`                                                           |
| Välja språk och valuta efter plats (dialogruta vid varje inloggning) | `src/components/location-dialog.jsx`, `src/lib/geo-locale.js`, `src/lib/currency-formatter.js`                                                 | `handleConfirm`, `localeForCountry`, `countryFromCoords`, `makeCurrencyFormatter`                                                  |
| Byta språk mellan svenska och engelska                               | `src/app.jsx`, alla komponenter (varje har ett `TEXT`-objekt)                                                                                  | `setFormatLocale` i `src/lib/finance.js`                                                                                           |
| Ändra ränta, tid och diskontering för hela sidan                     | `src/components/parameter-console.jsx`                                                                                                         | räntan går vidare till alla flikar                                                                                                 |
| Lägga till, kopiera, ändra och ta bort kassaflöden                   | `src/app.jsx`, `src/components/cash-flow-timeline.jsx`, `spreadsheet-grid.jsx`, `cash-flow-schedule.jsx`, `cashflow-edit-dialog.jsx`           | `handleAddCashflow`, `handleDuplicateCashflow`, `handleEditCashflow`, `handleSaveCashflow`, `handleDeleteCashflow`, `nextFreeYear` |
| Dra kassaflöden på tidslinjen och redigera dem                       | `src/components/cash-flow-timeline.jsx`                                                                                                        | `onPointerDown`, `onPointerMove`, `onPointerUp`, `handleSave`, `handleDelete`                                                      |
| Se nuvärde (NPV), internränta (IRR) och effektiv ränta               | `src/components/valuation-matrix.jsx`, `hero-header.jsx`, `src/lib/finance.js`                                                                 | `calculateNpv`, `calculateIrr`, `effectiveAnnualRate`, `discountFactor`                                                            |
| Räkna på lån, betalning och skuldutveckling                          | `src/components/loan-workbench.jsx`, `loan-spotlight.jsx`, `loan-balance-tab.jsx`, `loan-amortization-chart.jsx`, `src/lib/finance.js`         | `loanSchedule`, `loanPMT`, `outstandingBalance`, `continuousOutstandingBalance`, `comfortBands`, `riskIndex`                       |
| Räkna på sparande, uttag och fördelning                              | `src/components/capital-studio.jsx`, `savings-plan-card.jsx`, `withdrawal-cost-card.jsx`, `future-value-card.jsx`, `investment-allocation.jsx` | `futureValue`, `presentValue`, `sinkingFundPMT`, `withdrawalOpportunityCost`                                                       |
| Skriva anteckningar per scenario                                     | `src/components/scenario-summary.jsx`, `src/lib/scenario-notes.js`                                                                             | `readNotes`, `writeNotes`                                                                                                          |
| Exportera schemat som CSV (fungerar i svensk Excel)                  | `src/app.jsx`, `src/lib/excel-exports.js`                                                                                                      | `handleExportExcel`, `buildCashflowRows`, `toCSV`, `exportCSV`                                                                     |
| Söka och hoppa mellan sektioner med Ctrl+K                           | `src/app.jsx`, `src/components/command-palette.jsx`                                                                                            | `onKeyDown` (kopplad med `addEventListener`), `navigateFromCommand`, `highlightTarget`                                             |
| Använda sidomenyn, kalendern och menyraden                           | `src/components/app-sidebar.jsx`, `sidebar-calendar.jsx`, `sidebar-section.jsx`, `app-menubar.jsx`                                             | `SidebarCalendar`, `SidebarSection` (minns om den är öppen)                                                                        |
| Logga ut                                                             | `src/app.jsx`                                                                                                                                  | `handleLogout`                                                                                                                     |

## AI-användning

**Hur jag använde AI överlag:**

I det här projektet användes AI i stor utsträckning. Jag använde ett AI-verktyg, Base44, för att hämta inspiration kring layout och dokumentstruktur. Jag använde Copilot för att hjälpa mig att skriva, instruera och korrigera kod. Jag använde också AI för att köra tester och utveckla min kod. I projektets sista faser använde jag dessutom Claude.

Jag arbetade med AI i sessioner. Jag började med att skapa en React-miljö och därefter självständiga UI-komponenter som jag kunde använda för att bygga gränssnittet. Dessa finns under `ui` i `components`. På så sätt kunde jag se en avskalad version av de komponenter som hämtades från Base44, och jag kunde filtrera bort överflödiga UI-komponenter. Sedan satsade jag på att skapa komponenter som var mer representativa för den tilltänkta idén och demon, det vill säga komponenter som bygger på olika finansiella beräkningar och som kopplas samman med tabeller och diagram. Dessa komponenter utgör demons funktionalitet tillsammans med användarens kontext. Jag arbetade stegvis med att koppla ihop sidans olika delar och gjorde en commit för varje färdig komponent. Därefter gick jag igenom komponenterna ytterligare en gång för att lägga till användbara gränssnittsmönster, som verktygstips (tooltips) och spotlight på de befintliga graferna och tabellerna.

Den första sidan som skapades var Login. I början fungerade den mest som ett skal, men halvvägs in i projektet använde jag AI för att hjälpa mig att simulera autentisering.

Jag hade mycket hjälp av AI när jag skulle styla komponenter som var mer specifikt utformade för webbsidan. Från början var flera av dem beroende av Tailwind, men med hjälp av AI kunde jag successivt styla om stora delar till mitt eget tema.

I slutfasen använde jag Claude för att städa och strukturera koden. Jag lät den hitta kod som upprepades på flera ställen och samla den i en gemensam modul för finansberäkningarna, så att NPV, tidslinje och tabell använder samma formler.

Jag använde också AI för att byta namn på filer till gemener med bindestreck, för att samordna klassnamn i CSS, för att hitta orsaken till fel (till exempel när sidofältet kraschade på grund av skillnader i stora och små bokstäver i importerna) och för att skriva tester.

AI-genererad kod granskade jag själv genom att köra testerna (`npm test`), bygga projektet (`npm run build`) och prova funktionerna i webbläsaren. När något inte fungerade, till exempel redigeringsrutan i kassaflödesschemat, undersökte jag felet och lät AI föreslå en rättning som jag sedan provade.

### Exempel 1: Upprepad kod och ett fel i NPV

- **Vad bad jag om?** Jag bad AI leta efter kod som upprepades på flera ställen.
- **Vad fick jag?** Samma diskonteringsberäkning låg på flera ställen, och det gjorde att nuvärdet på tidslinjen och i huvudet visade olika siffror. Förslaget var en gemensam funktion, `discountFactor`, plus tester.
- **Vad gjorde jag med det?** Jag lät `finance.js` få gemensamma funktioner: `discountFactor`, `effectiveAnnualRate`, `calculateNpv(rate, cashflows, options)` och `nextFreeYear`. `app.jsx` och `cash-flow-timeline.jsx` använder nu samma funktioner, och tidslinjen fick props för språk och frekvens. Valutaformateringen flyttades till `currency-formatter.js` (`makeCurrencyFormatter`) och lösenordskontrollerna till `auth-api.js` (`isPasswordLongEnough`, `checkNewPassword`). Tillsammans skrev vi testerna `finance-shared.test.js` och `auth-password.test.js`.

### Exempel 2: CSV-export som fungerar i svensk Excel

- **Vad bad jag om?** Jag bad AI göra så att CSV-filen från min app går att öppna direkt i svensk Excel.
- **Vad fick jag?** Semikolon som avgränsare, decimalkomma och BOM i filen så att å, ä och ö visas rätt.
- **Vad gjorde jag med det?** Jag lade in formatet i `excel-exports.js` och lät språkvalet i appen avgöra om filen får svenskt eller engelskt format. Jag exporterade en fil och öppnade den i Excel för att kontrollera att kolumnerna hamnade rätt och att å, ä och ö syntes. Jag lade också till tester för formaten och för skyddet mot formler i celler.

### Exempel 3: Omdöpning av filer med skript

- **Vad bad jag om?** Hjälp att döpa om alla filer till gemener med bindestreck.
- **Vad fick jag?** Ett PowerShell-skript. Det missade några importer med stora bokstäver (`./UI/…`), så sidomenyn laddades två gånger och sidan kraschade.
- **Vad gjorde jag med det?** Jag läste felmeddelandet i webbläsarens konsol ("Sidebar components must be used inside SidebarProvider") och förstod att samma fil laddades under två olika namn, `UI` och `ui`, vilket gav två separata kontexter. Jag sökte efter `/UI/` i projektet, hittade de importer som skriptet hade missat och rättade dem med ett ersättningskommando som skiljer på stora och små bokstäver. Därefter startade jag om utvecklingsservern, rensade Vites cache och kontrollerade att jag kunde logga in och att bygget (`npm run build`) och testerna gick igenom.

### Exempel 4: Redigeringsknappen som inte gjorde något

- **Vad bad jag om?** Jag berättade att ingenting hände när jag tryckte på Redigera (eller högerklickade på en rad) i kassaflödesschemat, och bad AI hitta orsaken.
- **Vad fick jag?** AI läste igenom `app.jsx` och såg att knappen sparade vilken rad som skulle redigeras i state (`editingIndex` och `editDraft`), men att ingen komponent någonsin visade ett formulär för det. Spara-funktionen fanns men användes aldrig. Förslaget var en ny dialogkomponent, `cashflow-edit-dialog.jsx`, som visas när `editingIndex` har ett värde.
- **Vad gjorde jag med det?** Jag lade till komponenten och renderade den i `app.jsx`. Det första försöket gav ett fel eftersom en import blev dubblerad, och jag rättade det genom att ta bort den extra raden. Därefter såg jag att texten i fälten var svart på svart bakgrund, och jag lät AI ta fram CSS i mitt tema (svart bakgrund, grön kant, vit text). Jag testade genom att högerklicka på en rad, ändra beloppet och se att NPV, tidslinjen och kalkylbladet uppdaterades.

### Exempel 5: Platsbestämning som väljer språk och valuta

- **Vad bad jag om?** Jag bad AI hjälpa mig att använda webbläsarens geolocation för att välja språk och valuta åt användaren efter inloggning.
- **Vad fick jag?** Hjälpfunktioner i `geo-locale.js` som kontrollerar att webbläsaren stöder geolocation, hämtar positionen med `getCurrentPosition` (inbyggd i en Promise och med en tidsgräns på 10 sekunder) och slår upp vilket land positionen ligger i. Sedan väljs språk och valuta utifrån landet: Sverige får svenska och SEK, euroländer får EUR och övriga länder får USD. Om platsen inte kan hämtas visas ett felmeddelande och appen fortsätter att fungera med standardvärdena. En dialog, `location-dialog.jsx`, frågar användaren efter inloggning. Jag fick också tester för landsmappningen och för uppslagningen.
- **Vad gjorde jag med det?** Jag kopplade dialogen till inloggningen i `app.jsx`, så att språk och valuta byts när användaren godkänner. Jag testade att godkänna, att neka och att ha platstjänsten avstängd, och kontrollerade att appen då inte kraschar. Jag valde också att skicka bara två decimaler av koordinaterna (cirka en kilometers precision) till tjänsten som slår upp landet, eftersom ett land inte kräver exakt position. Användaren kan alltid ändra språk och valuta själv i sidomenyn.

## Tekniska val (VG)

**JavaScript i externa filer:** All JavaScript ligger i externa filer och aldrig direkt i `index.html`. Sidan startar via `src/main.jsx`, som `index.html` länkar till med en `<script type="module">`. Projektet är byggt i React, så komponenterna och huvudkomponenten i `app.jsx` är skrivna i JSX, det vill säga JavaScript med HTML-liknande syntax. Vite kompilerar JSX till vanlig JavaScript. Logik som inte hör till gränssnittet ligger i separata `.js`-filer i `src/lib/`, till exempel `finance.js` med alla finansberäkningar, `excel-exports.js` för export och `auth-api.js` för inloggning. Dessa har egna tester, som körs med `npm test`. Konfigurationsfilerna `vite.config.js`, `tailwind.config.js` och `postcss.config.js` är också JavaScript, men de används bara vid bygget.

**app.jsx:** Filen är appens rotkomponent. Den håller det delade tillståndet (språk, valuta, parametrar och kassaflöden) och skickar det vidare till komponenterna, så att NPV, tidslinje, tabell och diagram visar samma siffror.

**Styling:** Stilen är till största delen min egen CSS i en extern stilmall, `src/index.css`, med ett eget tema och egna klassnamn enligt mönstret `block__element--modifierare`. Tailwind finns kvar som ett litet stöd: cirka 26 regler i `index.css` använder `@apply`, och Tailwind-klasser ligger kvar i de generiska UI-komponenterna i `components/ui`. Tailwind-konfigurationen är i princip standard, med pluginet `tailwindcss-animate` för animationer. Jag undvek inline-stilar, utom där ett värde räknas ut när sidan körs, till exempel positionen på en nod i tidslinjen.

| Beslut                                                                                                      | Varför                                                                                                                                                                                                             | Alternativ jag övervägde                                                                                                    |
| ----------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------- |
| React med Vite                                                                                              | Sidan har många delar som delar samma data (ränta, kassaflöden, språk), och React uppdaterar alla delar när något ändras. Vite startar snabbt och har enkel konfiguration.                                         | Vanlig HTML, CSS och JavaScript utan ramverk, men det hade krävt mycket manuell uppdatering av sidan.                       |
| Egen CSS i en fil (`src/index.css`) plus ett litet stöd av Tailwind                                         | Kursen kräver extern CSS och inga inline-stilar, och en gemensam fil med konsekventa namn gör det lätt att hitta och ändra en stil.                                                                                | Att behålla Tailwind-klasserna direkt i JSX, men då hade jag fått långa klasslistor i komponenterna och inget eget uttryck. |
| Klassnamn enligt BEM med hela ord (`cash-flow-timeline__node`)                                              | Det går att läsa av namnet vilken komponent och vilken del en klass hör till. Prefixen `flowforge-` och `ff-` behölls för delade delar.                                                                            | Förkortningar som `cft` och `sb`, som var svårare att förstå.                                                               |
| Texter på svenska och engelska i ett `TEXT`-objekt per komponent                                            | Enkelt att hitta och byta text, och det behövs inget extra bibliotek.                                                                                                                                              | Ett översättningsbibliotek, som hade varit för stort för en demo.                                                           |
| All finansmatematik i `src/lib/finance.js`, med en gemensam `discountFactor`                                | Samma formel på ett ställe ger samma siffror, och den kan testas. Det rättade ett fel där NPV skilde sig mellan tidslinjen och huvudet.                                                                            | Att räkna i varje komponent, vilket var hur det var först.                                                                  |
| Mock-inloggning med `sessionStorage`                                                                        | Det finns ingen backend, men flödet kan ändå visas och testas. Sessionen försvinner när fliken stängs, vilket passar en demo. Koden klarar att lagring är blockerad.                                               | `localStorage`, som skulle ha kvarstått mellan besök, eller en riktig backend.                                              |
| CSV med semikolon och decimalkomma i den svenska versionen                                                  | Svensk Excel förväntar sig det, annars hamnar allt i en kolumn. BOM i filen gör att å, ä och ö visas rätt.                                                                                                         | En `.xlsx`-fil, men CSV är enklare och kräver inget extra paket.                                                            |
| Enhetstester med Nodes inbyggda testverktyg                                                                 | Inga extra beroenden, och logiken i `src/lib/` är lätt att testa. 61 tester körs med `npm test`.                                                                                                                   | Vitest, som hade varit enkelt att lägga till men som inte behövdes.                                                         |
| Tillgänglighet: etiketter, rubriker kopplade till sektioner, dolda dekorativa element, text för skärmläsare | Alla ska kunna använda appen, även med tangentbord och skärmläsare. Till exempel har belopp i kassaflödesschemat dold text som säger "positivt" eller "negativt", så att färgen inte är det enda som berättar det. | Att bara förlita sig på färg.                                                                                               |
| Platsdialog som bara skickar avrundade koordinater                                                          | Ett land kräver inte exakt position, så jag skickar bara två decimaler till uppslagstjänsten. Användaren väljer själv om platsen får användas.                                                                     | Att hämta exakt position, vilket hade varit onödigt.                                                                        |

**Interaktivitet jag byggt själv:**

- **Sidokalender:** man väljer en period genom att klicka på start- och slutdatum, och perioden filtrerar tabellen med betalningar.
- **Sidomenyns sektioner** minns om de är öppna eller stängda (sparas i `localStorage`), och anteckningarna sparas också.
- **Kassaflödesschemat:** man kan lägga till, redigera, duplicera och ta bort rader, med knappar eller högerklick. Redigering sker i en dialog, och allt uppdaterar NPV, tidslinje och kalkylblad.
- **Platsdialogen** frågar efter inloggning om användaren vill att språk och valuta ska väljas efter plats.
- **Exporten** ger en CSV-fil (och JSON) med datum i filnamnet.
- **Kommandopaletten** öppnas med Ctrl+K och leder till rätt flik och avsnitt.
- **Räntan i toppfältet** är en knapp som öppnar Parameter Console och markerar reglaget en kort stund.
- **Paneler som går att dra** gör att tidslinjen och kalkylbladet kan få olika stora ytor.

**Bibliotek och komponenter jag inte skrivit själv:** Radix UI (via UI-komponenter i stil med shadcn, som ger tillgängliga dialoger, menyer, flikar och reglage), Recharts (diagram), Sonner (meddelanden), cmdk (kommandopaletten), lucide-react (ikoner), React Router (sidor för inloggning och registrering), React Hook Form (formulär) och Tailwind med `tailwindcss-animate`. Jag valde dem för att tillgänglighet och tangentbordsstöd är svårt att bygga rätt från grunden, och för att jag ville lägga min tid på finanslogiken och mitt eget gränssnitt.

## Bedömning av AI-innehåll (VG)

**Hur jag kontrollerade:** Jag litade inte på att koden fungerade bara för att AI sa det. Efter varje större ändring körde jag `npm run build` och `npm test` (61 tester gick igenom), startade utvecklingsservern och tittade i webbläsaren och i konsolen efter fel. Jag klickade igenom flikarna, bytte språk och valuta, ändrade värden i Parameter Console och såg att siffrorna följde med. Jag provade också med ett smalt fönster för att se hur layouten betedde sig på mindre skärmar. När något gick fel läste jag felmeddelandet, gick till filen det pekade på och rättade själv eller bad AI om en ny version. Jag gjorde en commit för varje färdig del, så att jag kunde gå tillbaka om något blev fel.

| Vad AI gav mig                                                                           | Behöll                                            | Ändrade                                                                                                               | Varför                                                                                                                                                              |
| ---------------------------------------------------------------------------------------- | ------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| CSS som använde klassen `border-border`                                                  | Resten av CSS:en                                  | Tog bort klassen                                                                                                      | Klassen finns inte i min Tailwind-konfiguration, och bygget slutade fungera.                                                                                        |
| Förslag att byta alla förkortade klassnamn                                               | De flesta                                         | Behöll prefixen `flowforge-` och `ff-`                                                                                | De är varumärkesnamn och används på flera ställen.                                                                                                                  |
| Skript för att döpa om filer                                                             | Själva omdöpningen                                | Rättade importer som skriptet missade                                                                                 | Sidan kraschade i webbläsaren med felet "Sidebar components must be used inside SidebarProvider". Orsaken var att samma fil laddades under två namn, `UI` och `ui`. |
| Gemensam `discountFactor`                                                                | Hela funktionen och testerna                      | Rättade ett test som väntade sig "Kumulativt", när appen skriver "Ackumulerat"                                        | Siffrorna för nuvärde blev lika överallt, och testerna matchar nu det användaren faktiskt ser.                                                                      |
| Klickbar ränta i toppfältet                                                              | Idén och knappen som leder till Parameter Console | Skrev själv `highlightTarget`, som ger fältet fokus och markerar det en kort stund                                    | Fokus gör att man även hittar rätt med tangentbordet, och markeringen visar var man hamnade.                                                                        |
| Ny kod till toppfältet (`utility-rail.jsx`)                                              | Hela strukturen                                   | Hittade själv att några avslutande taggar saknades och bad om en komplett fil                                         | Koden kompilerade inte, och jag ville ha en fil som jag kunde ersätta rakt av.                                                                                      |
| CSS för toppfältet                                                                       | Knappens utseende                                 | Såg att reglerna var dubblerade och att media queries för mindre skärmar saknades, och bad om en komplett uppdatering | Layouten fungerade inte på smala skärmar, och en fil med dubbletter blir svår att underhålla.                                                                       |
| Hjälptext i Kapitalstudio som började med tankstreck                                     | Texten                                            | Tog bort tankstrecket och lät texten ta den plats den behövde                                                         | Strecket hamnade ensamt på en rad när texten bröts, och det såg ut som något som "flyger i luften".                                                                 |
| Dialogruta för att redigera kassaflöden (efter att redigeringsknappen inte gjorde något) | Strukturen: ett formulär med år och belopp        | Skrev om utseendet med egna klasser (`cash-flow-edit`) i mitt tema                                                    | Texten i fälten var svart på svart bakgrund, och dialogen skulle passa resten av appen.                                                                             |

**Från konversationen: där AI hade fel, eller där jag inte höll med:**

- **Instruktioner som gav fel när jag följde dem:** AI visade ett kodavsnitt där en befintlig importrad stod med bland de rader jag skulle lägga till. Jag klistrade in den, och då fanns `NewScenarioDialog` deklarerad två gånger, vilket gav felet "Identifier has already been declared". Jag letade själv upp den dubblerade raden i filen och tog bort den.
- **Ett påstående om min egen app som inte stämde:** AI sa först att målbaserad planering ("jag vill ha 500 000 kr om 6 år") bara var en idé. Det visade sig att kortet "Sparplan" redan räknar ut vad man behöver spara för att nå ett mål. Jag kontrollerade i appen och lät AI korrigera sitt svar innan jag använde påståendet i presentationen.
- **Min stil beskrevs för lågt:** AI skrev i ett utkast att jag bara gjort omstyling med hjälp av Tailwind-inställningar. Jag höll inte med, eftersom jag har skrivit en stor del av min egen CSS i `index.css` med eget tema och egna klassnamn. AI kontrollerade filen (Tailwind används bara i cirka 26 `@apply`-regler) och formulerade om texten så att den stämmer.
- **Namnbyten som inte passade:** AI föreslog att förkorta eller byta klassnamn överallt. Jag behöll prefixen `flowforge-` och `ff-` eftersom de är varumärkesnamn och används på flera ställen.
- **Kod som saknade en del:** redigeringsknappen i kassaflödesschemat gjorde ingenting, eftersom appen sparade vilken rad som skulle redigeras men aldrig visade något formulär. Det fanns alltså kod som såg komplett ut men inte fungerade, och det upptäckte jag först när jag provade i webbläsaren.
- **Filer som inte kom fram:** nedladdade filer från AI kom flera gånger fram tomma. Jag sa till, och AI klistrade därefter in innehållet direkt i chatten och kontrollerade filstorleken.

**Vad jag lärde mig av att granska:** AI kunde inte se mina filer på samma sätt som jag, så den missade saker som låg utanför det den fått: importer med fel stora bokstäver, avslutande taggar och stilregler som redan fanns. Därför läste jag varje förslag, körde det och jämförde med hur appen betedde sig innan jag behöll det. Det som AI skrev behandlade jag som ett utkast. Jag ansvarar för det som ligger i projektet, och jag kan förklara hur de viktigaste delarna fungerar, till exempel hur reglaget och beräkningen av nuvärde hänger ihop.

**Vad jag lärde mig av detta:** Jag lärde mig att AI är bra på att skriva ett första utkast och att hitta saker jag inte såg, till exempel att samma beräkning fanns på flera ställen, men att den inte kan veta hur mitt projekt faktiskt ser ut. Felet "Sidebar components must be used inside SidebarProvider" visade att ett litet misstag, som `UI` mot `ui` i en importsökväg, kan ge en krasch som inte verkar höra ihop med orsaken. Jag lärde mig att läsa felmeddelanden noga och leta efter orsaken i koden i stället för att gissa.

Jag lärde mig också att göra beräkningar på ett enda ställe, så att tidslinjen och tabellen visar samma siffror, och att skriva tester så att jag kan ändra koden utan att vara orolig. Mina frågor till AI blev bättre med tiden: jag fick bättre svar när jag beskrev exakt vad som hände och vilken fil det gällde, än när jag bara skrev "det fungerar inte". Framöver vill jag använda AI mindre som medproducent och mer som en hjälp som jag rådfrågar, ställer krav på och granskar, och inte som något som tar besluten åt mig.

---

# Mer om projektet

## Responsiv design

Sidan ska fungera på bärbar dator och mobil. Stilen är byggd från mobil och uppåt: grundstilen gäller smala skärmar, och `min-width`-regler lägger till bredare layouter. Det finns 43 media queries i `src/index.css`, och nästan alla (cirka 30) är `min-width`; bara tre är `max-width`. Nedan finns de vanligaste typerna.

| Media query                      | Vad den ändrar                                                                                                                                                                                      | Varför sidan behöver den                                                                                     |
| -------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `min-width: 480px`               | Formuläret för nytt scenario får två kolumner, kapitalstudiens inmatningsfält får tre kolumner, och `main` får lite mer luft (1 rem)                                                                | På en telefon får fälten inte bli för smala, och på en något bredare skärm finns det plats för fler kolumner |
| `min-width: 640px`               | Brödsmulor och verktygsfältet får större avstånd, de fyra siffrorna i kalkylbladet hamnar på en rad, NPV-korten blir två kolumner, och formuläret för betalningar får tre kolumner                  | Mer plats gör att innehållet kan läggas bredvid varandra i stället för under varandra                        |
| `min-width: 768px`               | Parameter Console visar reglagen i två kolumner, toppfältet slutar bryta rader, kommandopaletten blir en ruta mitt på skärmen, och tidslinjen och kalkylbladet får fast höjd och kan dras i storlek | En surfplatta eller laptop rymmer mer än en telefon                                                          |
| `min-width: 1024px` och `1280px` | Fyra statistikkort bredvid varandra i låneverkstaden, kapitalstudiens kort i två kolumner och NPV-korten i fyra kolumner                                                                            | Stora skärmar rymmer fler kolumner                                                                           |
| `max-width: 767px` och `639px`   | Notiserna hamnar ovanför mobilens nederkant (med hänsyn till telefonens säkra område), och hjälptexter i toppfältet och i Loan Spotlight döljs                                                      | Mobilen har inte plats för allt, och hjälptexterna är inte nödvändiga för att förstå sidan                   |
| `pointer: coarse`                | Större reglage, menyrader och knappar på pekskärmar (minst 2,75 rem hög, ungefär 44 px)                                                                                                             | Det är svårt att träffa små kontroller med fingret                                                           |
| `hover: hover` och `hover: none` | Hover-effekter på enheter med mus, och döljer hover-tips på pekskärmar                                                                                                                              | Pekskärmar har inget "hover" och får annars effekter eller tips som fastnar                                  |
| `prefers-reduced-motion: reduce` | Stänger av animationer                                                                                                                                                                              | Vissa besökare mår dåligt av rörelse och har valt det i sitt system                                          |

**Annan responsiv teknik:**

- **Viewport:** `index.html` har `<meta name="viewport" content="width=device-width, initial-scale=1.0">`, så mobilen visar sidan i sin riktiga bredd.
- **Flexbox med `flex-wrap`** (används på cirka 24 ställen) låter innehåll lägga sig på nästa rad när det inte får plats, till exempel i toppfältet och rubrikerna.
- **Rutnät med `grid-template-columns`** och `minmax(0, 1fr)` gör att kolumnerna delar på utrymmet och inte trycker ut sidan i bredd.
- **`min-width: 0`** på många flexbarn (cirka 47 ställen) hindrar långa texter och tabeller från att göra sidan bredare än skärmen.
- **Scroll i sidled** (`overflow-x: auto`) för tabeller och diagram som är bredare än skärmen, till exempel kassaflödesschemat och amorteringsdiagrammet. Sidan i sig scrollar inte i sidled.
- **Relativa enheter:** nästan all storlek och alla avstånd är i `rem`, och `clamp()` används för text som ska växa mjukt mellan små och stora skärmar.
- **Olika layout i React:** på mobil visas tidslinjen och kalkylbladet under varandra, och på större skärmar kan man dra i en delare för att ändra deras storlek (`isMobile` i `app.jsx` väljer vilket).
- **Sidofältet** kan fällas ut och in, och är dolt som standard på smala skärmar.

**Genererade jag detta med AI?** Ja, delvis. Jag använde AI för att skriva en stor del av CSS-reglerna och för att lösa enskilda layoutproblem, till exempel rubriken som föll ner på en ny rad när fönstret blev smalare och rader i Loan Workbench som inte låg rätt. Hur sidan skulle fungera på laptop och mobil, och vad som ska ändras på olika skärmstorlekar, bestämde jag själv. Jag testade varje ändring i webbläsarens utvecklarverktyg med olika fönsterbredder. Jag kan förklara hur det fungerar: stilen börjar med en grundversion för smala skärmar, och `min-width`-regler lägger till bredare layouter. `pointer: coarse` gör kontroller större för fingrar, `hover: none` tar bort tips som annars fastnar på pekskärmar, och `prefers-reduced-motion` stänger av animationer för den som vill det.

## Versionshantering

- **Git och GitHub:** projektet är versionshanterat med Git och uppladdat på GitHub: https://github.com/susannabengtsson1324-bk11/frontend_flowforge
- **Hur jag använde Git:** jag har gjort över 140 commits. Under den första halvan av projektet gjorde jag en commit för varje färdig UI-komponent (till exempel "Ui component slider (added)"), och senare en commit för varje större ändring eller rensning. Innan större ombyggnader, som omdöpningen av filer, gjorde jag en commit som återställningspunkt ("Before renaming files"), så att jag kunde gå tillbaka om något gick fel.

Commit-meddelandena beskriver oftast vad ändringen gör, till exempel:

```text
Split app.jsx into focused components and remove dead state
Clean up index.css: merge duplicate rules, drop dead styles, tidy sections
Add Loan Spotlight tab and location-based language/currency defaults
Rename files to lowercase with hyphens
Use full-word class names
```

Jag ser också att några av mina tidigare meddelanden är otydliga ("updates", "Style adjustments") och att några har stavfel. Det vill jag förbättra framöver genom att börja med ett verb och skriva vad som ändrades.

## Användningsfall

### Elin, 28, vill ha kontroll på sin ekonomi

Elin är sjuksköterska i Göteborg. Hon har ett studielån, vill köpa sin första lägenhet och har börjat spara. Hon vill prova siffror och se resultatet direkt, på svenska och i kronor.

1. **Start:** hon loggar in, godkänner platsförslaget, och sidan växlar till svenska och kronor.
2. **Grundvärden:** i parameterkonsolen anger hon förväntad ränta. Alla flikar använder samma värden.
3. **Låneverkstad:** hon väljer ett lån, anger sin inkomst och ser betalning, återstående belopp och om lånet är bekvämt (upp till 28 % av inkomsten), pressat (upp till 36 %) eller för stort.
4. **Lånfokus:** hon följer stegen från nominell ränta till betalning och drar i skuldreglaget för att se hur skulden minskar.
5. **Kapitalstudio:** hon räknar på månadssparande och uttag, skriver en anteckning i scenariot och fördelar ett belopp med reglaget.
6. **Värderingslabb:** hon prövar att hyra ut ett rum genom att lägga in kostnader och intäkter som kassaflöden, och läser NPV och IRR.
7. **Genvägar:** hon använder Ctrl+K och sidokalendern.
8. **Export:** hon sparar schemat som CSV och öppnar det i svensk Excel.
9. **Utloggning:** hon loggar ut. Anteckningarna ligger kvar i webbläsaren.

**Begränsningar:** FlowForge är ett övningsprojekt. Det ger beräkningar, inte finansiell rådgivning. Inloggningen är en mock och exemplen använder exempeldata, inte riktiga bankkonton.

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
