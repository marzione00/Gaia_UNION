---
id: m12
titolo: Quanta schermatura serve alle serre
sottotitolo: Stima dal flusso locale e dal fabbisogno delle colture
tipo: stima
livello: applica
minuti: 40
luogo: minore:meteorite
concetti: flusso stellare; albedo; bilancio radiativo; temperatura di equilibrio
fonti: quaderno della zona di {{colonia}}, bilanci delle serre; H. Lambers et al., Plant Physiological Ecology, 3ª ed., capitolo 2; Libro della galassia, capitolo «La zona abitabile», sezione La temperatura di equilibrio
c-gr: g/9.81
c-fluxp: 100*flux
---

Il frammento di meteorite posato all'ingresso della serra uno segna il punto di riferimento dell'irradianza, e la stima che segue parte dalle misure raccolte lì.

## I dati di partenza {#dati}

| Grandezza | Valore |
|---|---|
| flusso a mezzogiorno all'esterno | 3 010 watt al metro quadrato |
| frazione utile alla fotosintesi | 0,40 |
| flusso fotosinteticamente utile | 1 204 watt al metro quadrato |
| densità di flusso fotonico corrispondente | 5 350 micromoli al metro quadrato al secondo |
| irradianza di saturazione delle colture | 1 800 micromoli |

L'ultima riga è il valore oltre cui la luce aggiuntiva aumenta il carico senza aumentare la resa, e il rapporto con la riga precedente vale 2,97.

| Grandezza | Valore |
|---|---|
| frazione da schermare per restare alla saturazione | 0,66 |
| frazione da schermare per restare al venti per cento sopra la saturazione | 0,60 |
| schermatura installata | 0,62 |

L'ultima riga rientra fra le due precedenti, e il quaderno della zona annota che il margine del venti per cento serve a coprire le giornate con polvere in sospensione.

## Il bilancio termico {#termico}

| Termine | Valore per metro quadrato di serra |
|---|---|
| flusso incidente a mezzogiorno | 3 010 watt |
| trasmesso dalla schermatura | 1 144 |
| riflesso dalla copertura | 206 |
| assorbito dalle colture e dal suolo | 938 |
| dissipato per evaporazione | 412 |
| da smaltire con il sistema di raffreddamento | 526 |

L'ultima riga è il carico che dimensiona l'impianto, e con 640 metri quadrati di serre vale 337 chilowatt al picco.

| Confronto | Valore |
|---|---|
| carico di picco | 337 chilowatt |
| carico medio sul giorno locale | 142 |
| potenza installata del raffreddamento | 380 |
| margine | 1,13 |

L'ultima riga è il margine che il programma considera minimo accettabile, e il quaderno della zona annota che una schermatura meno spinta lo annullerebbe.

## Le ipotesi {#ipotesi}

| Ipotesi | Incertezza |
|---|---|
| frazione fotosinteticamente utile del flusso | 8 per cento |
| conversione in micromoli | 5 per cento |
| irradianza di saturazione delle colture | 15 per cento |
| frazione dissipata per evaporazione | 20 per cento |

La terza riga ha l'effetto maggiore sulla schermatura richiesta, perché entra direttamente nel rapporto che la determina.

| Irradianza di saturazione | Schermatura richiesta |
|---|---|
| 1 530 micromoli | 0,71 |
| 1 800 | 0,66 |
| 2 070 | 0,61 |

Le tre righe coprono l'intervallo di incertezza e danno schermature fra 0,61 e 0,71, e il valore installato di 0,62 sta al limite inferiore: il programma lo ha scelto per lasciare margine nelle giornate coperte.

## Il confronto con la Terra {#terra}

| Grandezza | {{pianeta}} | Terra |
|---|---|---|
| flusso a mezzogiorno | 3 010 watt al metro quadrato | 1 000 |
| densità di flusso fotonico | 5 350 micromoli | 2 000 |
| rapporto con la saturazione | 2,97 | 1,11 |
| schermatura necessaria | 0,62 | nessuna |

L'ultima riga descrive la differenza pratica più evidente fra i due casi, e il quaderno della zona la riconduce al flusso di {{fluxp|0}} per cento quello terrestre.

