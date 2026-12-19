---
id: m16
titolo: Glossario degli spettri atmosferici
sottotitolo: Termini, relazioni e confusioni da evitare
tipo: glossario
livello: base
minuti: 45
luogo: minore:attrezzatura
concetti: spettro di trasmissione; altezza di scala; eclissi secondaria; temperatura di brillanza; inversione termica; contaminazione stellare; inversione bayesiana; significatività
fonti: registro delle occultazioni di {{colonia}}, glossario di programma; Libro della galassia, capitolo «Atmosfere degli esopianeti e JWST», sezione Glossario
c-albp: 100*albedo
---

Il deposito di attrezzatura accanto alla cella conserva la tavola dei termini, affissa sopra il banco di lavoro.

## I termini della trasmissione {#trasmissione}

| Termine | Definizione |
|---|---|
| spettro di trasmissione | raggio apparente del pianeta in funzione della lunghezza d'onda |
| anello atmosferico | corona di gas attorno al disco opaco del pianeta |
| terminatore | linea che separa l'emisfero diurno da quello notturno |
| altezza di scala | quota sulla quale la pressione si riduce di un fattore pari alla base dei logaritmi naturali |
| massa molare media | media delle masse molari dei componenti, pesata sulle frazioni |
| diffusione di Rayleigh | diffusione da parte di particelle piccole, con sezione d'urto proporzionale all'inverso della quarta potenza della lunghezza d'onda |
| banda di assorbimento | intervallo spettrale in cui una specie assorbe per transizioni di vibrazione o rotazione |
| saturazione | condizione in cui l'assorbimento è completo e l'abbondanza non si ricava più |

L'ultima riga designa la condizione che rende inutili le bande più intense per la misura delle abbondanze, e il modulo sui dati ne riporta i casi locali.

## I termini dell'emissione {#emissione}

| Termine | Definizione |
|---|---|
| eclissi secondaria | passaggio del pianeta dietro la stella, con scomparsa della sua luce |
| curva di fase | andamento della luce totale lungo l'orbita |
| temperatura di brillanza | temperatura che un corpo nero dovrebbe avere per emettere la radianza osservata |
| inversione termica | aumento della temperatura con la quota negli strati alti |
| punto caldo spostato | massimo dell'emissione spostato rispetto al punto sotto la stella |

La terza riga designa la grandezza che una misura fornisce direttamente, e coincide con la temperatura fisica soltanto per un emettitore di corpo nero.

## I termini dei limiti {#limiti}

| Termine | Definizione |
|---|---|
| contaminazione stellare | alterazione dello spettro dovuta a macchie e facole non coperte dal pianeta |
| macchie e facole | regioni della fotosfera più fredde oppure più calde della media |
| nubi e foschie | strati di particelle condensate o fotochimiche che tagliano le bande |
| inversione bayesiana | procedimento che ricava la probabilità dei parametri di un modello dai dati |
| significatività | numero di deviazioni standard con cui un segnale supera il rumore |
| linea costiera cosmica | soglia oltre la quale i pianeti piccoli perdono l'atmosfera |

La quinta riga designa la grandezza su cui si fonda la soglia di cinque deviazioni standard adottata dalla comunità per le rivelazioni.

## Le relazioni {#relazioni}

| Relazione | Espressione | Dove si usa |
|---|---|---|
| segnale di trasmissione | $\Delta\delta\approx 2HR_p/R_s^2$ | stima del segnale atteso |
| altezza di scala | $H=RT/(\mathcal Mg)$ | ogni calcolo atmosferico |
| profondità dell'eclissi | $(R_p/R_s)^2 B_\lambda(T_p)/B_\lambda(T_s)$ | emissione termica |
| rapporto delle radianze | $(\mathrm e^{x_s}-1)/(\mathrm e^{x_p}-1)$ | con $x=14\,388/(\lambda T)$ |
| numero di eventi necessari | quadrato del rapporto fra significatività voluta e ottenuta | dimensionamento di un programma |

L'ultima riga discende dalla dipendenza del rumore dalla radice del numero di fotoni, e il modulo sulla stima la applica ai bersagli locali.

## I numeri da ricordare {#numeri}

| Grandezza | Valore |
|---|---|
| segnale di un'altezza di scala, Terra davanti al Sole | 0,22 parti per milione |
| segnale di un'altezza di scala, Terra davanti a una nana rossa di 0,12 raggi solari | circa 16 |
| segnale di un'altezza di scala, {{pianeta}} davanti a {{stella}} | 4,4 |
| segnale di un'altezza di scala, gioviano caldo con idrogeno | circa 170 |
| profondità del transito di {{pianeta}} | 3 449 parti per milione |
| profondità dell'eclissi di {{pianeta}} a quindici micrometri | 57 parti per milione con atmosfera, 25 come roccia nuda |
| soglia di rivelazione adottata | cinque deviazioni standard |

Le prime quattro righe coprono quasi tre ordini di grandezza, e mostrano che la scelta del bersaglio pesa più di qualunque miglioramento strumentale.

## Termini da non confondere {#confusioni}

