# Projektbeskrivelse

- Projektet er min personlige og professionelle portfolio.
- Portfolioen præsenterer mine kompetencer inden for UI/UX, visuelt webdesign og digitalt indhold samt mine erfaringer og arbejdsprocesser som multimediedesigner.
- Websitet udvikles ud fra mit high-fidelity-design i Figma og skal fungere på både desktop og mobil.
- Hvert af de tre projekter skal vise opgaven, målgruppen og formålet, min rolle, processen, resultatet samt læring og forbedringer.

# Teknologier

- HTML5 til semantisk struktur og indhold.
- CSS til layout, typografi, farver og responsivt design.
- JavaScript til nødvendige interaktioner.
- PhpStorm til udvikling og Git/GitHub til versionsstyring.
- Brug CSS-variabler til fælles designværdier, Flexbox, Grid og media queries, hvor det er relevant.

# Projektstruktur

HTML-filer placeres i roden. CSS, JavaScript, billeder og skrifttyper placeres i assets.

```text
portfolio/
├── index.html
├── om-mig.html
├── lob-sammen.html
├── spor-i-morket.html
├── milano.html
├── kontakt.html
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── main.js
│   ├── images/
│   └── fonts/
├── .gitignore
├── AGENTS.md
└── README.md
```

- Følg den eksisterende struktur. Opret kun nødvendige filer og mapper.
- Brug beskrivende filnavne med små bogstaver og bindestreger samt relative filstier.
- Projektoversigten er en sektion på forsiden. De tre projekter har hver deres underside.

# Arbejdsform

- Undersøg den eksisterende kode, mappestruktur og Git-status, før der foretages ændringer.
- Analysér de relevante Figma-frames og deres interaktioner før implementering. Spørg ved væsentlige uklarheder eller manglende oplysninger.
- Arbejd med én side eller fælles komponent ad gangen. Foretag så få ændringer som nødvendigt, og bevar fungerende kode.
- Genbrug fælles styling af navigation, footer, knapper og projektkort.
- Brug enkel, læsbar kode med konsekvent navngivning og indrykning. Kommentér kun, hvor det hjælper forståelsen.
- Kontrollér resultatet efter hver afsluttet del.
- Foreslå en beskrivende commit efter grundopsætningen, hver færdig side og væsentlige rettelser. Afvent min godkendelse før commit og push.
- Versionsstyr HTML, CSS, JavaScript, nødvendige assets, AGENTS.md, README.md og .gitignore. Hold README.md opdateret.
- Gør opmærksom på relevante screenshots og procesnoter undervejs, eksempelvis ved analyse, implementering, test og iteration.

# Andre vigtige ting ift. jeres projekt

- Følg mit [Figma-design](https://www.figma.com/design/jcUSyBUbRjkgR7Qi4X4yIA/Halenur--Portfolio-eksamen-1-semester.?node-id=0-1), herunder farver, typografi, billeder, afstande og visuelt hierarki. Kontrollér værdierne i designet frem for at gætte.
- Tilpas desktopdesignet responsivt til mobil og tablet. Afklar nødvendige layoutændringer, hvor der ikke foreligger et mobildesign.
- Bevar godkendte tekster, billeder, CTA'er og navigation. Markér den aktive side korrekt.
- Genskab kun de aftalte interaktioner fra Figma, herunder navnets skriveeffekt én gang ved indlæsning og manuel betjening af billedgalleriet. Tilføj ikke nye animationer.
- Brug semantiske HTML-elementer, logisk overskriftshierarki, synligt tastaturfokus og relevante alt-tekster. Respektér `prefers-reduced-motion`. Indhold og navigation skal være tilgængelige uden JavaScript.
- Brug `lang="da"`, en unik sidetitel og en relevant metabeskrivelse på hver side.
- Optimér billeder til web uden synligt kvalitetstab. Brug godkendte assets og kontrollér links til projekter, CV, video og kontakt.

# Begrænsninger

- Tilføj ikke frameworks, eksterne biblioteker, pakker eller backend uden tilladelse.
- Ændr ikke godkendt design, indhold eller projektstruktur uden aftale.
- Gæt ikke, hvis vigtig information mangler. Opfind ikke indhold, kilder eller testresultater.
- Slet, flyt eller overskriv ikke eksisterende arbejde uden tilladelse. Brug ikke destruktive Git-kommandoer eller force-push.
- Gem ikke adgangskoder, API-nøgler, private oplysninger eller unødvendige lokale filer på GitHub. Brug .gitignore til relevante lokale filer.
- Ved analyseopgaver må ingen filer ændres, medmindre det er aftalt.

# Test og kvalitet

- Kontrollér, at websitet følger Figma-designet og fungerer ved forskellige skærmbredder uden utilsigtet vandret scrolling.
- Test navigation, links, CTA'er og interaktioner med mus, tastatur og touch.
- Kontrollér kontrast, fokus, alt-tekster, overskrifter, filstier og fejl i browserkonsollen.
- Brug Lighthouse og HTML-/CSS-validering, hvor det er muligt. Dokumentér faktiske resultater.
- Hjælp med at planlægge brugertest med mindst én relevant bruger og implementér aftalte forbedringer på baggrund af testen.
- Kontrollér den publicerede portfolio på webhotellet og relevante eksterne links inden aflevering.

# Svar fra CODEX

- Svar kort, konkret og på dansk.
- Forklar, hvilke filer der er ændret, hvorfor og hvordan koden fungerer.
- Beskriv udførte tests, relevante fejl, risici og uafklarede spørgsmål.
- Foreslå næste trin og en relevant commit-besked. Angiv tydeligt, om ændringerne endnu ikke er committed eller pushed.