# 1. Ce este o resursa (resource) in aplicatia ta?
in contextul acestei aplicatii, o **resursa** reprezinta o unitate de informatie sau un punct de interes din campus. 
- Din punct de vedere **conceptual**: este un loc fizic (ex: Biblioteca).
- Din punct de vedere **tehnic**: o resursa poate fi un fisier individual (ex: `library.html` sau `resources.json`) sau un obiect de date aflat in interiorul fisierului JSON (un set de atribute precum nume, locatie si program).

# 2. Da exemplu de un URI si explica componentele acestuia.
Exemplu: `http://localhost:5500/pages/library.html#schedule`

Componentele acestui URI sunt:
-**Scheme (Protocol):** `http` - indica protocolul folosit pentru transferul datelor.
-**Authority (Host & Port):** `localhost:5500` - serverul unde ruleaza aplicatia.
-**Path (Cale):** `/pages/library.html` - locatia exacta a fisierului pe server.
-**Fragment:** `#schedule` - directioneaza browserul catre o ancora specifica (ID) din interiorul paginii.

# 3. Care parti sunt statice si care sunt dinamice?
-**Parti statice:** Structura HTML a paginilor (`index.html`, `library.html`), fisierul de stil (`style.css`) si link-urile de navigare. Acestea nu se schimba indiferent de interactiunea utilizatorului.
-**Parti dinamice:** Lista de resurse de pe pagina principala. Aceasta este generata de JavaScript prin citirea fisierului `resources.json`. De asemenea, filtrarea (ex: afisarea doar a locurilor de studiu) este un proces dinamic care modifica continutul paginii fara a o reincarca.

# 4. Este aplicatia ta document-centric sau interactive (sau ambele)? De ce?
Aplicatia este **ambele**, dar inclina spre **document-centric**.
-Este **document-centric** deoarece scopul principal este livrarea de informatii textuale organizate sub forma de documente (pagini de prezentare pentru biblioteca sau cantina).
-Are elemente **interactive** prin functionalitatea de filtrare si incarcare asincrona a datelor (Fetch). Utilizatorul poate interactiona cu interfata pentru a schimba starea datelor afisate, ceea ce ofera o experienta de tip aplicatie web.