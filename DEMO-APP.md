# Demo-app Time Square (vibe-coding) – map `demo-app/`

In de map [`demo-app/`](demo-app/) staat een werkend prototype van de Time Square-app, gebouwd met vibe-coding
op basis van deze requirementsspecificatie, vooral de [user stories](06-user-stories.md) en het
[ontwerp](09-ontwerp.md) (domeinmodel, sitemap en wireframes). Installeren, testaccounts en een
demoscenario voor de video staan in [`demo-app/README.md`](demo-app/README.md).

> Deze repository bevat twee demo's: de Node.js-demo in de hoofdmap (`server.js`, zie
> [`README.md`](README.md)) en deze Flask-demo in `demo-app/`. De Flask-demo dekt naast de kernflow
> ook winkel en afrekenen, privacy, de servicebalie, de helpsectie met kennisbank en
> tweestapsverificatie.

**Kort:** Flask + SQLite, mobile-first webapp die zich als app gedraagt (installeerbaar, tabbalk
Home · Apparaten · Hulp · Winkel · Meer, zoals de sitemap). ERP, CRM, Bluetooth/NFC en de wearable
zelf worden gesimuleerd met testdata. 62 automatische tests controleren de gebruikersflows
end-to-end.

```powershell
cd demo-app
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
Copy-Item .env.example .env   # zet daarin een eigen SECRET_KEY
python seed.py
python run.py                 # http://127.0.0.1:5000
python -m unittest -v         # alle tests
```

## Van requirement naar functionaliteit

Nummers en titels volgen [`06-user-stories.md`](06-user-stories.md); wireframes volgen
[`09-ontwerp.md`](09-ontwerp.md). ✔ = volledig gedemonstreerd, ◐ = deels.

