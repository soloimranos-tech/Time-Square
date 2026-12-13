# Ontwerp: domeinmodel, sitemap en wireframes

## 1. Domeinmodel

Het domeinmodel toont de kernbegrippen van Times Square en hun relaties. Klant-, order- en reparatiegegevens zijn *bron-van-waarheid* in CRM/ERP; de app houdt een gesynchroniseerde kopie.

```mermaid
classDiagram
    class Gebruiker {
        +id
        +naam
        +email
        +taal
        +regio
        +type : Consument | Zakelijk
        +tweeFactorActief
    }
    class Organisatie {
        +id
        +naam
    }
    class Contract {
        +nummer
        +looptijd
        +aantalLicenties
    }
    class Abonnement {
        +naam
        +type : Premium | Digitale dienst
        +start
        +einde
        +status
    }
    class Medewerker {
        +id
        +naam
        +rol : Service | Reparatie | Content | Marketing | Analist | Beheer
    }
    class Aanbieding {
        +titel
        +korting
        +regio
        +geldigVanaf
        +geldigTot
        +vroegeToegang
    }
    class Apparaat {
        +id
        +serienummer
        +model
        +aankoopdatum
        +garantieTot
        +softwareversie
        +batterijStatus
        +registratieMethode
    }
    class Model {
        +id
        +naam
        +categorie
        +specificaties
    }
    class Accessoire {
        +id
        +naam
        +categorie : Accessoire | Onderdeel | Wearable
        +prijs
        +voorraad
    }
    class DeviceHealthScore {
        +datum
        +score
        +batterijGezondheid
        +sensorStatus
        +voorspeldeVervangDatum
    }
    class Notificatie {
        +id
        +type
        +tekst
        +verzondOp
        +gelezen
    }
    class Bestelling {
        +id
        +datum
        +status
        +totaal
    }
    class Bestelregel {
        +aantal
        +prijs
    }
    class Supportverzoek {
        +ticketnummer
        +type : Garantie | Reparatie | Technisch
        +omschrijving
        +status
        +aangemaaktOp
    }
    class Bijlage {
        +bestandstype
        +url
    }
    class Statusupdate {
        +status
        +tijdstip
        +toelichting
    }
    class ChatSessie {
        +id
        +kanaal : Bot | Live | Terugbellen
        +start
        +einde
    }
    class Content {
        +id
        +type : Handleiding | Tutorial | Video | FAQ
        +taal
        +versie
    }
    class Voorkeur {
        +categorie
        +notificatieType
        +nietStorenVan
        +nietStorenTot
    }
    class Toestemming {
        +doel
        +verleend
        +datum
    }
    class Aanbeveling {
        +reden
        +score
    }
    class Badge {
        +naam
        +criterium
    }
    class Uitdaging {
        +naam
        +periode
        +punten
    }
    class CommunityBericht {
        +id
        +tekst
        +gemeld
    }
    class Locatie {
        +naam
        +type : Winkel | Reparatiecentrum | Servicepartner
        +coordinaten
        +openingstijden
    }
    class Evenement {
        +titel
        +type
        +datum
        +regio
    }
    class Inruilaanbod {
        +waarde
        +co2Besparing
        +eWasteBesparing
    }

    Gebruiker "1" --> "0..*" Apparaat : bezit
    Organisatie "1" --> "0..*" Gebruiker : heeft
    Organisatie "1" --> "0..*" Apparaat : beheert
    Apparaat "*" --> "1" Model : is van
    Apparaat "1" --> "0..*" Accessoire : gekoppeld aan
    Apparaat "1" --> "0..*" DeviceHealthScore : heeft historie
    Apparaat "1" --> "0..*" Supportverzoek : betreft
    Apparaat "1" --> "0..*" Inruilaanbod : kan krijgen
    Model "1" --> "0..*" Content : heeft
    Gebruiker "1" --> "0..*" Notificatie : ontvangt
    Gebruiker "1" --> "0..*" Bestelling : plaatst
    Bestelling "1" --> "1..*" Bestelregel : bevat
    Bestelregel "*" --> "1" Accessoire : verwijst naar
    Gebruiker "1" --> "0..*" Supportverzoek : dient in
    Supportverzoek "1" --> "0..*" Bijlage : heeft
    Supportverzoek "1" --> "1..*" Statusupdate : doorloopt
    Gebruiker "1" --> "0..*" ChatSessie : voert
    Gebruiker "1" --> "0..*" Voorkeur : stelt in
    Gebruiker "1" --> "0..*" Toestemming : geeft
    Gebruiker "1" --> "0..*" Aanbeveling : krijgt
    Aanbeveling "*" --> "1" Accessoire : betreft
    Gebruiker "*" --> "*" Badge : verdient
    Gebruiker "*" --> "*" Uitdaging : neemt deel aan
    Gebruiker "1" --> "0..*" CommunityBericht : plaatst
    Gebruiker "*" --> "*" Evenement : meldt zich aan
    Gebruiker "1" --> "0..*" Abonnement : heeft
    Organisatie "1" --> "0..*" Contract : sluit
    Contract "1" --> "0..*" Apparaat : dekt
    Contract "1" --> "0..*" Abonnement : bevat licenties voor
    Medewerker "0..1" --> "0..*" Supportverzoek : behandelt
    Medewerker "1" --> "0..*" Aanbieding : maakt
    Medewerker "1" --> "0..*" Content : beheert
    Aanbieding "*" --> "*" Accessoire : betreft
```

