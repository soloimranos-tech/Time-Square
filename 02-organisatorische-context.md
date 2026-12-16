# Organisatorische context

## Missie, visie en strategie
_(Waar de casus geen formulering geeft, is deze afgeleid uit de casus. Controleer en pas aan zodra W&W andere formuleringen heeft.)_

| Onderdeel | Beschrijving |
|---|---|
| **Missie** | Mensen helpen gezonder, actiever en slimmer te leven met betrouwbare, goed ondersteunde wearables. |
| **Visie** | Elke W&W-klant heeft een persoonlijk, digitaal ecosysteem rondom zijn wearables waarin alle informatie en service één tik verwijderd is. |
| **Strategie** | Van productverkoper naar *ecosysteemaanbieder*: klantrelatie verlengen na de aankoop via een eigen app, zelfservice en personalisatie. Daarnaast duurzaamheid (langere levensduur van producten) als onderscheidend element. |
| **Kernwaarden** | Klantgerichtheid, innovatie, betrouwbaarheid, privacy, duurzaamheid. |

## Strategische doelstellingen (SMART, indicatief)
| # | Doelstelling | Meetbaar doel (12 maanden na livegang) |
|---|---|---|
| D1 | Klantloyaliteit verhogen | NPS +10 punten; 40% van de klanten maandelijks actief in de app |
| D2 | Servicekosten verlagen via selfservice | 30% minder telefonische/e-mail supportcontacten; 50% van de vragen opgelost door chatbot |
| D3 | Omzet uit premium diensten en accessoires verhogen | +15% omzet uit accessoires en abonnementen via de app |
| D4 | Datagedreven productontwikkeling | Maandelijkse BI-rapportage naar productontwikkeling, marketing en kwaliteit |
| D5 | Duurzaamheid | 20% meer reparaties/refurbish ten opzichte van vervangingen |

## Organogram (verondersteld)

```mermaid
flowchart TD
    RvC[Raad van Commissarissen] --> CEO[Directie / CEO]
    CEO --> CDO[Digital & IT]
    CEO --> COO[Operations & Service]
    CEO --> CMO[Marketing & Sales]
    CEO --> CPO[Productontwikkeling & Kwaliteit]
    CEO --> CFO[Finance & Legal / Privacy]

    CDO --> APP[Productteam mobiele app]
    CDO --> INT[Integraties: ERP, CRM, BI]
    COO --> SUP[Klantenservice]
    COO --> REP[Reparatie & Logistiek]
    CMO --> CRMT[CRM & Loyalty]
    CMO --> EVT[Evenementen & Community]
    CPO --> RD[R&D Firmware & Hardware]
    CFO --> DPO[Functionaris Gegevensbescherming]
```

## Stakeholderanalyse (Mendelow: macht / belang)

| Stakeholder | Belang in het project | Invloed | Belang | Strategie |
|---|---|---|---|---|
| Raad van Commissarissen | Opdrachtgever, strategische sturing | Hoog | Hoog | **Nauw betrekken** |
| Directie Times Square | Budget, businesscase | Hoog | Hoog | **Nauw betrekken** |
| Product Owner | Prioritering backlog | Hoog | Hoog | **Nauw betrekken** |
| Klanten (consumenten) | Eindgebruikers | Middel | Hoog | **Informeren en betrekken (testen, feedback)** |
| Zakelijke klanten | Apparaat- en contractbeheer | Middel | Hoog | **Informeren en betrekken** |
| Klantenservice | Minder tickets, beter gevulde tickets | Middel | Hoog | **Betrekken** |
| Reparatie & Logistiek | Verwerken van reparatieverzoeken | Middel | Middel | **Informeren** |
| Marketing & Sales | Personalisatie, promoties | Middel | Hoog | **Betrekken** |
| Productontwikkeling & Kwaliteit | Gebruiksdata en feedback | Middel | Hoog | **Betrekken** |
| IT / Integratiebeheer | ERP, CRM en BI-koppelingen | Hoog | Middel | **Tevreden houden** |
| Functionaris Gegevensbescherming (FG) | AVG-compliance | Hoog | Middel | **Tevreden houden, tijdig raadplegen** |
| Servicepartners en retailers | Vindbaarheid, doorverwijzing | Laag | Middel | **Informeren** |
| Gezondheidsplatformen (Apple, Google, Strava) | API-voorwaarden | Laag | Laag | **Monitoren** |
| Toezichthouder (AP) | Wetgeving | Hoog | Laag | **Tevreden houden (compliance)** |

```mermaid
quadrantChart
    title Stakeholdermatrix
    x-axis Laag belang --> Hoog belang
    y-axis Lage invloed --> Hoge invloed
    quadrant-1 Nauw betrekken
    quadrant-2 Tevreden houden
    quadrant-3 Monitoren
    quadrant-4 Informeren
    Raad van Commissarissen: [0.9, 0.95]
    Directie: [0.85, 0.85]
    Product Owner: [0.9, 0.8]
    FG: [0.5, 0.8]
    IT Integraties: [0.55, 0.75]
    Klanten: [0.9, 0.5]
    Klantenservice: [0.8, 0.45]
    Marketing: [0.75, 0.5]
    Servicepartners: [0.5, 0.2]
    Gezondheidsplatformen: [0.2, 0.2]
```


---

← [Inleiding en scope](01-inleiding-en-scope.md) · [Overzicht](../README.md) · [Actoren van het systeem](03-actoren.md) →
