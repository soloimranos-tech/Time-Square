# Definition of Ready en Definition of Done

Afspraken over wanneer een user story klaar is om opgepakt te worden (*Ready*) en wanneer hij af is (*Done*). Ze gelden voor alle stories in de [user stories](06-user-stories.md).

## Definition of Ready (DoR)
Een user story is *ready* voor een sprint als:

1. Geformuleerd in de vorm *Als … wil ik … zodat …* en voldoet aan **INVEST** (Independent, Negotiable, Valuable, Estimable, Small, Testable).
2. Acceptatiecriteria zijn helder, toetsbaar en akkoord door de Product Owner.
3. De story is door het team geschat en past binnen één sprint (maximaal 13 SP, anders opsplitsen).
4. Afhankelijkheden (ERP, CRM, API's, design, juridisch/privacy) zijn bekend en geregeld of ingepland.
5. Voor UI-stories zijn wireframes/ontwerp beschikbaar en toegankelijkheidseisen bekend.
6. Privacy- en beveiligingsimpact is beoordeeld (DPIA indien nodig).
7. Testdata en testomgeving zijn beschikbaar.
8. De story is geprioriteerd in de backlog (MoSCoW) door de Product Owner.

## Definition of Done (DoD)
Een user story is *done* als:

1. De code voldoet aan de afgesproken coding standards en is gereviewd (pull request, minimaal 1 reviewer).
2. Alle acceptatiecriteria zijn aantoonbaar gerealiseerd en door de Product Owner akkoord bevonden (demo).
3. Unit tests en integratietests zijn geschreven en slagen; de testdekking is minimaal 80% voor nieuwe code.
4. De CI-pipeline is groen (build, tests, linting, security scan).
5. Het is getest op de ondersteunde iOS- en Android-versies en schermgroottes.
6. Toegankelijkheid is gecontroleerd (schermlezer, lettergrootte, contrast; WCAG 2.2 AA).
7. Er zijn geen openstaande kritieke of hoge bugs.
8. Beveiliging en privacy zijn gecontroleerd (AVG, geen persoonsgegevens in logs, versleutelde opslag/overdracht).
9. Prestatie-eis is gehaald (schermen laden < 2 seconden bij 4G).
10. Teksten zijn beschikbaar in NL, EN, FR en DE.
11. Documentatie is bijgewerkt (README, API-documentatie, gebruikersdocumentatie).
12. De niet-functionele eisen ([NFR-01 t/m NFR-12](07-niet-functionele-eisen.md)) die voor de story relevant zijn, zijn gehaald of afgetoetst.
13. De wijziging is gemerged in de hoofdbranch en beschikbaar op de testomgeving (en klaar voor release).


---

← [Niet-functionele eisen](07-niet-functionele-eisen.md) · [Overzicht](../README.md) · [Ontwerp: domeinmodel, sitemap en wireframes](09-ontwerp.md) →