**Toelichting bij de kernrelaties**
- Een **Gebruiker** (consument of zakelijk) heeft nul of meer **Apparaten**; bij zakelijke klanten beheert een **Organisatie** de apparaten.
- Een **Supportverzoek** hoort bij precies één apparaat en gebruiker en doorloopt meerdere **Statusupdates** (elke update leidt tot een **Notificatie**).
- De **Device Health Score** (unieke functie) is een historie per apparaat, waaruit voorspellingen en een **Inruilaanbod** volgen.
- **Toestemming** bepaalt of data voor personalisatie, BI of community gebruikt mag worden.
- Zakelijke klanten werken met een **Contract** (licenties en leveringen) dat apparaten en abonnementen dekt. Een **Medewerker** met een rol (service, reparatie, content, marketing, analist, beheer) behandelt tickets, beheert content en maakt aanbiedingen.

---

## 2. Sitemap

```mermaid
flowchart TD
    Start([Start / Onboarding]) --> Login[Inloggen / Registreren + 2FA]
    Login --> Home[Home / Dashboard]

    Home --> Apparaten[Mijn apparaten]
    Home --> Hulp[Hulp & Support]
    Home --> Winkel[Winkel]
    Home --> Community[Community]
    Home --> Meer[Meer]

    Apparaten --> A1[Apparaat toevoegen: QR / NFC-Bluetooth / handmatig]
    Apparaten --> A2[Apparaatdetails]
    A2 --> A2a[Specificaties & garantie]
    A2 --> A2b[Device Health Score]
    A2b --> A2b1[Voorspelling & tips]
    A2b --> A2b2[Inruil / refurbish & impact]
    A2 --> A2c[Handleidingen van dit apparaat]
    A2 --> A2d[Accessoires]

    Hulp --> H1[Chatbot 24/7]
    H1 --> H1a[Live chat / Terugbellen]
    Hulp --> H2[Kennisbibliotheek & zoeken]
    H2 --> H2a[Handleiding / Tutorial / Video]
    Hulp --> H3[Probleem melden]
    H3 --> H3a[Diagnose]
    H3 --> H3b[Formulier met bijlagen]
    Hulp --> H4[Mijn verzoeken & status]
    H4 --> H4a[Ticketdetails & tracking]
    Hulp --> H5[FAQ]

    Winkel --> W1[Aanbevolen voor jou]
    Winkel --> W2[Accessoires & onderdelen]
    W2 --> W2a[Productdetail]
    W2a --> W2b[Winkelmand & afrekenen]
    Winkel --> W3[Mijn bestellingen]
    Winkel --> W4[Aanbiedingen & vroege toegang]

    Community --> C1[Feed & berichten]
    Community --> C2[Ideeën & stemmen]
    Community --> C3[Badges, punten, uitdagingen]
    Community --> C4[Evenementen]

    Meer --> M1[Winkel- & servicepuntzoeker]
    Meer --> M2[Notificaties & voorkeuren]
    Meer --> M3[Instellingen: taal, thema, toegankelijkheid]
    Meer --> M4[Account & privacy]
    M4 --> M4a[Toestemmingen, data-export, account verwijderen]
    Meer --> M5[Koppelingen: Apple Health / Health Connect / Strava]
    Meer --> M6[Zakelijk: apparatenpark beheren]
```

