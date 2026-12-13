# Inleiding en scope

## Doel van dit document
Deze requirementsspecificatie beschrijft het **wat, hoe en waarom** van de mobiele applicatie **Times Square** (werktitel) voor de Watches & Wearables Company (hierna: *W&W*). Het beschrijft de context, de actoren, het proces dat de app ondersteunt en de knelpunten daarin. Daaruit volgt een productvisie, die is uitgewerkt in user stories voor het ontwikkelteam, een domeinmodel, een sitemap en wireframes.

## Aanleiding
De raad van commissarissen heeft besloten dat alle bedrijven binnen de organisatie een mobiele app ontwikkelen die de klantervaring verbetert en de klantloyaliteit versterkt. De app is het centrale platform voor alles rondom aangeschafte smartwatches, sporthorloges, activity trackers, wearables, accessoires, abonnementen en digitale diensten.

## Scope
**Binnen scope:** registratie van apparaten, dashboard, notificaties, kennisbibliotheek, bestellen via ERP, garantie/reparatie/support, AI-chatbot en live chat, personalisatie, community en gamification, winkel- en servicepuntzoeker, evenementen, privacy en beveiliging, integraties (ERP, CRM, BI, Apple Health, Google Health Connect, Strava), toegankelijkheid en meertaligheid, plus de unieke functionaliteit (zie [Unieke functionaliteit](#unieke-functionaliteit-wearable-lifecycle-coach)).

**Buiten scope:** de firmware van de wearables zelf, de ontwikkeling van het ERP, CRM en de BI-tool (alleen de koppelingen vallen binnen scope), en fysieke logistiek van reparaties.

## Unieke functionaliteit: *Wearable Lifecycle Coach*
De raad vraagt elk team om een unieke functionaliteit die past bij de bedrijfsstrategie. Wij kiezen voor **duurzaamheid en preventief onderhoud**:

- Een **Device Health Score** per apparaat (batterijgezondheid, sensoren, softwarestatus, gebruiksintensiteit).
- **Voorspellend onderhoud:** de app voorspelt wanneer een batterij of band aan vervanging toe is en geeft tips om de levensduur te verlengen (bijvoorbeeld laadgewoonten).
- **Circulaire opties:** reparatie, refurbish of inruil (trade-in) in plaats van vervangen, via de koppeling met het ERP.
- **Impactoverzicht** (bespaarde CO₂ en e-waste) en een gamification-badge *"Duurzame Wearable Expert"*.

Dit sluit aan op bestaande onderdelen: dashboard (batterijstatus), notificaties, reparatieproces, bestellen via ERP, BI-data en gamification.

## Aannames
| # | Aanname |
|---|---|
| A1 | De raad van commissarissen van de Watches & Wearables Company stuurt het project aan. Wij ontwikkelen voor een bedrijf binnen die organisatie, in deze specificatie *W&W* genoemd. |
| A2 | De app wordt gebouwd voor iOS en Android (cross-platform, bijvoorbeeld Flutter of React Native). |
| A3 | ERP, CRM en BI beschikken over bruikbare API's. |
| A4 | Alle cijfers in de productvisie zijn **indicatieve doelen**, nog te valideren met W&W. |
| A5 | Het organogram is een veronderstelde weergave, af te stemmen met W&W. |
| A6 | De demo-app is een prototype in de vorm van een mobiele web-app. De definitieve technologiekeuze (bijvoorbeeld Flutter of React Native) staat los hiervan. |
| A7 | Het proces dat we analyseren is het *after-sales proces* (registratie tot support en reparatie), omdat de app daar de meeste waarde levert. |


---

[Overzicht](../README.md) · [Organisatorische context](02-organisatorische-context.md) →