| User story | WF | | Hoe het werkt in de demo | Gevalideerd met test |
|---|---|---|---|---|
| US-01 Registreren via QR-code | WF-2 | ✔ | Apparaten > Toevoegen > QR-code: camera-scan (of code invoeren), daarna "Apparaat gevonden" met aankoop en garantie | `test_register_by_qr_code_content` |
| US-02 Koppelen via Bluetooth/NFC | WF-2 | ✔ | Zoekactie toont apparaten in de buurt (gesimuleerd), koppelen en bevestigen | `test_bluetooth_lists_only_nearby_unregistered_devices` |
| US-03 Handmatig registreren | WF-2 | ✔ | Serienummer invoeren; onbekende of al geregistreerde nummers worden geweigerd | `test_register_by_serial_number`, `test_cannot_register_unknown_or_taken_device` |
| US-04 Dashboard | WF-1 | ✔ | Per apparaat Health Score, batterij, garantie, software en waarschuwingen; lopende verzoeken; impact | `test_dashboard_shows_devices_and_creates_proactive_notifications` |
| US-05 Apparaatdetails | WF-1 | ✔ | Specificaties, aankoopdatum, garantie, serienummer, software, handleidingen voor dit model, accessoires; knoppen naar probleem melden en assistent | `test_device_page_shows_manuals_for_that_model`, `test_other_customers_device_is_not_visible` |
| US-06 Notificatie software-update | WF-10 | ◐ | Melding "Software-update beschikbaar" met link naar het apparaat; update installeren verhoogt de Health Score. Geen push of markering "belangrijk" | `test_dashboard_shows_devices_and_creates_proactive_notifications`, `test_software_update_raises_health_score` |
| US-07 Notificatie onderhoud en batterij | WF-10 | ✔ | Melding als de batterij binnen 6 maanden aan vervanging toe is, met directe actie (repareren of inruilen) | `test_dashboard_shows_devices_and_creates_proactive_notifications` |
| US-08 Handleidingen en tutorials per apparaat | WF-11 | ✔ | Handleidingen, tutorials, video's en FAQ per model; Nederlands met Engelse terugval; elke video heeft ondertiteling (afspelen gesimuleerd); geopende handleidingen blijven offline beschikbaar | `test_every_video_has_subtitles`, `test_own_language_with_english_fallback`, `test_only_content_for_my_model`, `test_video_article_shows_subtitles_and_english_fallback_is_marked` |
| US-09 Zoeken in de kennisbibliotheek | WF-11 | ✔ | Zoeken op trefwoord, gerangschikt op relevantie en gefilterd op je apparaat; werkt met tikfouten; geen resultaat → suggesties en "Vraag de assistent" | `test_search_ranks_relevant_results_first`, `test_search_tolerates_typos`, `test_search_filters_on_my_device`, `test_no_results_offers_chatbot_and_suggestions`, `test_search_without_results_and_speed` |
| US-10 Accessoires bestellen | WF-7 | ◐ | Winkel met actuele voorraad en prijs, winkelmand, verzendkosten en gesimuleerde betaling | `tests/test_shop.py` |
| US-11 Bestelling volgen | – | ◐ | Mijn bestellingen met status (ontvangen, in behandeling, verzonden); geen track-and-trace | `tests/test_shop.py` |
| US-12 Probleem melden met bijlagen | WF-3 | ✔ | Apparaat, garantiestatus, categorie, omschrijving, tot 5 foto's/video's/logbestanden; ticket automatisch gekoppeld aan apparaat en garantie | `test_report_problem_with_diagnosis_and_attachment`, `test_report_rejects_bad_attachments_and_short_description`, `test_expired_warranty_becomes_paid_repair` |
| US-13 Automatische diagnose | WF-3 | ✔ | Diagnose op basis van apparaatdata met stappen; "Probleem opgelost" sluit af zonder ticket | `test_report_problem_with_diagnosis_and_attachment`, `test_problem_solved_by_selfservice_creates_no_ticket` |
| US-14 Status volgen | WF-4 | ✔ | Tijdlijn Ontvangen → Beoordeling → Reparatie → Verzending → Afgerond, verwachte afronding, berichten | `test_status_change_notifies_customer_and_repair_restores_battery` |
| US-15 Chatbot (24/7) | WF-5 | ✔ | Assistent herkent vragen (batterij, update, garantie, status, ...) en antwoordt met apparaatdata; knoppen Tips / Afspraak / Mens spreken; 👍/👎 | `test_chatbot_uses_device_data`, `test_chat_feedback_and_escalation_with_context` |
| US-16 Live chat en terugbellen | WF-5 | ✔ | Kiezen tussen live chat en terugbellen; de medewerker krijgt het chatgesprek als context | `test_chat_feedback_and_escalation_with_context` |
| US-17 Gepersonaliseerde aanbevelingen | WF-7 | ✔ | "Voor jou" op het dashboard met reden ("Omdat je een … gebruikt"); alleen met toestemming voor personalisatie | `test_recommendations_only_with_consent` |
| US-20 Gamification | – | ◐ | Badge "Duurzame Wearable Expert" met voortgang; geen punten of ranglijst | `test_battery_prediction_and_health_page` |
| US-23 Inloggen met 2FA | WF-9 | ◐ | Tweede stap met code uit een authenticator-app (TOTP); aanzetten via Meer > Beveiliging; na 5 foute wachtwoorden of codes 15 minuten geblokkeerd. Geen sms/e-mail of biometrie; HTTPS pas bij hosting | `test_login_with_second_factor`, `test_wrong_code_does_not_log_in`, `test_account_locked_after_five_wrong_passwords`, `test_wrong_codes_count_towards_lockout`, `test_rfc6238_test_vector` |
| US-24 Privacy en toestemming | WF-8 | ✔ | Toestemmingen standaard uit, per doel aan te zetten; gegevens bekijken, exporteren (JSON) en account verwijderen | `test_recommendations_only_with_consent`, `test_data_export_contains_devices`, `test_delete_account_anonymises_and_releases_devices` |
| US-29 Device Health Score | WF-6 | ✔ | Score uit batterij (50%), sensoren (25%) en software (25%) | `test_health_score_rules` |
| US-30 Voorspellend onderhoud en tips | WF-6 | ✔ | Voorspelling batterijvervanging met zekerheid, tips voor langere levensduur | `test_battery_prediction_and_health_page` |
| US-31 Inruil, refurbish en impact | WF-6 | ✔ | Indicatieve inruilwaarde, aanvraag volgen als ticket, CO₂- en e-waste-besparing | `test_trade_in_creates_ticket_and_releases_device_when_done` |
| US-33 Servicemedewerker werkt tickets bij | – | ✔ | Beheer > Service: apparaat, garantie, diagnose, bijlagen en historie; status en toelichting bijwerken; de klant krijgt direct een melding | `test_status_change_notifies_customer_and_repair_restores_battery`, `test_customer_cannot_see_other_tickets_or_service_desk` |
| US-35 Helpsectie met FAQ en contact | WF-11 | ✔ | Hulp met zoeken, FAQ, stappenplannen per onderwerp en alle contactopties (chatbot, live chat, terugbellen, probleem melden); artikel beoordelen als nuttig of niet | `test_rate_article_once_per_customer` |
| Beveiliging (NFE / DoD) | – | ✔ | Inloggen verplicht, klanten zien alleen eigen apparaten en tickets, servicebalie alleen voor beheerders, CSRF-bescherming, gehashte wachtwoorden | `test_app_pages_require_login`, `test_other_customers_device_is_not_visible` |

## Wat (nog) niet in deze demo zit

Contentbeheer (US-37), aanbevelingsvoorkeuren (US-18), community
(US-19, US-34), winkel- en servicepuntzoeker (US-21), evenementen (US-22), Apple Health /
Health Connect / Strava (US-25), BI-koppeling (US-26), meertaligheid en notificatievoorkeuren
(US-27, US-28), zakelijke klanten (US-32), productnieuws en campagnes (US-36, US-38), persoonlijke
instellingen (US-39) en systeembeheer (US-40).

## Aannames in het prototype

- De status van de wearable (batterij, sensoren, software) en de ERP-gegevens komen uit testdata.
- Handleidingen en video's staan in de code (`demo-app/app/knowledge.py`); in productie komen ze
  uit het CMS (US-37). Er zijn geen echte videobestanden; de ondertiteling staat als tekst bij de video.
- De chatbot is regelgebaseerd; in productie wordt dit een AI-model met dezelfde knoppen en
  doorverbinding naar een medewerker.
- Getallen in de Health Score, voorspelling, inruilwaarde en CO₂-besparing zijn indicatieve
  demoregels (zie `demo-app/app/aftersales.py`).