### Sitemap beheeromgeving (medewerkers)

Medewerkers werken in een aparte, beveiligde beheeromgeving. Wat zij doen, zie je terug in de app van de klant.

```mermaid
flowchart TD
    Login2[Inloggen medewerker + 2FA] --> Dash[Beheerdashboard]
    Dash --> S1[Service: tickets, live chat, terugbelverzoeken]
    S1 --> S1a[Ticket met apparaat-, garantie- en klantcontext]
    Dash --> R1[Reparatie: werkvoorraad en status bijwerken]
    Dash --> CT[Content: handleidingen, video's, FAQ's, community]
    CT --> CT1[Publiceren per model en taal]
    CT --> CT2[Moderatie van gemelde berichten]
    Dash --> MK[Marketing: aanbiedingen en campagnes]
    MK --> MK1[Doelgroep, regio, vroege toegang, resultaten]
    Dash --> AN[Analist: BI-inzichten]
    Dash --> BH[Beheer: gebruikers, rollen, monitoring koppelingen, auditlog]
    Dash --> PR[Privacy: inzage-, export- en verwijderverzoeken]
```

---

## 3. Wireframes

Low-fidelity wireframes van de belangrijkste user stories. Voor de definitieve versie kunnen deze in Figma worden uitgewerkt; voeg dan de exportafbeeldingen toe in `docs/wireframes/` en verwijs ernaar in deze sectie.

### WF-1: Dashboard (US-04, US-29)

```text
┌─────────────────────────────────────┐
│ ☰  Times Square              🔔(2)  │
├─────────────────────────────────────┤
│ Hallo Sanne 👋                      │
│                                     │
│ Mijn apparaten                      │
│ ┌─────────────────────────────────┐ │
│ │ [img]  Times Square Pulse 5     │ │
│ │        Health Score: 86/100  ●  │ │
│ │        🔋 78%   Garantie t/m    │ │
│ │        12-2027  Software v3.2   │ │
│ │        ⚠ Update beschikbaar     │ │
│ │                        [Details]│ │
│ └─────────────────────────────────┘ │
│ ┌─────────────────────────────────┐ │
│ │ [img]  Times Square Fit Band 2  │ │
│ │        Health Score: 64/100  ▲  │ │
│ │        🔋 91%  ⚠ Batterij over  │ │
│ │        ca. 4 mnd vervangen      │ │
│ │                        [Details]│ │
│ └─────────────────────────────────┘ │
│ [ + Apparaat toevoegen ]            │
│                                     │
│ Voor jou: 🏷 Sportband -15%         │
├─────────────────────────────────────┤
│ 🏠 Home  ⌚ Apparaten  💬 Hulp  🛒  ⋯│
└─────────────────────────────────────┘
```

### WF-2: Apparaat registreren (US-01, US-02, US-03)

