# User stories

## Uitgangspunten

- **Schrijfwijze:** *Als [actor] wil ik [functie], zodat [doel].*
- **Inschatting:** story points (Fibonacci: 1, 2, 3, 5, 8, 13). Dit is een eerste inschatting en wordt bijgesteld tijdens refinement met het ontwikkelteam (bijvoorbeeld Planning Poker).
- **Prioriteit:** MoSCoW (**M**ust, **S**hould, **C**ould, **W**on't have now).
- **Acceptatiecriteria:** Gegeven/Wanneer/Dan (Given/When/Then).
- Epics zijn gekoppeld aan de knelpunten in de [procesanalyse](04-bedrijfsprocesanalyse.md#knelpunten-en-gap-analyse).

## Epics

| Epic | Naam | Knelpunt |
|---|---|---|
| E1 | Registratie van apparaten | K1 |
| E2 | Persoonlijk dashboard | K1 |
| E3 | Notificaties | K2 |
| E4 | Kennisbibliotheek, helpsectie en contentbeheer | K3 |
| E5 | Bestellen via ERP | K4 |
| E6 | Garantie, reparatie en support | K5 |
| E7 | AI-chatbot en live support | K6 |
| E8 | Personalisatie, aanbod en campagnes | K7 |
| E9 | Community en gamification | K8 |
| E10 | Winkelzoeker en evenementen | — |
| E11 | Account, beveiliging en privacy | K9 |
| E12 | Integraties en data | K7, K11 |
| E13 | Instellingen, taal en toegankelijkheid | — |
| E14 | **Wearable Lifecycle Coach** (unieke functionaliteit) | K2, K10 |
| E15 | Zakelijke klant (beheer) | — |
| E16 | Beheer en monitoring | — |

---

## Overzicht

| ID | Epic | User story (kort) | Prio | SP |
|---|---|---|---|---|
| US-01 | E1 | Apparaat registreren via QR-code | M | 5 |
| US-02 | E1 | Apparaat koppelen via Bluetooth/NFC | S | 8 |
| US-03 | E1 | Apparaat handmatig registreren | M | 3 |
| US-04 | E2 | Dashboard met apparaatoverzicht | M | 8 |
| US-05 | E2 | Apparaatdetails bekijken | M | 5 |
| US-06 | E3 | Notificatie bij software-update en veiligheidsupdate | M | 5 |
| US-07 | E3 | Notificatie bij onderhoud en batterijvervanging | S | 3 |
| US-08 | E4 | Handleidingen en tutorials per apparaat | M | 5 |
| US-09 | E4 | Zoekfunctie in kennisbibliotheek | M | 5 |
| US-10 | E5 | Accessoires en onderdelen bestellen | M | 13 |
| US-11 | E5 | Bestelling volgen | S | 5 |
| US-12 | E6 | Probleem melden met bijlagen | M | 8 |
| US-13 | E6 | Automatische probleemherkenning en diagnose | S | 13 |
| US-14 | E6 | Status van reparatie/supportverzoek volgen | M | 8 |
| US-15 | E7 | AI-chatbot (24/7) | M | 13 |
| US-16 | E7 | Live chat en terugbelverzoek | S | 8 |
| US-17 | E8 | Gepersonaliseerde aanbevelingen | S | 8 |
| US-18 | E8 | Aanbevelingsvoorkeuren instellen | S | 3 |
| US-19 | E9 | Community: delen en vragen stellen | C | 13 |
| US-20 | E9 | Gamification: badges en punten | C | 8 |
| US-21 | E10 | Winkel- en servicepuntzoeker | S | 8 |
| US-22 | E10 | Aanmelden voor evenementen | C | 5 |
| US-23 | E11 | Inloggen met tweefactorauthenticatie | M | 5 |
| US-24 | E11 | Privacy-instellingen en toestemming | M | 8 |
| US-25 | E12 | Synchronisatie met Apple Health/Health Connect/Strava | S | 13 |
| US-26 | E12 | Geanonimiseerde data naar BI | S | 8 |
| US-27 | E13 | Meertaligheid en toegankelijkheid | M | 8 |
| US-28 | E13 | Notificatievoorkeuren en niet-storen | S | 3 |
| US-29 | E14 | Device Health Score | M | 8 |
| US-30 | E14 | Voorspellend onderhoud en levensduurtips | S | 13 |
| US-31 | E14 | Inruil, refurbish en duurzaamheidsimpact | C | 8 |
| US-32 | E15 | Apparatenpark beheren als zakelijke klant | S | 13 |
| US-33 | E6 | Service- en reparatiemedewerker werken tickets bij met volledige context | S | 8 |
| US-34 | E9 | Content- en communitybeheerder modereert content | C | 5 |
| US-35 | E4 | Helpsectie met FAQ, stappenplannen en contact | S | 5 |
| US-36 | E8 | Productnieuws, vroege toegang en aankomende functies | S | 8 |
| US-37 | E4 | Contentbeheerder beheert handleidingen en FAQ's | S | 8 |
| US-38 | E8 | Marketing beheert aanbiedingen en campagnes | S | 8 |
| US-39 | E13 | Persoonlijke instellingen (thema, lay-out, account) | C | 3 |
| US-40 | E16 | Systeembeheer en monitoring | C | 5 |

Totaal: **40 stories, 297 SP**. Must-haves: 15 stories (107 SP).

---

## Uitwerking per epic

### E1: Registratie van apparaten

#### US-01: Apparaat registreren via QR-code (M, 5 SP)
**Als** klant **wil ik** mijn apparaat registreren door de QR-code op de verpakking te scannen, **zodat** ik snel toegang heb tot mijn apparaat en garantie.

**Acceptatiecriteria**
- Gegeven dat ik ben ingelogd, wanneer ik een geldige QR-code scan, dan wordt het apparaat (model, serienummer, aankoopdatum, garantie) uit het ERP opgehaald en aan mijn account gekoppeld.
- Gegeven een ongeldige of reeds geregistreerde code, dan zie ik een duidelijke foutmelding met een vervolgstap (handmatig invoeren of contact).
- Gegeven dat ik geen cameratoegang heb gegeven, dan wordt om toestemming gevraagd en is handmatige invoer beschikbaar.

#### US-02: Apparaat koppelen via Bluetooth of NFC (S, 8 SP)
**Als** klant **wil ik** mijn apparaat via Bluetooth of NFC koppelen, **zodat** de app automatisch status en serienummer uitleest.

**Acceptatiecriteria**
- Gegeven dat Bluetooth/NFC aan staat, wanneer ik een apparaat in de buurt selecteer of tik, dan wordt het gekoppeld en worden serienummer, softwareversie en batterijstatus uitgelezen.
- Gegeven dat de koppeling mislukt, dan zie ik een foutmelding met stappen om het opnieuw te proberen.
- Gegeven een succesvolle koppeling, dan wordt de apparaatstatus minimaal één keer per dag gesynchroniseerd.

#### US-03: Apparaat handmatig registreren (M, 3 SP)
**Als** klant **wil ik** handmatig een serienummer of aankoopbewijs invoeren of uploaden, **zodat** ik ook zonder QR-code of Bluetooth kan registreren.

**Acceptatiecriteria**
- Gegeven een geldig serienummer, dan wordt het apparaat gevalideerd tegen het ERP en gekoppeld.
- Gegeven een geüpload aankoopbewijs (foto of pdf, max. 10 MB), dan wordt de garantieperiode bepaald op basis van de aankoopdatum.
- Gegeven een onbekend serienummer, dan krijg ik een melding en de optie om contact op te nemen.

### E2: Persoonlijk dashboard

#### US-04: Dashboard met apparaatoverzicht (M, 8 SP)
**Als** klant **wil ik** een dashboard met al mijn geregistreerde apparaten, **zodat** ik in één oogopslag zie hoe het ervoor staat.

**Acceptatiecriteria**
- Gegeven geregistreerde apparaten, dan toont het dashboard per apparaat: naam, afbeelding, garantietermijn, batterijstatus, softwareversie en een eventuele waarschuwing.
- Gegeven geen apparaten, dan zie ik een lege staat met een knop "Apparaat toevoegen".
- Het dashboard laadt binnen 2 seconden bij een normale 4G-verbinding.

#### US-05: Apparaatdetails bekijken (M, 5 SP)
**Als** klant **wil ik** details van een apparaat zien, **zodat** ik specificaties, aankoopgegevens en gekoppelde accessoires kan raadplegen.

**Acceptatiecriteria**
- Gegeven een apparaat, dan zie ik technische specificaties, aankoopdatum, garantie, serienummer, softwareversie en gekoppelde accessoires.
- Vanuit de details kan ik direct naar handleidingen, probleem melden of accessoires bestellen.

### E3: Notificaties

#### US-06: Notificatie bij software- en veiligheidsupdates (M, 5 SP)
**Als** klant **wil ik** een melding wanneer er een software-update of belangrijke beveiligingsupdate is, **zodat** mijn apparaat veilig en actueel blijft.

**Acceptatiecriteria**
- Gegeven een nieuwe firmwareversie voor mijn model, dan ontvang ik een push met een korte beschrijving en een link naar de update-uitleg.
- Gegeven een beveiligingsupdate, dan wordt deze gemarkeerd als "belangrijk".
- Gegeven dat ik notificaties heb uitgezet voor dit type, dan ontvang ik geen push, maar zie ik wel een badge in de app (behalve bij kritieke beveiligingsupdates).

#### US-07: Notificatie bij onderhoud en batterijvervanging (S, 3 SP)
**Als** klant **wil ik** gewaarschuwd worden als onderhoud of een batterijvervanging nodig is, **zodat** ik problemen voorkom.

**Acceptatiecriteria**
- Gegeven een batterijgezondheid onder de drempel (bijvoorbeeld 80%), dan ontvang ik een melding met de optie tot afspraak of bestelling.
- Elke melding bevat een directe actie (plan reparatie, bestel onderdeel).

### E4: Kennisbibliotheek en zoeken

#### US-08: Handleidingen en tutorials per apparaat (M, 5 SP)
**Als** klant **wil ik** handleidingen, tutorials en video's voor mijn specifieke apparaat, **zodat** ik het optimaal kan gebruiken.

**Acceptatiecriteria**
- Gegeven een apparaat, dan zie ik alleen content voor dat model in mijn taal (terugval: Engels).
- Alle video's hebben ondertiteling.
- Gegeven een offline situatie, dan zijn eerder bekeken handleidingen beschikbaar.

#### US-09: Zoeken in de kennisbibliotheek (M, 5 SP)
**Als** klant **wil ik** zoeken op een trefwoord, **zodat** ik snel antwoord vind op vragen over functies, instellingen of compatibiliteit.

**Acceptatiecriteria**
- Gegeven een zoekterm, dan zie ik binnen 1 seconde relevante resultaten gerangschikt op relevantie en op mijn apparaat gefilterd.
- Gegeven geen resultaat, dan zie ik suggesties en de optie om de chatbot te starten.
- Gegeven een typefout, dan werkt de zoekfunctie nog steeds (fuzzy search).

#### US-35: Helpsectie met FAQ, stappenplannen en contact (S, 5 SP)
**Als** klant **wil ik** een helpsectie met veelgestelde vragen, stapsgewijze handleidingen en contactmogelijkheden, **zodat** ik zelf een oplossing vind voordat ik contact opneem.

**Acceptatiecriteria**
- Gegeven de helpsectie, dan zie ik FAQ's en stappenplannen voor configuratie, synchronisatie, software-updates en probleemoplossing, gegroepeerd per onderwerp en in mijn taal.
- Gegeven dat ik het antwoord niet vind, dan zie ik direct de contactopties: chatbot, live chat, terugbellen en probleem melden.
- Ik kan een artikel als nuttig of niet nuttig beoordelen.

#### US-37: Contentbeheerder beheert handleidingen en FAQ's (S, 8 SP)
**Als** content- en communitybeheerder **wil ik** handleidingen, tutorials, video's en FAQ's aanmaken, vertalen en publiceren, **zodat** de kennisbibliotheek actueel en meertalig blijft.

**Acceptatiecriteria**
- Ik kan content aan één of meer modellen koppelen, per taal (NL, EN, FR, DE) publiceren en een versie bijwerken of intrekken.
- Gegeven een nieuwe firmwareversie, dan krijg ik een signaal dat de gerelateerde content gecontroleerd moet worden.
- Een video kan alleen worden gepubliceerd met ondertiteling.
- Gepubliceerde wijzigingen zijn binnen 5 minuten zichtbaar in de app.

### E5: Bestellen via ERP

#### US-10: Accessoires en onderdelen bestellen (M, 13 SP)
**Als** klant **wil ik** accessoires, onderdelen of nieuwe apparaten direct in de app bestellen, **zodat** ik geen externe webshop nodig heb.

**Acceptatiecriteria**
- Gegeven een product, dan wordt de actuele voorraad en prijs uit het ERP getoond, voor mijn regio.
- Gegeven een bestelling, dan kan ik afrekenen (iDEAL, creditcard, Apple/Google Pay) en ontvang ik een bevestiging (push en e-mail).
- Gegeven een uitverkocht product, dan kan ik een melding instellen voor als het weer leverbaar is.
- Gegeven een mislukte betaling, dan blijft mijn winkelmand bewaard.

#### US-11: Bestelling volgen (S, 5 SP)
**Als** klant **wil ik** de status van mijn bestelling volgen, **zodat** ik weet wanneer ik mijn pakket ontvang.

**Acceptatiecriteria**
- Gegeven een bestelling, dan zie ik de status (ontvangen, verzonden, geleverd) uit het ERP en een track-and-trace-link.
- Bij iedere statuswijziging ontvang ik een notificatie.

### E6: Garantie, reparatie en support

#### US-12: Probleem melden met bijlagen (M, 8 SP)
**Als** klant **wil ik** een garantieaanvraag, reparatieverzoek of technisch probleem melden met foto's, video's of logbestanden, **zodat** de servicemedewerker direct alle informatie heeft.

**Acceptatiecriteria**
- Gegeven een geregistreerd apparaat, dan zijn apparaat, serienummer en garantiestatus automatisch ingevuld in het formulier.
- Ik kan minimaal 5 bijlagen toevoegen (foto, video tot 100 MB, logbestand, screenshot).
- Na verzending ontvang ik een ticketnummer en bevestiging; het ticket staat in ERP/CRM.
- Gegeven dat het apparaat buiten garantie is, dan zie ik de verwachte kosten voordat ik verstuur.

#### US-13: Automatische probleemherkenning en diagnose (S, 13 SP)
**Als** klant **wil ik** dat de app veelvoorkomende problemen herkent en direct oplossingen biedt, **zodat** ik mogelijk geen reparatie nodig heb.

**Acceptatiecriteria**
- Gegeven een gekozen probleemtype (batterij, verbinding, sensor, synchronisatie), dan voert de app waar mogelijk diagnostische controles uit en toont het resultaat.
- Gegeven een herkend probleem, dan krijg ik stapsgewijze oplossingen.
- Gegeven dat het probleem niet is opgelost, dan wordt het formulier (US-12) vooraf ingevuld met de diagnoseresultaten.

#### US-14: Status van reparatie of supportverzoek volgen (M, 8 SP)
**Als** klant **wil ik** de voortgang van mijn reparatie- of supportverzoek volgen, **zodat** ik niet hoef te bellen voor de status.

**Acceptatiecriteria**
- Gegeven een ticket, dan zie ik de stappen: ontvangen, beoordeling, reparatie, verzending, afgerond.
- Bij iedere statuswijziging krijg ik een notificatie.
- Ik zie de verwachte afrondingsdatum en kan berichten toevoegen.

#### US-33: Service- en reparatiemedewerker werken tickets bij met volledige context (S, 8 SP)
**Als** servicemedewerker of reparatiemedewerker **wil ik** bij een ticket alle apparaat-, garantie-, diagnose- en klantgegevens zien en de status kunnen bijwerken, **zodat** ik de klant niet opnieuw hoef te bevragen en de klant automatisch op de hoogte blijft.

**Acceptatiecriteria**
- Gegeven een ticket, dan toont de CRM-weergave apparaat, garantie, bijlagen, diagnoseresultaten en eerdere contacten.
- Een servicemedewerker kan de status bijwerken en een toelichting toevoegen; de klant ontvangt automatisch een notificatie.
- Een reparatiemedewerker kan de reparatiestatus bijwerken (beoordeling, reparatie, verzending, afgerond); de wijziging wordt vastgelegd in het ERP en is binnen 1 minuut zichtbaar in de app van de klant.

### E7: AI-chatbot en live support

#### US-15: AI-chatbot 24/7 (M, 13 SP)
**Als** klant **wil ik** op elk moment vragen stellen aan een chatbot, **zodat** ik direct antwoord krijg over producten, instellingen, bestellingen, reparatie en garantie.

**Acceptatiecriteria**
- Gegeven een vraag, dan antwoordt de bot binnen 5 seconden in mijn taal, op basis van de kennisbibliotheek en mijn CRM-/apparaatgegevens (gepersonaliseerd).
- Gegeven dat de bot geen betrouwbaar antwoord heeft, dan biedt hij live chat, terugbellen of een ticket aan.
- De bot vermeldt dat het een AI is, deelt geen gegevens van andere klanten en vraagt geen onnodige persoonsgegevens.
- Klanten kunnen een antwoord als nuttig of niet nuttig beoordelen.

#### US-16: Live chat en terugbelverzoek (S, 8 SP)
**Als** klant **wil ik** tijdens openingstijden live chatten met een medewerker of een terugbelverzoek doen, **zodat** ik bij complexe vragen persoonlijk geholpen word.

**Acceptatiecriteria**
- Gegeven openingstijden, dan kan ik een live chat starten met overdracht van de chatbotconversatie.
- Gegeven buiten openingstijden, dan zie ik de openingstijden en kan ik een terugbelmoment kiezen.
- Gegeven een terugbelverzoek, dan ontvang ik een bevestiging en een herinnering.

### E8: Personalisatie en aanbevelingen

#### US-17: Gepersonaliseerde aanbevelingen (S, 8 SP)
**Als** klant **wil ik** aanbevelingen voor accessoires, wearables en diensten die bij mij passen, **zodat** ik relevante producten ontdek.

**Acceptatiecriteria**
- Gegeven mijn apparaten, gebruik en voorkeuren, dan zie ik een persoonlijke lijst met aanbevelingen en exclusieve aanbiedingen voor app-gebruikers.
- Gegeven dat ik personalisatie heb uitgeschakeld (US-24), dan zie ik alleen algemene aanbiedingen.
- Ik zie waarom iets wordt aanbevolen ("omdat je … hebt").

#### US-18: Aanbevelingsvoorkeuren instellen (S, 3 SP)
**Als** klant **wil ik** aangeven welke categorieën ik wil zien (sport, gezondheid, lifestyle, zakelijk, outdoor), **zodat** de aanbevelingen relevant zijn.

**Acceptatiecriteria**
- Ik kan één of meer categorieën aan- of uitzetten; wijzigingen werken direct door in de aanbevelingen.

#### US-36: Productnieuws, vroege toegang en aankomende functies (S, 8 SP)
**Als** klant **wil ik** op de hoogte worden gebracht van nieuwe accessoires, premium functies, wearables en aankomende softwarefuncties, en vroeg toegang kunnen krijgen tot lanceringen, **zodat** ik als eerste profiteer van nieuwe mogelijkheden.

**Acceptatiecriteria**
- Gegeven een aankondiging die past bij mijn apparaten en voorkeuren (US-18), dan ontvang ik een melding met uitleg over functionaliteit, technische verbeteringen, compatibiliteit en prestaties.
- Gegeven een aankomende lancering, dan zie ik in de app een sectie "Binnenkort" en kan ik vroege toegang aanvragen of een herinnering instellen.
- Gegeven dat ik promotionele meldingen heb uitgezet (US-28), dan ontvang ik geen push, maar zie ik het nieuws wel in de app.
- Elk bericht vermeldt of het product compatibel is met mijn apparaten.

#### US-38: Marketing beheert aanbiedingen en campagnes (S, 8 SP)
**Als** marketing- en salesmedewerker **wil ik** exclusieve aanbiedingen en pushcampagnes aanmaken per segment en regio, **zodat** gepersonaliseerde promoties de juiste klanten bereiken.

**Acceptatiecriteria**
- Ik kan een aanbieding instellen met periode, korting, producten (uit het ERP), regio en doelgroep (op basis van voorkeuren en toestemming).
- Alleen klanten die toestemming voor marketing hebben gegeven (US-24) ontvangen de campagne.
- Ik kan een aanbieding markeren als "vroege toegang" voor een lancering (US-36).
- Ik zie per campagne bereik, kliks en conversie via de BI-koppeling.

### E9: Community en gamification

#### US-19: Community (C, 13 SP)
**Als** klant **wil ik** trainingsresultaten delen, tips uitwisselen, vragen stellen en stemmen op nieuwe functies, **zodat** ik me verbonden voel met andere gebruikers.

**Acceptatiecriteria**
- Ik kan berichten plaatsen, reageren en stemmen op functie-ideeën.
- Ik kan berichten melden; gemelde berichten komen bij de communitybeheerder.
- Delen van gezondheids- of sportdata gebeurt alleen met mijn expliciete toestemming per bericht.

#### US-20: Gamification (C, 8 SP)
**Als** klant **wil ik** badges, punten en maandelijkse uitdagingen, **zodat** ik gemotiveerd blijf om de app en mijn apparaat actief te gebruiken.

**Acceptatiecriteria**
- Gegeven een behaalde mijlpaal, dan ontvang ik een badge (bijvoorbeeld "Fitness Champion", "Health Explorer", "Wearable Expert") en punten.
- Ik zie een maandelijkse uitdaging en een ranglijst waaraan ik optioneel kan meedoen.

#### US-34: Communitybeheerder modereert content (C, 5 SP)
**Als** communitybeheerder **wil ik** gemelde berichten beoordelen en verwijderen, **zodat** de community veilig blijft.

**Acceptatiecriteria**
- Ik zie een lijst met gemelde berichten, kan deze verbergen of verwijderen en de gebruiker waarschuwen of blokkeren.

### E10: Winkelzoeker en evenementen

#### US-21: Winkel- en servicepuntzoeker (S, 8 SP)
**Als** klant **wil ik** winkels, reparatiecentra en servicepartners in de buurt vinden, **zodat** ik snel terecht kan voor hulp of aankoop.

**Acceptatiecriteria**
- Gegeven locatietoestemming, dan zie ik de dichtstbijzijnde locaties op een kaart en in een lijst, met openingstijden, contactgegevens en route.
- Gegeven geen locatietoestemming, dan kan ik zoeken op plaats of postcode.
- Ik kan filteren op type (winkel, reparatie, servicepartner).

#### US-22: Aanmelden voor evenementen (C, 5 SP)
**Als** klant **wil ik** mij aanmelden voor demonstraties, webinars, trainingssessies en workshops, **zodat** ik meer uit mijn apparaat haal.

**Acceptatiecriteria**
- Ik kan me aanmelden/afmelden en een evenement aan mijn agenda toevoegen.
- Ik ontvang automatisch herinneringen en updates.
- Evenementen zijn per regio gefilterd.

### E11: Account, beveiliging en privacy

#### US-23: Inloggen met tweefactorauthenticatie (M, 5 SP)
**Als** klant **wil ik** veilig inloggen met 2FA, **zodat** mijn gegevens beschermd zijn.

**Acceptatiecriteria**
- Ik kan een account aanmaken en inloggen met e-mail en wachtwoord plus een tweede factor (authenticator-app of sms/e-mail), of biometrisch.
- Na 5 mislukte pogingen wordt het account tijdelijk geblokkeerd.
- Alle gegevensoverdracht verloopt versleuteld.

#### US-24: Privacy-instellingen en toestemming (M, 8 SP)
**Als** klant **wil ik** bepalen welke gegevens worden verzameld en hoe ze worden gebruikt, **zodat** ik de controle houd over mijn privacy.

**Acceptatiecriteria**
- Bij eerste gebruik geef ik per doel (personalisatie, analyse, marketing, community) apart toestemming; niets staat vooraf aangevinkt.
- Ik kan toestemming altijd intrekken, mijn gegevens inzien, exporteren en mijn account laten verwijderen (AVG).
- Wijzigingen in het privacybeleid worden gemeld en vereisen opnieuw akkoord.
- Verzoeken tot inzage, export of verwijdering worden binnen 30 dagen afgehandeld en zijn zichtbaar in een overzicht voor de Functionaris Gegevensbescherming.

### E12: Integraties en data

#### US-25: Synchronisatie met Apple Health, Health Connect en Strava (S, 13 SP)
**Als** klant **wil ik** mijn gezondheids- en sportdata synchroniseren, **zodat** ik mijn gegevens op één plek heb.

**Acceptatiecriteria**
- Ik kan per platform een koppeling maken en weer verbreken; er wordt pas data gesynchroniseerd na mijn toestemming.
- Ik bepaal per datatype (stappen, hartslag, trainingen) wat wordt gedeeld.
- Gegeven een mislukte synchronisatie, dan zie ik een foutmelding en wordt automatisch opnieuw geprobeerd.

#### US-26: Geanonimiseerde data naar BI (S, 8 SP)
**Als** product- en kwaliteitsanalist **wil ik** geanonimiseerde gebruiksdata in de BI-tool, **zodat** ik trends in gebruik, batterijprestaties en feedback kan analyseren.

**Acceptatiecriteria**
- Alleen gebruikers met toestemming leveren data; gegevens zijn niet herleidbaar tot personen.
- Gegevens zijn dagelijks beschikbaar in de BI-tool, minimaal over: gebruik functies, batterijprestaties, tevredenheid en foutmeldingen.

### E13: Instellingen, taal en toegankelijkheid

#### US-27: Meertaligheid en toegankelijkheid (M, 8 SP)
**Als** klant **wil ik** de app in mijn taal en met toegankelijkheidsopties gebruiken, **zodat** iedereen de app kan gebruiken.

**Acceptatiecriteria**
- De app is beschikbaar in Nederlands, Engels, Frans en Duits; content en aanbod worden per regio gelokaliseerd.
- Schermlezers (VoiceOver/TalkBack), aanpasbare lettergrootte, contrastinstelling en ondertiteling werken in alle schermen en video's.
- De app voldoet aan WCAG 2.2 niveau AA.

#### US-28: Notificatievoorkeuren en niet-storen (S, 3 SP)
**Als** klant **wil ik** per type notificatie bepalen of ik die wil ontvangen en niet-storen-periodes instellen, **zodat** ik niet onnodig word gestoord.

**Acceptatiecriteria**
- Ik kan aan/uit zetten per type: software-updates, gezondheidswaarschuwingen, batterijstatus, trainingsdoelen, promoties, community, evenementen.
- Tijdens een niet-storen-periode worden meldingen niet getoond (behalve kritieke beveiligingsmeldingen, als dit zo is ingesteld).

#### US-39: Persoonlijke instellingen (C, 3 SP)
**Als** klant **wil ik** thema, lay-out en accountgegevens beheren, **zodat** de app bij mij past.

**Acceptatiecriteria**
- Ik kan kiezen tussen een licht, donker of systeemthema en de volgorde van onderdelen op mijn dashboard aanpassen.
- Ik kan mijn naam, e-mailadres, wachtwoord en taal wijzigen; een nieuw e-mailadres moet ik eerst bevestigen.
- Mijn instellingen blijven bewaard na uitloggen en zijn ook zichtbaar op een ander toestel.

### E14: Wearable Lifecycle Coach (unieke functionaliteit)

#### US-29: Device Health Score (M, 8 SP)
**Als** klant **wil ik** een score zien die aangeeft hoe gezond mijn apparaat is, **zodat** ik weet of actie nodig is.

**Acceptatiecriteria**
- Gegeven een gekoppeld apparaat, dan toont de app een score (0-100) op basis van batterijgezondheid, sensorstatus, softwareversie en gebruik.
- Ik zie wat de score beïnvloedt en wat ik kan doen om de score te verbeteren.
- Gegeven een score onder de drempel, dan wordt een melding en een actie (tip, reparatie, bestelling) voorgesteld.
- De score wordt dagelijks bijgewerkt.

#### US-30: Voorspellend onderhoud en levensduurtips (S, 13 SP)
**Als** klant **wil ik** weten wanneer mijn batterij of onderdeel waarschijnlijk vervangen moet worden en hoe ik de levensduur kan verlengen, **zodat** ik onverwachte uitval voorkom en minder snel vervang.

**Acceptatiecriteria**
- Gegeven voldoende historische data, dan toont de app een voorspelling ("batterij naar verwachting over ca. X maanden aan vervanging toe") met een betrouwbaarheidsindicatie.
- De app geeft gepersonaliseerde tips (bijvoorbeeld laadgewoonten) en meet het effect.
- Een voorspelling leidt tot een melding met directe actie (afspraak of bestellen).

#### US-31: Inruil, refurbish en duurzaamheidsimpact (C, 8 SP)
**Als** klant **wil ik** mijn oude apparaat kunnen laten repareren, inruilen of refurbishen en zien wat ik bespaar, **zodat** ik duurzamere keuzes maak.

**Acceptatiecriteria**
- Gegeven een apparaat, dan zie ik een indicatieve inruilwaarde of reparatieoptie via het ERP.
- Het dashboard toont mijn impact (bespaarde CO₂ en e-waste) en kent een badge "Duurzame Wearable Expert" toe.
- De berekeningsmethode is uitlegbaar (informatie-pagina).

### E15: Zakelijke klant

#### US-32: Apparatenpark beheren (S, 13 SP)
**Als** zakelijke klant **wil ik** meerdere apparaten, contracten, licenties en leveringen beheren, **zodat** ik overzicht heb over het apparatenpark van mijn organisatie.

**Acceptatiecriteria**
- Ik zie alle apparaten van de organisatie met status, contract en licentie, en kan gebruikers (rollen) beheren.
- Ik ontvang aanvullende meldingen over contracten, voorraadbeschikbaarheid, licenties en leveringstrajecten.
- Ik kan nieuwe apparaten en onderdelen bestellen voor het hele park.

### E16: Beheer en monitoring

#### US-40: Systeembeheer en monitoring (C, 5 SP)
**Als** systeembeheerder **wil ik** gebruikers, rollen en de status van de app en haar koppelingen beheren en bewaken, **zodat** de app beschikbaar en veilig blijft.

**Acceptatiecriteria**
- Ik kan rollen toewijzen: klant, zakelijk beheerder, servicemedewerker, reparatiemedewerker, content- en communitybeheerder, marketing en analist.
- Ik zie beschikbaarheid en foutpercentage per koppeling (ERP, CRM, BI, gezondheidsplatformen).
- Bij uitval of een foutpercentage boven de drempel ontvang ik direct een waarschuwing.
- Beheeracties worden vastgelegd in een auditlog.

---

## Won't have (nu niet)

De casus noemt deze onderwerpen als *toekomstige* functionaliteit. Ze vallen buiten de eerste release; de modulaire architectuur (NFR-08) maakt ze later mogelijk.

| Onderwerp | Toelichting |
|---|---|
| AR-productdemonstraties | Producten in augmented reality bekijken en uitproberen |
| Uitgebreide AI-coaching | Persoonlijk trainings- en gezondheidsadvies. In de eerste release alleen de Lifecycle Coach voor het apparaat zelf (E14). |
| Digitale identiteiten | Bijvoorbeeld een digitale garantiepas of eigendomsbewijs |
| Uitgebreide loyaliteitsprogramma's | Voorbij de badges, punten en uitdagingen van US-20 |

## Dekking van de casus

Hieronder staat waar elk onderdeel van de casus terugkomt in de user stories of niet-functionele eisen.

| Onderdeel van de casus | Terug te vinden in |
|---|---|
| Apparaten registreren via QR-code, Bluetooth/NFC of handmatig (serienummer, aankoopbewijs) | US-01, US-02, US-03 |
| Persoonlijk dashboard met aankoopdatum, garantie, batterij, software, specificaties en accessoires | US-04, US-05 |
| Notificaties bij updates, onderhoud, batterijvervanging en veiligheidsupdates | US-06, US-07 |
| Handleidingen, tutorials en video's per apparaat; krachtige zoekfunctie; meertalig en actueel | US-08, US-09, US-37 |
| Pushberichten over nieuwe accessoires, premium functies en wearables; aankomende functies | US-36 |
| Zakelijke klanten: apparaatbeheer, contracten, voorraad, licenties en leveringen | US-32 |
| Bestellen via het ERP; bestelling volgen | US-10, US-11 |
| Garantie, reparatie en technische problemen melden met bijlagen | US-12 |
| Automatische probleemherkenning en diagnose | US-13 |
| Status van reparatie of supportverzoek volgen met notificaties | US-14, US-33 |
| AI-chatbot (24/7), live chat en terugbelfunctie met CRM-context | US-15, US-16 |
| Gepersonaliseerde aanbevelingen, exclusieve aanbiedingen en voorkeuren | US-17, US-18, US-38 |
| Vroege toegang tot lanceringen en informatie over aankomende softwarefuncties | US-36 |
| Community: resultaten delen, tips, vragen, stemmen op functies | US-19, US-34 |
| Gamification: badges, punten, uitdagingen en competities | US-20 |
| Winkel- en servicepuntzoeker met geolocatie | US-21 |
| Aanmelden voor demonstraties, trainingen, webinars en evenementen met herinneringen | US-22 |
| Beveiliging: versleuteling, tweefactorauthenticatie | US-23, NFR-04 |
| Privacy-instellingen, AVG en transparantie over het privacybeleid | US-24, NFR-05 |
| Koppelingen met ERP, CRM en BI | US-10, US-15, US-26, US-33 |
| Koppelingen met Apple Health, Google Health Connect en Strava | US-25 |
| Intuïtieve navigatie, responsief ontwerp, toegankelijkheid | US-27, NFR-06, NFR-07, NFR-11 |
| Meertaligheid en regionale lokalisatie | US-27, NFR-09 |
| Notificatievoorkeuren en niet-storen | US-28 |
| Persoonlijke instellingen (thema, lay-out, account) | US-39 |
| Geanonimiseerde data voor productontwikkeling, marketing en kwaliteit | US-26 |
| Modulaire en schaalbare architectuur, toekomstige functionaliteit | NFR-08, *Won't have* |
| Helpsectie met FAQ's, stappenplannen en contact | US-35 |
| Prestaties, beschikbaarheid, foutafhandeling en regelmatige updates | NFR-01, NFR-02, NFR-03, NFR-10, US-40 |
| **Unieke functionaliteit** (jullie keuze: Wearable Lifecycle Coach) | US-29, US-30, US-31 |


---

← [Productvisie](05-productvisie.md) · [Overzicht](../README.md) · [Niet-functionele eisen](07-niet-functionele-eisen.md) →
