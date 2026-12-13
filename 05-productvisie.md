# Productvisie: Product Vision Board Times Square

> Ingevuld volgens het [Product Vision Board](https://www.romanpichler.com) van Roman Pichler (CC BY-SA 4.0) en getoetst aan de bijbehorende checklist. Alle cijfers zijn **indicatieve doelen** die nog gevalideerd moeten worden.

## Vision
**Elke wearable-eigenaar heeft een slimme, duurzame en persoonlijke metgezel die zijn apparaat tot het beste maakt wat het kan zijn, en zo lang mogelijk meegaat.**

## Overzicht

| | |
|---|---|
| **TARGET GROUP** | **NEEDS** |
| **Consumenten (18-65 jaar)** die een smartwatch, sporthorloge of activity tracker van W&W bezitten en dagelijks gebruiken voor sport, gezondheid of lifestyle, en die verwachten dat service en informatie digitaal en direct beschikbaar zijn.<br><br>Subgroepen:<br>1. *Sport- en gezondheidsgebruikers* (de grootste groep)<br>2. *Lifestyle- en smartwatchgebruikers*<br>3. *Zakelijke klanten* (beheerders van apparatenparken, bijvoorbeeld bedrijven of sportclubs)<br><br>Specifiek: iemand is onderdeel van de doelgroep als hij of zij een W&W-apparaat bezit (of een zakelijke licentie heeft) en een smartphone met iOS of Android gebruikt. | **Prioriteit 1:** *Snel en zonder gedoe hulp krijgen bij een probleem, garantie of reparatie.* Succes: probleem opgelost of ticket aangemaakt in minder dan 5 minuten, met statusinzicht.<br><br>**Prioriteit 2:** *Overzicht en controle over eigen apparaten*: garantie, batterij, software, handleidingen op één plek. Succes: klant weet in één oogopslag of zijn apparaat gezond is.<br><br>**Prioriteit 3:** *Het apparaat langer en beter gebruiken* (levensduur, prestaties, onderhoud), zonder onnodig vervangen.<br><br>**Prioriteit 4:** *Persoonlijke tips, passende accessoires en betrokkenheid* via community. |
| **PRODUCT** | **BUSINESS GOALS** |
| **Type:** mobiele app voor iOS en Android, gekoppeld aan ERP, CRM en BI. (De demo in deze repository is een mobiele web-app als prototype.)<br><br>**Onderscheidende kernfuncties (max. 5):**<br>1. **Mijn apparaten**: registratie (QR/NFC/Bluetooth/handmatig) en persoonlijk dashboard.<br>2. **Slimme service**: AI-chatbot, automatische diagnose, garantie/reparatie met tracking.<br>3. **Wearable Lifecycle Coach** (uniek): Device Health Score, voorspellend onderhoud, inruil/refurbish en duurzaamheidsimpact.<br>4. **Persoonlijk aanbod en community**: aanbevelingen, bestellen via ERP, gamification.<br>5. **Privacy by design**: 2FA, AVG-instellingen, regionale content in NL/EN/FR/DE, toegankelijk.<br><br>**Haalbaarheid:** hoog; bewezen technologieën (BLE/NFC, push, REST-API's). Risico's: kwaliteit van de ERP/CRM-API's en toegang tot Apple Health/Health Connect. | **Prioriteit 1:** *Servicekosten verlagen* (selfservice): −30% supportcontacten en 50% chatbot-afhandeling binnen 12 maanden.<br><br>**Prioriteit 2:** *Klantloyaliteit verhogen*: NPS +10 en 40% maandelijks actieve gebruikers.<br><br>**Prioriteit 3:** *Omzet verhogen* via accessoires en premium abonnementen: +15%.<br><br>**Prioriteit 4:** *Duurzaamheid en levensduur*: +20% reparaties/refurbish ten opzichte van vervanging.<br><br>**Prioriteit 5:** *Data voor productontwikkeling* via geanonimiseerde BI-inzichten. |

| | | | |
|---|---|---|---|
| **COMPETITORS** | **REVENUE STREAMS** | **COST FACTORS** | **CHANNELS** |
| **Apple Watch + Apple Health/Apple Support**: sterk ecosysteem, sterke merkbinding; geen aanbod van andere merken.<br><br>**Garmin Connect / Garmin Express**: diepgaande sport- en gezondheidsdata, grote community; service en bestellen minder geïntegreerd.<br><br>**Samsung Health / Galaxy Wearable**: sterke integratie in Android-toestellen; beperkt tot Samsung.<br><br>**Fitbit/Google Fitbit-app**: laagdrempelig; weinig na-verkoopservice, reparatie en duurzaamheid.<br><br>**Zwakte van allen:** garantie, reparatie, duurzaamheid en bestellen zijn niet in één plek, en weinig aandacht voor levensduurverlenging. | 1. Verkoop van accessoires, bandjes, opladers en onderdelen via de app (ERP).<br>2. Premium abonnementen en digitale diensten (bijvoorbeeld AI-coaching later).<br>3. Inruil/refurbish-verkoop (circulaire verkoop).<br>4. Lagere servicekosten (kostenbesparing).<br>5. Eventuele partnerfees van servicepartners en events. | 1. Ontwikkeling en doorontwikkeling van de app (team, design, QA).<br>2. Hosting, cloud en push-/chatdiensten, AI/LLM-gebruik.<br>3. Integraties met ERP, CRM, BI en gezondheidsplatformen.<br>4. Beveiliging, privacy en compliance (AVG, pentests).<br>5. Content, vertalingen (NL/EN/FR/DE) en community-moderatie.<br>6. Marketing en lancering; app-store-kosten (commissie). | 1. App Store en Google Play.<br>2. QR-code in de verpakking en NFC-tag (bestaand, direct bij unboxing).<br>3. Bestaande klantenbestanden via CRM (e-mail, nieuwsbrief).<br>4. Winkels, retailers en servicepunten (in-store promotie).<br>5. Zakelijke accountmanagers.<br>6. Evenementen en community.<br><br>De kanalen bestaan al; de QR-code in de verpakking is het belangrijkste. |

---

## Toelichting en toetsing aan de checklist

| Onderdeel | Criterium | Toetsing |
|---|---|---|
| Vision | Inspirerend, ethisch, ambitieus, beknopt | Positieve verandering (beter en langer gebruik), duurzaam en privacy-bewust, dus geen schade aan mensen of planeet. Een volledig "perfecte" metgezel is bewust ambitieus en kort genoeg om te onthouden. |
| Vision | Shared, enduring | **Nog te doen:** de vision bespreken met Product Owner en team, zodat die gedeeld wordt. Het onderwerp (langer en beter gebruik van wearables) blijft de komende 5 tot 10 jaar relevant. |
| Target group | Duidelijk, specifiek, cohesief | Gesplitst in drie cohesieve subgroepen. |
| Needs | Uitkomstgericht, geprioriteerd | Vier behoeften, belangrijkste bovenaan. |
| Product | Type, onderscheidend, max. 5 features, grof | Vijf grote capabilities; unieke functie benoemd. |
| Business goals | Uitkomstgericht, specifiek, geprioriteerd | Rangschikking naar impact; streefwaarden zijn indicatief. |
| Overall | Validated | **Nog niet gevalideerd.** Plan: interviews met 8-10 klanten, klikbare prototype-test, concurrentieanalyse en validatie van de cijfers met W&W. |
| Overall | Needs-first | De behoeften zijn eerst uitgewerkt (zie Needs). De procesanalyse in de [README](04-bedrijfsprocesanalyse.md) toont de knelpunten waaruit ze voortkomen. De producteigenschappen zijn daarna bepaald. |
| Overall | Adaptive | Review van de board elke 3 maanden. |
| Overall | Shared | **Nog te doen:** de board doorlopen met de key stakeholders (Product Owner, klantenservice, IT) en het ontwikkelteam. |
| Overall | Connected | De board is gekoppeld aan de epics en user stories in [user-stories.md](06-user-stories.md). De MoSCoW-prioriteiten vormen de eerste roadmap: eerst de Must-stories (registreren, dashboard, melden, chatbot, privacy, Health Score), daarna Should en Could. |


---

← [Bedrijfsprocesanalyse](04-bedrijfsprocesanalyse.md) · [Overzicht](../README.md) · [User stories](06-user-stories.md) →