| Conseguenza | Contenuto |
|---|---|
| la schermatura è permanente | sì, su tutte le serre |
| il raffreddamento è il carico energetico maggiore della colonia | sì, il 38 per cento del consumo |
| il flusso in eccesso è utilizzabile | sì, con pannelli fotovoltaici sulla schermatura |

L'ultima riga descrive la scelta adottata: la schermatura delle serre è costituita da pannelli fotovoltaici, che sottraggono luce alle colture e forniscono l'energia del raffreddamento.

Obiora annota nel quaderno della zona che questa soluzione chiude il bilancio: il flusso che rende il pianeta inabitabile alimenta l'impianto che rende abitabili le serre.

## Il bilancio energetico della colonia {#bilancio}

| Voce | Potenza media | Frazione |
|---|---|---|
| raffreddamento delle serre | 142 chilowatt | 38 per cento |
| sostegno vitale e pressurizzazione | 94 | 25 |
| illuminazione e strumenti | 61 | 16 |
| officina e perforazione | 45 | 12 |
| riserva | 34 | 9 |

La prima riga è la voce maggiore, e il quaderno della zona annota che su un pianeta freddo sarebbe sostituita dal riscaldamento con un ordine di grandezza simile.

| Fonte | Potenza installata | Produzione media |
|---|---|---|
| pannelli sulla schermatura delle serre | 240 chilowatt | 98 |
| pannelli sul tetto dell'insediamento | 620 | 254 |
| generatore a radioisotopi | 32 | 32 |
| complessivo | 892 | 384 |

L'ultima riga eccede di poco il consumo medio di 376 chilowatt soltanto perché il generatore a radioisotopi lavora in continuo, e il programma lo riserva al sostegno vitale.

## Che cosa la stima decide {#decide}

| Decisione | Grandezza usata |
|---|---|
| frazione di schermatura | rapporto fra flusso fotonico e saturazione |
| superficie dei pannelli | la stessa superficie della schermatura |
| potenza del raffreddamento | carico di picco con margine |
| programmazione dei raccolti | flusso medio stagionale |

La seconda riga descrive la scelta che unisce le due funzioni, e il quaderno della zona annota che i pannelli vanno dimensionati sulla luce da sottrarre invece che sull'energia da produrre.

| Configurazione | Superficie | Energia prodotta | Luce sottratta |
|---|---|---|---|
| schermatura al 62 per cento, tutta a pannelli | 640 metri quadrati | 98 chilowatt medi | corretta |
| schermatura al 62 per cento, metà rete e metà pannelli | 640 | 49 | corretta |
| pannelli oltre la schermatura necessaria | 900 | 138 | eccessiva, resa in calo |

L'ultima riga è la configurazione che il programma ha escluso, perché aumentare i pannelli oltre la schermatura richiesta sottrarrebbe luce utile alle colture.

## Domande {#esercizi}

::: esercizio La schermatura richiesta [base]
Quale frazione del flusso va schermata per restare alla saturazione delle colture?
>>> soluzione
Il sessantasei per cento: la densità di flusso fotonico esterna vale 5 350 micromoli contro i 1 800 della saturazione, cioè 2,97 volte.
:::

::: esercizio Il carico di raffreddamento [medio]
Perché il raffreddamento è il carico energetico maggiore della colonia?
>>> soluzione
Perché le serre devono smaltire 526 watt per metro quadrato al picco su 640 metri quadrati, cioè 337 chilowatt, e la differenza fra la temperatura interna richiesta dalle colture e i quarantotto gradi medi esterni impedisce lo scambio passivo.
:::

::: esercizio La schermatura che produce energia [avanzato]
Perché la schermatura è fatta di pannelli fotovoltaici?
>>> soluzione
Perché la luce da sottrarre e l'energia da fornire sono due facce dello stesso bilancio. Le colture ricevono 2,97 volte la luce che sanno usare, quindi il sessantadue per cento va intercettato in ogni caso. Intercettarlo con una rete lo disperderebbe in calore sopra la serra; intercettarlo con pannelli ne converte il venti per cento in elettricità, e quell'elettricità alimenta il raffreddamento che il restante flusso rende necessario. La stessa superficie risolve quindi due problemi, e il programma lo registra come il motivo per cui il consumo netto delle serre resta sostenibile.
:::
