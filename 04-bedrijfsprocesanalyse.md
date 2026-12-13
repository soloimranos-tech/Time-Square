# Bedrijfsprocesanalyse

Het proces dat de app ondersteunt is het **after-sales proces**: van registratie van het apparaat tot support, garantie en reparatie. Dit is de plek waar de grootste klantpijn en servicekosten zitten.

## SIPOC

| Suppliers | Inputs | Process | Outputs | Customers |
|---|---|---|---|---|
| Klant, retailers/webshop, ERP, CRM, wearable, servicepartners | Serienummer/QR-code/NFC, aankoopbewijs, probleemomschrijving, foto's/logbestanden, garantie- en voorraadgegevens | 1. Apparaat registreren<br>2. Apparaat monitoren en onderhouden<br>3. Hulp zoeken (zelfservice)<br>4. Probleem/garantie/reparatie melden<br>5. Reparatie uitvoeren en volgen<br>6. Afronden en feedback | Geregistreerd apparaat, notificaties, diagnose, ticket/reparatiestatus, gerepareerd of vervangen apparaat, BI-data | Klant, zakelijke klant, klantenservice, productontwikkeling, marketing |

## Ist-situatie (huidig proces)

```mermaid
flowchart TD
    A[Klant koopt wearable] --> B[Garantie- en handleidingen verspreid: doos, website, mail]
    B --> C{Probleem?}
    C -->|Ja| D[Klant zoekt zelf op website]
    D --> E[Belt of mailt klantenservice]
    E --> F[Servicemedewerker vraagt gegevens opnieuw uit]
    F --> G[Klant stuurt bewijs en foto's per mail]
    G --> H[Handmatige invoer in ERP/CRM]
    H --> I[Reparatie of vervanging]
    I --> J[Klant belt voor status]
```

## Soll-situatie (gewenst proces met de app)

```mermaid
flowchart TD
    A[Klant registreert apparaat in de app via QR, NFC of serienummer] --> B[Dashboard met garantie, batterij, software, handleidingen]
    B --> C{Probleem of melding?}
    C -->|Nee| D[Proactieve notificaties: updates, onderhoud, Health Score]
    C -->|Ja| E[Chatbot en automatische diagnose]
    E -->|Opgelost| F[Selfservice afgerond]
    E -->|Niet opgelost| G[Formulier met bijlagen, automatisch gekoppeld aan apparaat en garantie]
    G --> H[Ticket in ERP/CRM, automatisch aangemaakt]
    H --> I[Tracking met notificaties per statuswijziging]
    I --> J[Afronding, feedback en BI-data]
```

## Knelpunten en gap-analyse

| # | Knelpunt (Ist) | Gewenste situatie (Soll) | Gap / oplossing in de app | Epic |
|---|---|---|---|---|
| K1 | Klantgegevens, aankoopbewijs en garantie zijn verspreid of onbekend | Eén registratie met alle gegevens | Registratie via QR/NFC/Bluetooth/handmatig en persoonlijk dashboard | E1, E2 |
| K2 | Klanten missen software-updates, onderhoud en batterijvervanging | Proactieve en tijdige meldingen | Notificaties op basis van apparaatstatus en Device Health Score | E3, E14 |
| K3 | Handleidingen verouderd, moeilijk vindbaar en niet meertalig | Per-apparaat handleidingen, zoekfunctie, meertalig | Kennisbibliotheek met zoekfunctie | E4 |
| K4 | Bestellen van accessoires en onderdelen via externe webshops of verkopers | Direct bestellen in de app | ERP-koppeling met actuele voorraad | E5 |
| K5 | Garantie en reparatie verlopen via telefoon/e-mail; veel heen-en-weer | Gestructureerd formulier met diagnose en tracking | Meldformulier, automatische probleemherkenning, statusvolging | E6 |
| K6 | Hoge servicekosten door veelgestelde vragen | Selfservice en 24/7 ondersteuning | AI-chatbot, live chat en terugbelfunctie met CRM-context | E7 |
| K7 | Weinig inzicht in klantvoorkeuren en gebruik | Gepersonaliseerde aanbiedingen en data voor productontwikkeling | Personalisatie en geanonimiseerde BI-koppeling | E8, E12 |
| K8 | Beperkte klantbetrokkenheid na aankoop | Actieve community en motivatie | Community en gamification | E9 |
| K9 | Onduidelijkheid over privacy en gegevensgebruik | Transparantie en controle | Privacy-instellingen, AVG-compliance, 2FA | E11 |
| K10 | Apparaten worden vervangen in plaats van onderhouden of gerepareerd | Langere levensduur en circulair gebruik | **Wearable Lifecycle Coach** | E14 |
| K11 | Handmatige invoer leidt tot fouten tussen systemen | Consistente data tussen app, ERP, CRM en BI | Integraties | E12 |


---

← [Actoren van het systeem](03-actoren.md) · [Overzicht](../README.md) · [Productvisie](05-productvisie.md) →
