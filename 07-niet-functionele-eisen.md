# Niet-functionele eisen

De casus stelt eisen aan kwaliteit die niet in één user story passen. Ze gelden voor alle stories en worden getoetst in de [Definition of Done](08-definition-of-ready-done.md#definition-of-done-dod). *Alle waarden zijn voorstellen, af te stemmen met W&W.*

| ID | Categorie | Eis |
|---|---|---|
| NFR-01 | Prestaties | Schermen laden binnen 2 seconden bij een normale 4G-verbinding (95e percentiel); de chatbot antwoordt binnen 5 seconden. |
| NFR-02 | Beschikbaarheid | Minimaal 99,5% beschikbaarheid per maand, omdat de chatbot en meldingen 24/7 beschikbaar moeten zijn. |
| NFR-03 | Foutafhandeling | Elke fout toont een begrijpelijke melding met een vervolgstap. Mislukte aanroepen naar ERP, CRM of gezondheidsplatformen worden automatisch opnieuw geprobeerd zonder dataverlies. Offline blijven eerder bekeken handleidingen en de laatst bekende apparaatstatus beschikbaar. |
| NFR-04 | Beveiliging | Versleutelde dataoverdracht tussen app en backend (end-to-end zoals de casus vraagt, minimaal TLS 1.2), versleutelde opslag, tweefactorauthenticatie en een penetratietest voor livegang. |
| NFR-05 | Privacy | Voldoet aan de AVG/GDPR: dataminimalisatie, toestemming per doel, bewaartermijnen, DPIA en geanonimiseerde analyse. |
| NFR-06 | Toegankelijkheid | Voldoet aan WCAG 2.2 niveau AA, inclusief schermlezers, aanpasbare lettergrootte, contrastinstelling en ondertiteling. |
| NFR-07 | Responsief ontwerp | De interface past zich aan van kleine telefoon tot tablet. Ondersteund worden de laatste twee hoofdversies van iOS en Android. |
| NFR-08 | Modulariteit en schaalbaarheid | Modulaire, API-first architectuur die horizontaal schaalt. Toekomstige modules (zie *Won't have* in de [user stories](06-user-stories.md#wont-have-nu-niet)) kunnen worden toegevoegd zonder herbouw. |
| NFR-09 | Meertaligheid | Nederlands, Engels, Frans en Duits. Taal, datum, valuta, productaanbod, promoties en evenementen worden per regio gelokaliseerd. |
| NFR-10 | Onderhoudbaarheid | Regelmatige releases (minimaal maandelijks); kritieke beveiligingsproblemen worden binnen 7 dagen opgelost. |
| NFR-11 | Gebruiksvriendelijkheid | Intuïtieve navigatie: de kernacties *probleem melden* en *chat* zijn vanaf Home binnen 3 tikken bereikbaar. In een gebruikerstest scoort de app minimaal 75 op de System Usability Scale. |
| NFR-12 | Monitoring | Centrale logging en alerting op beschikbaarheid, fouten en prestaties (zie US-40). |


---

← [User stories](06-user-stories.md) · [Overzicht](../README.md) · [Definition of Ready en Definition of Done](08-definition-of-ready-done.md) →