```text
┌─────────────────────────────────────┐
│ ←  Apparaat toevoegen               │
├─────────────────────────────────────┤
│ Hoe wil je registreren?             │
│                                     │
│ ┌─────────────────────────────────┐ │
│ │ 📷  Scan QR-code op verpakking  │ │
│ └─────────────────────────────────┘ │
│ ┌─────────────────────────────────┐ │
│ │ 📶  Koppelen via Bluetooth/NFC  │ │
│ └─────────────────────────────────┘ │
│ ┌─────────────────────────────────┐ │
│ │ ⌨️  Serienummer of aankoopbewijs │ │
│ └─────────────────────────────────┘ │
│                                     │
│ Cameratoegang nodig? We vragen het  │
│ eerst. Handmatig kan altijd.        │
└─────────────────────────────────────┘
          │ (na scan)
          ▼
┌─────────────────────────────────────┐
│ ✔ Apparaat gevonden                 │
│ Times Square Pulse 5                │
│ SN: TS-PULSE5-0042                  │
│ Aankoop: 14-12-2025                 │
│ Garantie t/m: 14-12-2027            │
│ [ Bevestigen ]                      │
│ [ Niet mijn apparaat ]              │
└─────────────────────────────────────┘
```

### WF-3: Probleem melden (US-12, US-13)

```text
┌─────────────────────────────────────┐
│ ←  Probleem melden                  │
├─────────────────────────────────────┤
│ Apparaat:                           │
│ [ Times Square Pulse 5        ▼ ]   │
│ Garantie: ✔ geldig t/m 14-12-2027   │
│                                     │
│ Wat is het probleem?                │
│ (•) Batterij   ( ) Verbinding       │
│ ( ) Sensor     ( ) Synchronisatie   │
│ ( ) Anders                          │
│                                     │
│ ┌─────────────────────────────────┐ │
│ │ 🔍 Diagnose uitgevoerd:         │ │
│ │ Batterijgezondheid 62% – onder  │ │
│ │ drempel. Probeer: [stappen ▸]   │ │
│ └─────────────────────────────────┘ │
│ Omschrijving:                       │
│ ┌─────────────────────────────────┐ │
│ │                                 │ │
│ └─────────────────────────────────┘ │
│ Bijlagen: [📷 Foto] [🎥 Video]      │
│           [📄 Logbestand] (2/5)     │
│                                     │
│ [ Probleem opgelost ]  [ Versturen ]│
└─────────────────────────────────────┘
```

### WF-4: Status volgen (US-14)

```text
┌─────────────────────────────────────┐
│ ←  Reparatie #RP-20417              │
├─────────────────────────────────────┤
│ Times Square Pulse 5                │
│ Probleem: batterij                  │
│ Verwachte afronding: 28 nov 2026    │
│                                     │
│  ●━━ Ontvangen         12 nov       │
│  ●━━ Beoordeling       14 nov       │
│  ◉━━ Reparatie         (bezig)      │
│  ○━━ Verzending                     │
│  ○━━ Afgerond                       │
│                                     │
│ Laatste update: "Nieuwe batterij    │
│ wordt geplaatst."                   │
│                                     │
│ [ 💬 Bericht toevoegen ]            │
│ [ Contact opnemen ]                 │
└─────────────────────────────────────┘
```

### WF-5: AI-chatbot (US-15, US-16)

```text
┌─────────────────────────────────────┐
│ ←  Assistent (AI)        ⓘ          │
├─────────────────────────────────────┤
│ 🤖 Hoi Sanne! Ik ben de AI-assistent│
│    van W&W. Waarmee kan ik helpen?  │
│                                     │
│          Mijn batterij is snel leeg │
│                                  👤 │
│ 🤖 Ik zie dat je Pulse 5 op 62%     │
│    batterijgezondheid zit. Dat      │
│    verklaart het. Wil je tips of    │
│    een vervangingsafspraak?         │
│   [Tips] [Afspraak] [Medewerker]    │
│                                     │
│ Was dit nuttig?  👍  👎             │
├─────────────────────────────────────┤
│ [ Typ je vraag…              ] [➤]  │
└─────────────────────────────────────┘
```

### WF-6: Device Health Score en Lifecycle Coach (US-29, US-30, US-31)