| Primo termine | Secondo | Differenza |
|---|---|---|
| trasmissione | emissione | la prima sonda il terminatore, la seconda l'emisfero diurno |
| temperatura di brillanza | temperatura fisica | coincidono solo per un corpo nero |
| spettro piatto | assenza di atmosfera | il primo ammette tre spiegazioni |
| banda vista | molecola rivelata | serve significatività e più bande |
| altezza di scala | spessore dell'atmosfera | la prima è una scala di decrescita, il secondo un confine |
| contaminazione stellare | rumore | la prima è sistematica e dipende dalla lunghezza d'onda |

L'ultima riga indica la distinzione più importante in pratica, perché il rumore si riduce sommando eventi mentre la contaminazione no.

Eudora Vassilakis raccomanda di tenere presente che le definizioni della tavola seguono il Libro della galassia, e che la letteratura usa talvolta accezioni più strette. Il termine foschia, per esempio, designa in alcuni testi soltanto le particelle di origine fotochimica, distinte dalle nubi di condensazione, mentre la tavola le raccoglie insieme: il programma segue l'accezione ampia e la dichiara nelle relazioni.

## Le unità e le conversioni {#unita}

La disciplina esprime le profondità dei transiti e delle eclissi in parti per milione oppure in percentuale, con un fattore diecimila fra le due convenzioni, e le lunghezze d'onda in micrometri oppure in nanometri, con un fattore mille. La tavola raccoglie le conversioni perché un fattore diecimila sfugge con facilità, soprattutto quando una profondità viene confrontata con un'altra espressa nell'altra convenzione.

| Grandezza | Convenzioni in uso | Equivalenza |
|---|---|---|
| profondità del transito | parti per milione, percentuale | l'uno per cento vale 10 000 parti per milione |
| lunghezza d'onda | micrometri, nanometri | un micrometro vale 1 000 nanometri |
| abbondanza | frazione molare, parti per milione in volume | una parte per milione vale $10^{-6}$ in frazione molare |
| massa molare | grammi per mole, chilogrammi per mole | dividere per mille per il sistema internazionale |
| temperatura | sempre kelvin | nessuna conversione |

La quarta riga è la fonte più frequente di errori nei calcoli di altezza di scala, perché la costante dei gas richiede chilogrammi per mole mentre le masse molari si tabulano in grammi.

Una seconda difficoltà riguarda il confronto fra grandezze espresse rispetto a riferimenti diversi. Il raggio di un pianeta si esprime in raggi terrestri o di Giove, quello di una stella in raggi solari, e la profondità del transito richiede che i due siano nelle stesse unità: esprimere il primo in raggi terrestri e il secondo in raggi solari produce un errore pari al quadrato di 109,2, cioè quasi dodicimila. Il programma impone di convertire tutto in chilometri prima di qualunque rapporto.

| Conversione | Fattore |
|---|---|
| raggio solare in raggi terrestri | 109,2 |
| raggio di Giove in raggi terrestri | 11,22 |
| micrometro in metri | $10^{-6}$ |
| grammi per mole in chilogrammi per mole | $10^{-3}$ |

L'ultima riga va applicata prima di usare la relazione dell'altezza di scala, e la sua omissione produce un risultato sbagliato di mille volte, errore abbastanza grande da essere riconosciuto subito.

## Domande {#esercizi}

::: esercizio Temperatura di brillanza [base]
Quando la temperatura di brillanza coincide con la temperatura fisica?
>>> soluzione
Soltanto quando l'oggetto emette come un corpo nero a quella lunghezza d'onda: una superficie rocciosa lo approssima bene, un'atmosfera male, perché emette molto nelle bande e poco nelle finestre.
:::

::: esercizio Rumore e contaminazione [medio]
Perché la contaminazione stellare è peggiore del rumore?
>>> soluzione
Perché il rumore decresce come la radice del numero di eventi sommati, mentre la contaminazione è un effetto sistematico che dipende dalla lunghezza d'onda e resta presente qualunque sia il numero di transiti osservati.
:::

::: esercizio Perché i quattro numeri bastano [avanzato]
Perché la tavola riporta i segnali di quattro bersagli invece di una formula?
>>> soluzione
Perché i quattro valori coprono quasi tre ordini di grandezza e permettono di collocare qualunque nuovo bersaglio per confronto, senza rifare il calcolo. Un gioviano caldo con atmosfera di idrogeno produce circa centosettanta parti per milione per altezza di scala, una Terra davanti a una nana rossa circa sedici, {{pianeta}} davanti alla propria stella 4,4, una Terra davanti al Sole 0,22. Dato un nuovo pianeta basta stimare in quale di questi regimi cada, e il confronto fornisce subito l'ordine di grandezza delle ore necessarie. La formula resta indispensabile per i calcoli precisi, e questi quattro numeri servono per decidere se un bersaglio meriti il calcolo.
:::

## Fonti {#fonti}

Registro delle occultazioni di {{colonia}}, glossario di programma. Libro della galassia, capitolo «Atmosfere degli esopianeti e JWST», sezione Glossario.
