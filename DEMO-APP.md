# Demo-app WearCare (vibe-coding)

In de map [`demo-app/`](demo-app/) staat een werkend prototype van WearCare, gebouwd met vibe-coding
op basis van deze requirementsspecificatie ([`README (1).md`](<README (1).md>) en [`ontwerp.md`](ontwerp.md)).
Installeren, testaccounts en een demoscenario voor de video staan in
[`demo-app/README.md`](demo-app/README.md).

**Kort:** Flask + SQLite, mobile-first webapp die zich als app gedraagt (installeerbaar, tabbalk
Home · Apparaten · Hulp · Winkel · Meer, zoals de sitemap). ERP, Bluetooth/NFC en de wearable
zelf worden gesimuleerd met testdata. 39 automatische tests controleren de gebruikersflows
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

User-story-nummers volgen de koppeling tussen wireframes en user stories in [`ontwerp.md`](ontwerp.md).

| Knelpunt / epic | User stories | Wireframe | Hoe het werkt in de demo | Gevalideerd met test |
|---|---|---|---|---|
| K1 · E1 Registratie | US-01, US-02, US-03 | WF-2 | Apparaten > Toevoegen via **QR-code** (camera), **Bluetooth/NFC** (gesimuleerde zoekactie) of **serienummer**; bevestigscherm "Apparaat gevonden" met aankoop en garantie; al geregistreerde of onbekende nummers worden geweigerd | `test_register_by_serial_number`, `test_register_by_qr_code_content`, `test_bluetooth_lists_only_nearby_unregistered_devices`, `test_cannot_register_unknown_or_taken_device` |
| K1 · E2 Dashboard | US-04 | WF-1 | Home toont per apparaat Health Score, batterij, garantie en softwareversie, plus lopende verzoeken en impact | `test_dashboard_shows_devices_and_creates_proactive_notifications` |
| K2 · E3 Notificaties | US-05 | WF-1 | Proactieve meldingen (update beschikbaar, batterij bijna op, statuswijziging ticket) met teller in de bel; geen dubbele meldingen | `test_dashboard_shows_devices_and_creates_proactive_notifications`, `test_status_change_notifies_customer_and_repair_restores_battery` |
| K4 · E5 Bestellen | US-10, US-17 | WF-7 | Winkel met voorraad, winkelmand, verzendkosten en (gesimuleerde) betaling; aanbevelingen "Voor jou" bij je apparaat | `tests/test_shop.py` (17 tests), `test_recommendations_only_with_consent` |
| K5 · E6 Probleem melden | US-12, US-13 | WF-3 | Apparaat kiezen, garantiestatus, categorie, **automatische diagnose** met stappen, omschrijving en bijlagen (foto/video/log); "Probleem opgelost" sluit zonder ticket af; binnen garantie = garantieticket, daarna betaalde reparatie | `test_report_problem_with_diagnosis_and_attachment`, `test_report_rejects_bad_attachments_and_short_description`, `test_expired_warranty_becomes_paid_repair`, `test_problem_solved_by_selfservice_creates_no_ticket` |
| K5 · E6 Status volgen | US-14 | WF-4 | Tijdlijn Ontvangen → Beoordeling → Reparatie → Verzending → Afgerond, verwachte afronding, berichten; servicemedewerker werkt de status bij in Beheer > Service | `test_status_change_notifies_customer_and_repair_restores_battery`, `test_customer_cannot_see_other_tickets_or_service_desk` |
| K6 · E7 Chatbot en live chat | US-15, US-16 | WF-5 | Assistent herkent vragen (batterij, update, garantie, status, ...) en antwoordt met apparaatdata; knoppen Tips / Afspraak / Mens spreken; 👍/👎-feedback; terugbellen of live chat met het chatgesprek als context | `test_chatbot_uses_device_data`, `test_chat_feedback_and_escalation_with_context` |
| K9 · E11 Privacy | US-24 | WF-8 | Toestemmingen standaard uit en per doel aan te zetten; gegevens bekijken, exporteren (JSON) en account verwijderen (anonimiseren) | `test_recommendations_only_with_consent`, `test_data_export_contains_devices`, `test_delete_account_anonymises_and_releases_devices` |
| K10 · E14 Lifecycle Coach (uniek) | US-29, US-30, US-31 | WF-6 | **Device Health Score** (batterij 50%, sensoren 25%, software 25%), voorspelling batterijvervanging, tips, update installeren, **inruil/refurbish** met indicatieve waarde, CO₂/e-waste-impact en badge "Duurzame Wearable Expert" | `test_health_score_rules`, `test_battery_prediction_and_health_page`, `test_software_update_raises_health_score`, `test_trade_in_creates_ticket_and_releases_device_when_done` |
| Beveiliging (DoD) | – | – | Inloggen verplicht, klanten zien alleen eigen apparaten/tickets, servicebalie alleen voor beheerders, CSRF-bescherming, gehashte wachtwoorden | `test_wearcare_pages_require_login`, `test_other_customers_device_is_not_visible`, `test_customer_cannot_see_other_tickets_or_service_desk` |

## Wat (nog) niet in de demo zit

Kennisbibliotheek (E4), community en gamification-uitdagingen (E9), winkel- en servicepuntzoeker,
evenementen, koppelingen met Apple Health / Health Connect / Strava, 2FA, meertaligheid,
zakelijke klanten (apparatenpark) en echte koppelingen met ERP, CRM en BI. Deze staan wel in de
scope van de specificatie, maar vallen buiten de belangrijkste gebruikersflows die de demo laat zien.

## Aannames in het prototype

- De status van de wearable (batterij, sensoren, software) en de ERP-gegevens komen uit testdata.
- De chatbot is regelgebaseerd; in productie wordt dit een AI-model met dezelfde knoppen en
  doorverbinding naar een medewerker.
- Getallen in de Health Score, voorspelling, inruilwaarde en CO₂-besparing zijn indicatieve
  demoregels (zie `demo-app/app/wearcare.py`).