```text
┌─────────────────────────────────────┐
│ ←  Health Score · Pulse 5           │
├─────────────────────────────────────┤
│            ┌───────┐                │
│            │  86   │  Goed          │
│            └───────┘                │
│ 🔋 Batterij      78%   ▓▓▓▓▓▓▓░░    │
│ 📡 Sensoren      OK    ▓▓▓▓▓▓▓▓▓    │
│ ⬆ Software      v3.2  ▓▓▓▓▓▓░░░     │
│                                     │
│ Voorspelling                        │
│ Batterij is naar verwachting over   │
│ ca. 9 maanden aan vervanging toe.   │
│ (zekerheid: gemiddeld)              │
│                                     │
│ Tips om langer mee te gaan          │
│ • Laad op tussen 20% en 80%         │
│ • Update naar v3.3                  │
│ [ Alle tips ]                       │
│                                     │
│ 🌱 Jouw impact: 1,2 kg CO₂ bespaard │
│ Badge Duurzame Wearable Expert: 1/3 │
│                                     │
│ [ Repareren ]                       │
│ [ Inruilen / refurbish ]            │
└─────────────────────────────────────┘
```

### WF-7: Winkel en afrekenen (US-10, US-17)

```text
┌─────────────────────────────────────┐
│ ←  Sportband Flex (Pulse 5)         │
├─────────────────────────────────────┤
│ [          afbeelding              ]│
│ €29,95   ✔ Op voorraad (ERP)        │
│ Kleur: (•)Zwart ( )Blauw ( )Groen   │
│ Aanbevolen omdat je Pulse 5 gebruikt│
│ en veel sport.                      │
│                                     │
│ [ In winkelmand ]                   │
└─────────────────────────────────────┘
          │
          ▼
┌─────────────────────────────────────┐
│ ←  Afrekenen                        │
│ 1× Sportband Flex            €29,95 │
│ Verzending                    €0,00 │
│ Totaal                       €29,95 │
│ Betaalmethode: [ iDEAL ▼ ]          │
│ [ Betalen ]                         │
└─────────────────────────────────────┘
```

### WF-8: Privacy-instellingen (US-24)

```text
┌─────────────────────────────────────┐
│ ←  Privacy                          │
├─────────────────────────────────────┤
│ Jij bepaalt wat we gebruiken        │
│                                     │
│ Personalisatie         [ ○──── ]    │
│ Geanonimiseerde analyse[ ○──── ]    │
│ Marketing              [ ○──── ]    │
│ Delen in community     [ ○──── ]    │
│ Koppeling gezondheids- [ ○──── ]    │
│ platformen                          │
│                                     │
│ [ Mijn gegevens bekijken ]          │
│ [ Gegevens exporteren ]             │
│ [ Account verwijderen ]             │
│ Privacybeleid (versie 1.0) ▸        │
└─────────────────────────────────────┘
```

### WF-9: Inloggen met tweefactorauthenticatie (US-23)

```text
┌─────────────────────────────────────┐
│            Times Square             │
├─────────────────────────────────────┤
│ Welkom terug                        │
│                                     │
│ E-mailadres                         │
│ [ sanne@example.com              ]  │
│ Wachtwoord                          │
│ [ ********                  [o]  ]  │
│                                     │
│ [ Inloggen ]                        │
│ [ Inloggen met Face ID ]            │
│ Wachtwoord vergeten?                │
│ Nog geen account? [ Registreren ]   │
└─────────────────────────────────────┘
          │ (na inloggen)
          ▼
┌─────────────────────────────────────┐
│ ←  Verificatie                      │
├─────────────────────────────────────┤
│ Voer de 6-cijferige code in van je  │
│ authenticator-app.                  │
│                                     │
│   [4] [8] [1] [ ] [ ] [ ]           │
│                                     │
│ Code niet ontvangen? [ Opnieuw ]    │
│ Na 5 foute pogingen wordt je        │
│ account tijdelijk geblokkeerd.      │
│                                     │
│ [ Bevestigen ]                      │
└─────────────────────────────────────┘
```

### WF-10: Meldingen (US-06, US-07, US-36)

