# Portfolio

Min personlige portfolio som multimediedesignstuderende, der præsenterer mine projekter, kompetencer og arbejdsprocesser inden for UI/UX, visuelt webdesign og digitalt indhold.

## Sider

- `index.html`: Forside.
- `om-mig.html`: Om mig, kompetencer, uddannelse og erfaring.
- `lob-sammen.html`: Projekt 1 – Løb Sammen.
- `spor-i-morket.html`: Projekt 2 – Spor gennem mørket.
- `milano.html`: Projekt 3 – MILANO – Fra dej til pizza.
- `kontakt.html`: Kontakt.

## Status

Åbn `index.html` i en browser. Projektet kræver ingen installation.
Alle seks sider er bygget ud fra [det aktuelle Figma-design](https://www.figma.com/design/jcUSyBUbRjkgR7Qi4X4yIA/Halenur--Portfolio-eksamen-1-semester.?node-id=0-1).
Projektoversigten findes på forsiden under `#projekter`.

På mobil åbner knappen Menu navigationen. Uden JavaScript er alle links synlige.
Billedrækken har en vandret rullebjælke. Du kan trække i billederne eller rullebjælken, swipe eller bruge venstre og højre piletast, når rækken har fokus.
Et klik på den aktuelle side går til toppen uden at genindlæse. Projekter fører stadig til projektoversigten.
Navnet skrives én gang. Portrættet glider ind, når mindst halvdelen af rammen er synlig ved scroll, eller musen føres ind over rammen.
Ved reduceret bevægelse er navnet og portrættet synlige med det samme, og animationer er slået fra.
Manrope og Cormorant Garamond er indlejret som variable WOFF2-skrifttyper med latinske tegn i `assets/fonts/fonts.css`.
Alle sider indlæser dem før sideindholdet. De oprindelige TTF-filer og licenser ligger i samme mappe.

På smalle skærme henter forsiden kun det centrale udsnit af baggrundsbilledet. MILANO bruger `srcset` og `sizes`, så browseren kan vælge billedopløsning efter skærmen. Portrættet på Om mig er komprimeret tabsfrit som WebP.
Maillinket på Om mig og Kontakt skifter hvert halve sekund mellem mørkegrøn og en lysere blanding af samme farve og baggrunden. Ved reduceret bevægelse er teksten fast mørkegrøn.

## Mappestruktur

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
├── AGENTS.md
├── README.md
└── .gitignore
```

## Teknologier

- HTML5
- CSS
- JavaScript

## Udviklingsværktøjer

- Figma
- PhpStorm
- Git og GitHub
