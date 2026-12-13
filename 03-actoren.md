# Actoren van het systeem

| Actor | Type | Omschrijving | Belangrijkste doelen |
|---|---|---|---|
| **Consument (klant)** | Primair | Particuliere eigenaar van een of meer wearables | Apparaat registreren en beheren, hulp krijgen, accessoires kopen, deelnemen aan community |
| **Zakelijke klant (beheerder)** | Primair | Beheert meerdere apparaten, contracten en licenties voor een organisatie | Apparatenpark overzien, bestellen, contracten en leveringen volgen |
| **Servicemedewerker** | Secundair | Behandelt live chats, terugbelverzoeken en tickets | Klant snel helpen met volledige context |
| **Reparatiemedewerker / servicepartner** | Secundair | Beoordeelt en repareert apparaten | Status bijwerken, juiste informatie over de klacht |
| **Content- en communitybeheerder** | Secundair | Beheert handleidingen, FAQ's, community, badges en uitdagingen | Content actueel en veilig houden |
| **Marketing- en salesmedewerker** | Secundair | Beheert aanbiedingen, campagnes en evenementen | Gepersonaliseerde promoties versturen |
| **Product- en kwaliteitsanalist** | Secundair | Gebruikt BI-inzichten | Trends in gebruik, batterijprestaties en feedback ontdekken |
| **Systeembeheerder** | Secundair | Beheert gebruikers, rollen en configuratie | Beschikbaarheid en beveiliging waarborgen |
| **Functionaris Gegevensbescherming** | Secundair | Bewaakt privacy | Inzage in verwerkingen en verzoeken van betrokkenen |
| **ERP-systeem** | Extern systeem | Voorraad, bestellingen, reparaties | Actuele data leveren en ontvangen |
| **CRM-systeem** | Extern systeem | Klantprofielen en gespreksgeschiedenis | Profielen synchroon houden |
| **BI-tool** | Extern systeem | Analyse van geanonimiseerde data | Inzichten leveren |
| **Gezondheidsplatformen** (Apple Health, Google Health Connect, Strava) | Extern systeem | Gezondheids- en sportdata | Data synchroniseren |
| **Wearable (Bluetooth/NFC)** | Extern apparaat | Levert batterij-, sensor- en softwarestatus | Statusdata sturen |
| **AI-chatbot** | Extern/intern systeem | Beantwoordt veelgestelde vragen | Selfservice 24/7 |

```mermaid
flowchart LR
    Klant((Consument)) --> App[Times Square app]
    Zakelijk((Zakelijke klant)) --> App
    Service((Servicemedewerker)) --> App
    Repar((Reparatie / servicepartner)) --> App
    Content((Content- en communitybeheerder)) --> App
    Mkt((Marketing)) --> App
    Analist((Product- en kwaliteitsanalist)) --> App
    App <--> ERP[ERP]
    App <--> CRM[CRM]
    App --> BI[BI-tool]
    App <--> Health[Apple Health / Health Connect / Strava]
    App <--> Wear[Wearable]
```


---

← [Organisatorische context](02-organisatorische-context.md) · [Overzicht](../README.md) · [Bedrijfsprocesanalyse](04-bedrijfsprocesanalyse.md) →