```text
┌─────────────────────────────────────┐
│ ←  Meldingen            [Voorkeuren]│
├─────────────────────────────────────┤
│ Vandaag                             │
│ ┌─────────────────────────────────┐ │
│ │ ! Belangrijke beveiligingsupdate│ │
│ │   Pulse 5: versie 3.3 beschik-  │ │
│ │   baar.            [ Uitleg ▸ ] │ │
│ └─────────────────────────────────┘ │
│ ┌─────────────────────────────────┐ │
│ │ Batterij Fit Band 2 op 71%      │ │
│ │ Tijd voor vervanging.           │ │
│ │ [ Reparatie plannen ] [ Bestel ]│ │
│ └─────────────────────────────────┘ │
│ Eerder                              │
│ ┌─────────────────────────────────┐ │
│ │ Nieuw: Sport Pro 2 binnenkort   │ │
│ │ [ Vroege toegang aanvragen ]    │ │
│ └─────────────────────────────────┘ │
└─────────────────────────────────────┘
```

### WF-11: Handleidingen en zoeken (US-08, US-09, US-35)

```text
┌─────────────────────────────────────┐
│ ←  Handleidingen                    │
├─────────────────────────────────────┤
│ Apparaat: [ Times Square Pulse 5 v ]│
│ [ batterij laadt niet        Zoek ] │
│                                     │
│ Resultaten (3)                      │
│ ┌─────────────────────────────────┐ │
│ │ > Video: Batterij optimaal laden│ │
│ │   2:40 - ondertiteling NL       │ │
│ ├─────────────────────────────────┤ │
│ │ # Handleiding: Batterijbeheer   │ │
│ ├─────────────────────────────────┤ │
│ │ # Tutorial: Opnieuw koppelen    │ │
│ └─────────────────────────────────┘ │
│                                     │
│ Niet gevonden?                      │
│ [ Vraag de assistent ]              │
│ [ Veelgestelde vragen ]             │
│ Offline beschikbaar: 2 handleidingen│
└─────────────────────────────────────┘
```

### WF-12: Instellingen, taal en toegankelijkheid (US-27, US-28, US-39)

```text
┌─────────────────────────────────────┐
│ ←  Instellingen                     │
├─────────────────────────────────────┤
│ Taal            [ Nederlands     v ]│
│ Regio           [ Nederland      v ]│
│ Thema   (•) Systeem ( ) Licht       │
│         ( ) Donker                  │
│                                     │
│ Toegankelijkheid                    │
│ Lettergrootte   [ A- --o------ A+ ] │
│ Hoog contrast   [ o---- ]           │
│ Ondertiteling   [ ----o ] altijd aan│
│                                     │
│ Notificaties                        │
│ Software-updates         [ ----o ]  │
│ Batterijstatus           [ ----o ]  │
│ Promoties                [ o---- ]  │
│ Niet storen    [ 22:00 - 07:00 ]    │
│                                     │
│ Account en privacy               >  │
└─────────────────────────────────────┘
```

### Koppeling wireframes en user stories

| Wireframe | User stories |
|---|---|
| WF-1 Dashboard | US-04, US-05, US-29 |
| WF-2 Registreren | US-01, US-02, US-03 |
| WF-3 Probleem melden | US-12, US-13 |
| WF-4 Status volgen | US-14 |
| WF-5 Chatbot | US-15, US-16 |
| WF-6 Health Score / Lifecycle Coach | US-29, US-30, US-31 |
| WF-7 Winkel en afrekenen | US-10, US-17 |
| WF-8 Privacy | US-24 |
| WF-9 Inloggen en 2FA | US-23 |
| WF-10 Meldingen | US-06, US-07, US-36 |
| WF-11 Handleidingen en zoeken | US-08, US-09, US-35 |
| WF-12 Instellingen, taal, toegankelijkheid | US-27, US-28, US-39 |


---

← [Definition of Ready en Definition of Done](08-definition-of-ready-done.md) · [Overzicht](../README.md)
