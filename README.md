# Times Square: demo-app

Werkende demo van de mobiele app voor de Watches & Wearables Company. De app volgt de [requirementsspecificatie](../README.md) en toont de **kernflow**: apparaat registreren, dashboard, probleem melden met diagnose en tracking, AI-assistent en de unieke functie **Wearable Lifecycle Coach** (Device Health Score).

## Starten

Vereist: [Node.js](https://nodejs.org) 18 of nieuwer.

```bash
npm install
npm start
```

Voer deze commando's uit in de map `app` van de repository (waar `server.js` staat). Open daarna <http://localhost:3000>. Op een laptop zie je de app in een telefoonframe.

## Anderen de app laten openen met een QR-code

Elke bezoeker krijgt een **eigen demo-omgeving** (herkend via de browser), dus meerdere telefoons kunnen tegelijk de demo doen zonder elkaar te storen. *Meer → Demo resetten* reset alleen de eigen omgeving.

### Optie A: zelfde wifi (geen account nodig)
1. Start de app met `npm start`.
2. In de terminal verschijnt een **QR-code** met het adres van je laptop. Scan die met de camera van je telefoon.
3. Handiger voor een groep: open <http://localhost:3000/share> op je laptop en toon de grote QR-code op het scherm of de beamer.

Werkt het niet? Telefoon en laptop moeten op **hetzelfde netwerk** zitten (niet het gastennetwerk), en de firewall van je laptop mag poort 3000 niet blokkeren. Op sommige schoolnetwerken (bijv. eduroam) kunnen apparaten elkaar niet zien. Gebruik dan optie B of C.

### Optie B: tijdelijke publieke link (voor een demo of les)
Hiermee werkt het op elk netwerk, ook met mobiele data. Laat de app draaien en open een tweede terminal:

```bash
npx localtunnel --port 3000
```

Je krijgt een `https://….loca.lt`-adres. Start de app daarna opnieuw met dat adres, zodat de QR-code erop wijst:

```bash
# Mac/Linux
PUBLIC_URL=https://jouw-adres.loca.lt npm start
# Windows (cmd)
set PUBLIC_URL=https://jouw-adres.loca.lt && npm start
```

Open <http://localhost:3000/share> en laat de QR-code scannen. Bij localtunnel kan een eerste pagina om een wachtwoord vragen: dat is het publieke IP-adres van de laptop (te vinden via loca.lt/mytunnelpassword). Je laptop moet aan blijven staan.

### Optie C: online zetten (permanente link, laptop mag uit)
Handig voor je beoordelaar of docent. Met Render.com (gratis plan):
1. Zet de repository op GitHub (de mappen `node_modules` en `data` worden door `.gitignore` overgeslagen).
2. Maak een account op [render.com](https://render.com) en kies **New → Web Service**, koppel de repository.
3. Render leest `render.yaml` in de hoofdmap van de repository en bouwt de app in de map `app` (build `npm install`, start `npm start`). Klik op **Deploy**.
4. Na een paar minuten krijg je een link zoals `https://times-square.onrender.com`. Open `…/share` voor de QR-code.

Let op: op het gratis plan gaat de app na ca. 15 minuten zonder bezoek slapen. De eerste keer openen duurt dan tot een minuut. Open hem dus vlak voor de demo zelf alvast. Gegevens kunnen na een herstart verdwijnen, wat voor een demo geen probleem is.

## Wat is echt en wat is gesimuleerd

| Onderdeel | In de demo |
|---|---|
| App, API, tickets, notificaties, Health Score | **Echt** (Express-backend, opslag in `data/db.json`) |
| ERP (catalogus, voorraad, garantie) | Gesimuleerd met een vaste catalogus in `server.js` |
| CRM-context in de chatbot | Gesimuleerd met het demo-profiel van Sanne |
| AI-chatbot | Regelgebaseerd, geen externe AI-dienst |
| QR-scan en Bluetooth/NFC | Gesimuleerd: je kiest een verpakking of een apparaat in de buurt |
| Servicemedewerker | Demo-knop “volgende stap” op het ticketscherm |

## Demoscript (ca. 6 minuten)

Zet vooraf de demo terug via **Meer → Demo resetten**.

| # | Wat je doet | Wat je laat zien | User stories |
|---|---|---|---|
| 1 | Open de app: dashboard van Sanne | Overzicht met Health Score, batterij, software, garantie en waarschuwing | US-04, US-05 |
| 2 | **Apparaat toevoegen → QR-code** → kies *Fit Band 2* | Registratie via ERP-data; direct een melding dat de batterij aan vervanging toe is | US-01, US-07 |
| 3 | Probeer ook de knop *ongeldige code scannen* | Duidelijke foutmelding | US-01 |
| 4 | Open **Fit Band 2** | Health Score, onderdelen van de score, voorspelling, tips en duurzame impact | US-29, US-30 |
| 5 | **Probleem melden** → kies *Batterij* | Automatische diagnose met oplossingsstappen en garantiestatus | US-12, US-13 |
| 6 | Vul een omschrijving in, voeg een bestand toe en verstuur | Ticketnummer, automatisch gekoppeld aan het apparaat | US-12 |
| 7 | Tik op **Servicemedewerker: volgende stap** vier keer | Timeline loopt door alle statussen; bij elke stap een melding | US-14, US-33 |
| 8 | Ga naar **Meldingen** | Alle statusmeldingen | US-06 |
| 9 | Open Fit Band 2 opnieuw | Na reparatie is de Health Score gestegen en de impact (CO₂, e-waste) bijgewerkt | US-29, US-31 |
| 10 | **Hulp → Chat** → “Mijn batterij is snel leeg” | Gepersonaliseerd antwoord met knoppen naar Health Score of melding | US-15 |
| 11 | Typ “ik wil een mens spreken” | Doorverwijzing met terugbelverzoek | US-16 |

Handig voor als iets misgaat: **Meer → Demo resetten** zet alles terug.

## Wat zit er niet in (wel in de backlog)

Inloggen met 2FA, privacy-instellingen, kennisbibliotheek met zoeken, bestellen en afrekenen, community en gamification, winkelzoeker, evenementen, koppelingen met Apple Health/Health Connect/Strava, meertaligheid en de zakelijke omgeving. Zie [user-stories.md](../docs/06-user-stories.md).

## Projectstructuur

```
app/
  server.js        Express-API (ook QR-pagina /share) met simulatie van ERP/CRM, Health Score, tickets, chatbot
  public/          Mobiele web-app (index.html, styles.css, app.js)
  package.json     Afhankelijkheden en startscript
  data/db.json     Wordt automatisch aangemaakt bij de eerste start
```

De requirementsdocumentatie staat in de map [`docs`](../docs).

## Nuttige API-routes

`GET /api/devices` · `POST /api/devices/register` · `POST /api/diagnose` · `POST /api/tickets` · `POST /api/tickets/:id/advance` · `GET /api/notifications` · `POST /api/chat` · `POST /api/reset`
